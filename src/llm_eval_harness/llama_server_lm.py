#!/usr/bin/env python
"""llama_server_lm.py: custom lm-eval-harness model for a llama.cpp server
(llama-server in router mode, e.g. started by start_server.sh).

Register as `--model llama-server` via the `lm-eval-llama-server` wrapper:

    .venv/bin/python lm-eval-llama-server run \
        --model llama-server \
        --model_args base_url=http://localhost:8080,model=target \
        --tasks hellaswag --num_fewshot 10 --batch_size auto --cache_requests true

Why not the built-in `--model gguf`?
  1. GGUFLM.__init__ swallows the `model=` kwarg, so every request goes out
     WITHOUT a "model" field and the router answers:
     400 {"error": {"message": "model name is missing from the request"}}.
  2. This llama.cpp build (1.1.1-dev) ignores `echo: true` on /v1/completions
     and returns logprobs only for the *generated* tokens (new `content[]`
     schema), so the stock parser (which expects echoed prompt tokens in the
     legacy `tokens`/`text_offset` schema) cannot work against it.

How loglikelihood is computed here instead (exact, per continuation token):
  1. /tokenize the context and the full text (context + continuation) to get
     token ids; the continuation starts at len(tokenize(context)).
  2. For each continuation position i, POST /v1/completions with
     prompt = full_ids[:i] (token-id array), max_tokens=1, temperature=0 and
     logprobs=N. The true logprob of full_ids[i] is read from top_logprobs.
     If the token is outside the top-N, the request is retried with a larger
     N (up to max_top_logprobs); as a last resort the lowest returned logprob
     is used as a lower-bound approximation.
  The server's KV cache makes the per-position requests cheap, because each
  prompt shares its prefix with the previous one.
"""

import logging
import time
from concurrent.futures import ThreadPoolExecutor

import requests
from requests.exceptions import RequestException
from tqdm import tqdm

from lm_eval.api.model import LM
from lm_eval.api.registry import register_model

# Log under the lm_eval namespace so lm-eval's logging config (which sets
# INFO level on lm_eval.* loggers) picks these messages up.
logger = logging.getLogger("lm_eval.models.llama_server")


@register_model("llama-server")
class LlamaServerLM(LM):
    """lm-eval model backed by a llama.cpp server's OpenAI-compatible API."""

    def __init__(
        self,
        base_url: str = "http://localhost:8080",
        model: str = "target",
        top_logprobs: int = 100,
        max_top_logprobs: int = 5000,
        max_gen_toks: int = 256,
        max_length: int = 32768,
        temperature: float = 0.0,
        num_threads: int = 4,
        batch_size="1",
        timeout: int = 120,
        retries: int = 3,
        retry_delay: float = 5.0,
        **kwargs,
    ):
        super().__init__()
        if not base_url:
            raise ValueError("must pass `base_url` to use the llama-server model")
        if not model:
            raise ValueError("must pass `model` (the router model id) to use the llama-server model")
        base_url = base_url.rstrip("/")
        if base_url.endswith("/v1"):
            self.root_url = base_url[: -len("/v1")]
        else:
            self.root_url = base_url
        self.base_url = self.root_url + "/v1"
        self.model = model
        self.top_logprobs = int(top_logprobs)
        self.max_top_logprobs = int(max_top_logprobs)
        self.max_gen_toks = int(max_gen_toks)
        self.max_length = int(max_length)
        self.temperature = float(temperature)
        self.num_threads = max(1, int(num_threads))
        # lm-eval passes the whole request list to the model in ONE call
        # (evaluator calls lm.loglikelihood(all_requests)); there is no
        # per-batch chunking for server-backed models, and the probe-based
        # "detecting largest batch size" only exists for local HF/vLLM models.
        # So the effective batching knob here is num_threads (concurrent
        # requests against the server's slots).
        if isinstance(batch_size, str) and batch_size.startswith("auto"):
            logger.info(
                "batch_size=auto: no probe-based detection for a remote "
                "llama-server; using num_threads=%d concurrent requests "
                "(match it to the server's slot count)",
                self.num_threads,
            )
        else:
            bs = int(batch_size)
            if bs > 1:
                self.num_threads = bs
                logger.info(
                    "batch_size=%d: using %d concurrent requests against the server",
                    bs, self.num_threads,
                )
        self.timeout = timeout
        self.retries = retries
        self.retry_delay = retry_delay
        self._token_cache: dict[str, list[int]] = {}
        self._n_skipped = 0

    # ------------------------------------------------------------------ HTTP
    def _post(self, path: str, payload: dict, validate=None) -> dict:
        url = f"{self.base_url}{path}" if path.startswith("/") else f"{self.base_url}/{path}"
        last_err = None
        for attempt in range(self.retries):
            try:
                resp = requests.post(url, json=payload, timeout=self.timeout)
                if resp.status_code == 400:
                    # 400s are deterministic (bad request shape / missing model
                    # name); retrying cannot help, fail fast with the body.
                    raise RuntimeError(
                        f"400 Bad Request from {url}: {resp.text[:500]}"
                    )
                resp.raise_for_status()
                data = resp.json()
                if validate is not None and not validate(data):
                    # Transient server-side condition (e.g. a completion that
                    # recorded zero generated tokens returns "logprobs": null);
                    # worth retrying like a network error.
                    raise RequestException(
                        f"response from {url} failed validation: {str(data)[:300]}"
                    )
                return data
            except RequestException as e:
                last_err = e
                logger.warning("request to %s failed (attempt %d/%d): %s",
                               url, attempt + 1, self.retries, e)
                if attempt + 1 < self.retries:
                    time.sleep(self.retry_delay)
        raise RuntimeError(
            f"Failed to get a valid response from {url} after {self.retries} "
            f"retries. Last error: {last_err}"
        )

    def _tokenize(self, text: str) -> list[int]:
        # /tokenize lives at the server root, not under /v1
        if text not in self._token_cache:
            url = f"{self.root_url}/tokenize"
            resp = requests.post(
                url, json={"model": self.model, "content": text}, timeout=self.timeout
            )
            resp.raise_for_status()
            self._token_cache[text] = resp.json()["tokens"]
        return self._token_cache[text]

    # ------------------------------------------------------------- scoring
    def _next_token_logprobs(self, prefix_ids: list[int], n_probs: int) -> list[dict]:
        """Return top_logprobs for the token following `prefix_ids`."""
        def valid(data) -> bool:
            # The server answers 200 with "logprobs": null when the completion
            # recorded zero generated tokens (slot interrupted, ...); treat as
            # transient and let _post retry.
            try:
                content = data["choices"][0]["logprobs"]["content"]
            except (KeyError, IndexError, TypeError):
                return False
            return bool(content) and bool(content[0].get("top_logprobs"))

        data = self._post(
            "/completions",
            {
                "model": self.model,
                "prompt": prefix_ids,
                "max_tokens": 1,
                "temperature": 0.0,
                "logprobs": n_probs,
                "ignore_eos": True,
            },
            validate=valid,
        )
        return data["choices"][0]["logprobs"]["content"][0]["top_logprobs"]

    def _score_token(self, prefix_ids: list[int], token_id: int) -> tuple[float, bool]:
        """Exact logprob of `token_id` after `prefix_ids`, plus greedy flag."""
        n = self.top_logprobs
        while True:
            top = self._next_token_logprobs(prefix_ids, n)
            for entry in top:
                if entry["id"] == token_id:
                    return entry["logprob"], top[0]["id"] == token_id
            if n >= self.max_top_logprobs:
                logger.debug(
                    "token id %d outside top-%d; using lowest returned logprob "
                    "as a lower bound", token_id, n,
                )
                return top[-1]["logprob"], False
            n = min(self.max_top_logprobs, n * 10)

    def _loglikelihood_pair(self, context: str, continuation: str) -> tuple[float, bool]:
        if not continuation:
            return 0.0, True
        ctx_ids = self._tokenize(context)
        full_ids = self._tokenize(context + continuation)
        # Continuation tokens are full_ids[k:]; k = context length in tokens
        # (same convention as the HF model in lm-eval: split at len(ctx_enc)).
        k = min(len(ctx_ids), len(full_ids) - 1)
        logprob = 0.0
        is_greedy = True
        try:
            for i in range(k, len(full_ids)):
                lp, greedy = self._score_token(full_ids[:i], full_ids[i])
                logprob += lp
                is_greedy = is_greedy and greedy
        except RuntimeError as e:
            # Unscorable pair (e.g. the server returned "logprobs": null for a
            # position and all retries failed). -inf can never win the argmax
            # over choices, so the sample simply counts as a failed answer.
            self._n_skipped += 1
            logger.warning(
                "scoring failed for a pair (context %d chars, continuation %d "
                "chars); counting it as a failed answer: %s",
                len(context), len(continuation), e,
            )
            return float("-inf"), False
        return logprob, is_greedy

    # --------------------------------------------------------- lm-eval API
    def loglikelihood(self, requests, disable_tqdm: bool = False):
        if not requests:
            return []
        pairs = [req.args for req in requests]

        def work(pair):
            return self._loglikelihood_pair(pair[0], pair[1])

        if self.num_threads > 1 and len(pairs) > 1:
            with ThreadPoolExecutor(max_workers=self.num_threads) as pool:
                res = list(
                    tqdm(
                        pool.map(work, pairs),
                        total=len(pairs),
                        disable=disable_tqdm,
                        desc="loglikelihood",
                    )
                )
        else:
            res = [
                work(p) for p in tqdm(pairs, disable=disable_tqdm, desc="loglikelihood")
            ]
        if self._n_skipped:
            logger.info(
                "loglikelihood: %d of %d pairs could not be scored and count "
                "as failed answers", self._n_skipped, len(pairs),
            )
        return res

    def loglikelihood_rolling(self, requests, disable_tqdm: bool = False):
        if not requests:
            return []
        results = []
        for req in tqdm(requests, disable=disable_tqdm, desc="loglikelihood_rolling"):
            (string,) = req.args
            ids = self._tokenize(string)
            logprob = 0.0
            # Score every token after the BOS/special prefix (index 0 has no
            # logprob in practice).
            try:
                for i in range(1, len(ids)):
                    lp, _ = self._score_token(ids[:i], ids[i])
                    logprob += lp
            except RuntimeError as e:
                self._n_skipped += 1
                logger.warning(
                    "rolling scoring failed (%d chars); counting as failed: %s",
                    len(string), e,
                )
                logprob = float("-inf")
            results.append(logprob)
        return results

    def generate_until(self, requests, disable_tqdm: bool = False):
        if not requests:
            return []

        def work(req):
            inp, gen_kwargs = req.args
            until = gen_kwargs.get("until", ["</s>"])
            max_tokens = gen_kwargs.get("max_gen_toks", self.max_gen_toks)
            data = self._post(
                "/completions",
                {
                    "model": self.model,
                    "prompt": inp,
                    "max_tokens": max_tokens,
                    "temperature": self.temperature,
                    "stop": until,
                },
            )
            return data["choices"][0]["text"]

        if self.num_threads > 1 and len(requests) > 1:
            with ThreadPoolExecutor(max_workers=self.num_threads) as pool:
                return list(
                    tqdm(
                        pool.map(work, requests),
                        total=len(requests),
                        disable=disable_tqdm,
                        desc="generate_until",
                    )
                )
        return [work(r) for r in tqdm(requests, disable=disable_tqdm, desc="generate_until")]

    def tok_encode(self, string: str, **kwargs) -> list[int]:
        return self._tokenize(string)
