"""lm-eval harness model backed by llama-cpp-python.

Scores GGUF-quantized models with llama.cpp directly (no transformers dequant),
using `Llama.eval(..., logits_all=True)` to obtain per-token logits over a
whole sequence, which enables full-sequence loglikelihood scoring.

Concurrency and memory model
----------------------------
The high-level llama-cpp-python API evaluates one sequence per `Llama` context
(no continuous batching), but multiple `Llama` instances share weight pages via
mmap, so `n_parallel` independent contexts can score requests concurrently
from Python threads (llama.cpp releases the GIL). Each context also allocates
its own KV cache and a full `n_ctx x n_vocab` logits buffer, so the context
pool is:

* created lazily, sized per request batch when ``n_ctx=0`` (adaptive mode):
  the pool is shrunk/grown to the observed maximum sequence length, which cuts
  KV-cache and logits-buffer memory by orders of magnitude for short tasks;
* grown only while system/GPU memory headroom allows (a hard guard against
  the uncatchable OOM killer when using ``n_parallel="auto"``);
* probed for throughput when ``n_parallel="auto"``: a sample of real requests
  is scored at increasing worker counts and the fastest is kept (the suite
  runner re-probes once per task, since the optimal count depends on the
  task's request geometry).
"""

from __future__ import annotations

import logging
import os
import queue
import time
from concurrent.futures import ThreadPoolExecutor
from typing import Any

import numpy as np
from lm_eval import utils as lm_eval_utils
from lm_eval.api.model import TemplateLM
from lm_eval.api.registry import register_model
from lm_eval.models.utils import (
    _add_special_kwargs,
    handle_stop_sequences,
    has_bos_prefix,
    normalize_gen_kwargs,
    postprocess_generated_text,
)
from tqdm import tqdm

eval_logger = logging.getLogger(__name__)

_CTX_ROUNDING = 256  # adaptive n_ctx granularity
_MIN_CTX = 256


class LlamaCppTokenizer:
    """HF-tokenizer-compatible facade over llama.cpp's own GGUF vocabulary.

    Used when transformers cannot build a tokenizer from a GGUF file: its
    GGUF integration only supports a fixed list of ``general.architecture``
    values (currently qwen35 / qwen35moe / lfm2), and rejects newer ones
    (lfm2moe, lfm3, ...) that llama.cpp itself already loads fine. The GGUF
    is opened with ``vocab_only=True`` (weights are never read) and the
    small tokenizer surface lm-eval needs is served by llama.cpp, so token
    ids come from exactly the vocabulary the scoring backend uses.

    Special-token behavior mirrors transformers' GGUF tokenizer
    (``gguf_tokenizer_mapping``): BPE vocabularies get no post-processor,
    so ``encode`` prepends no BOS unless the file says so via
    ``tokenizer.ggml.add_bos_token`` (sentencepiece vocabularies default
    to adding one); special tokens inside the text are always parsed as
    single tokens; ``decode`` honors ``skip_special_tokens``.
    """

    def __init__(self, gguf_path):
        from llama_cpp import Llama

        self.name_or_path = str(gguf_path)
        # vocab_only: parse the vocabulary, never touch the weights.
        self._llama = Llama(
            model_path=self.name_or_path, vocab_only=True, verbose=False
        )
        meta = self._llama._model.metadata()
        add_bos = meta.get("tokenizer.ggml.add_bos_token")
        if add_bos is None:
            # transformers' GGUF integration: llama.cpp prepends BOS to a
            # sentencepiece vocabulary unless the file says otherwise.
            add_bos = meta.get("tokenizer.ggml.model") == "llama"
        else:
            add_bos = str(add_bos).strip().lower() in ("true", "1", "yes")
        self._add_bos = bool(add_bos)
        self.bos_token_id = self._llama.token_bos()
        self.eos_token_id = self._llama.token_eos()

    def close(self) -> None:
        try:
            self._llama.close()
        except Exception:  # noqa: BLE001 - already freed
            pass

    @property
    def vocab_size(self) -> int:
        return self._llama.n_vocab()

    def encode(self, text, add_special_tokens=None, **kwargs):
        if add_special_tokens is None:
            add_special_tokens = True
        add_bos = self._add_bos and bool(add_special_tokens)
        if isinstance(text, str):
            text = text.encode("utf-8")
        return self._llama.tokenize(text, add_bos=add_bos, special=True)

    def decode(self, tokens, skip_special_tokens=True, **kwargs):
        if isinstance(tokens, int):
            tokens = [tokens]
        return self._llama.detokenize(
            [int(t) for t in tokens], special=not skip_special_tokens
        ).decode("utf-8", errors="replace")


def _round_up_ctx(n: int) -> int:
    return max(_MIN_CTX, ((n + _CTX_ROUNDING - 1) // _CTX_ROUNDING) * _CTX_ROUNDING)


def _rss_bytes() -> int | None:
    try:
        with open("/proc/self/status") as f:
            for line in f:
                if line.startswith("VmRSS:"):
                    return int(line.split()[1]) * 1024
    except OSError:
        pass
    return None


def _sys_free_bytes() -> int | None:
    try:
        with open("/proc/meminfo") as f:
            for line in f:
                if line.startswith("MemAvailable:"):
                    return int(line.split()[1]) * 1024
    except OSError:
        pass
    return None


def _gpu_free_bytes() -> int | None:
    try:
        import torch

        if torch.cuda.is_available():
            return torch.cuda.mem_get_info()[0]
    except Exception:
        pass
    return None


def _gpu_available() -> bool:
    try:
        import torch

        return torch.cuda.is_available()
    except Exception:
        return False


@register_model("llama-cpp", "llamacpp")
class LlamaCppLM(TemplateLM):
    """lm-eval `LM` implemented on top of llama-cpp-python.

    Args:
        model_path: Path to a local GGUF file.
        tokenizer: HF tokenizer (repo id, local dir, or a preloaded
            tokenizer object) used for encoding / decoding. Defaults to
            the directory containing the GGUF.
        max_length: Maximum sequence length in tokens (truncation bound).
            Defaults to the model's training context size.
        add_bos_token: Whether to prepend BOS when tokenizing (defaults to
            the tokenizer's own behavior).
        n_ctx: Context size per llama.cpp context. ``0`` (default) selects
            adaptive sizing: the pool is sized per request batch, capped at
            the model's training context. ``> 0`` fixes the size.
        n_batch / n_ubatch: llama.cpp batch sizes.
        n_threads: Number of CPU threads per context (None = llama.cpp default).
        n_gpu_layers: Layers to offload to GPU (0 = CPU only, -1 = all).
        type_k / type_v: KV cache dtype (None = llama.cpp default f16).
        flash_attn: Use llama.cpp flash attention. ``None`` (default)
            enables it when CUDA is available, off otherwise; ``True`` /
            ``False`` force it. Flash attention needs an f32/f16/bf16 V
            cache, so it overrides a quantized ``type_v``.
        n_parallel: Number of independent contexts scoring concurrently
            (1 = sequential). ``"auto"`` probes increasing worker counts on a
            sample of real requests and picks the fastest that memory
            headroom allows.
        max_gen_toks: Default generation length for generate_until.
        seed: llama.cpp RNG seed.
        verbose: llama.cpp verbosity.
    """

    def __init__(
        self,
        model_path: str,
        tokenizer: str | None = None,
        max_length: int | None = None,
        add_bos_token: bool | None = None,
        n_ctx: int = 0,
        n_batch: int = 512,
        n_ubatch: int = 512,
        n_threads: int | None = None,
        n_threads_batch: int | None = None,
        n_gpu_layers: int = 0,
        type_k: int | None = None,
        type_v: int | None = None,
        flash_attn: bool | None = None,
        n_parallel: int | str = 1,
        max_gen_toks: int = 256,
        seed: int = 1337,
        verbose: bool = False,
        **kwargs: Any,
    ) -> None:
        super().__init__()
        if kwargs:
            eval_logger.warning(f"Ignoring unrecognized model args: {kwargs}")
        if isinstance(n_parallel, str):
            if n_parallel != "auto":
                raise ValueError(f"n_parallel must be an int or 'auto', got {n_parallel!r}")
        elif isinstance(n_parallel, int):
            if n_parallel < 1:
                raise ValueError("n_parallel must be >= 1")
        else:
            raise TypeError(f"n_parallel must be int or 'auto', got {type(n_parallel)}")

        self.model_path = model_path
        self.add_bos_token = add_bos_token
        self.max_gen_toks = max_gen_toks
        self.n_parallel = n_parallel
        self.n_gpu_layers = n_gpu_layers
        self._max_length = max_length
        self._fixed_nctx = n_ctx if n_ctx and n_ctx > 0 else None
        self._n_ctx_train: int | None = None
        self._auto_workers: int | None = None  # resolved by "auto" probe


        if flash_attn is None:
            flash_attn = _gpu_available()
        if flash_attn and type_v is not None:
            eval_logger.warning(
                "flash_attn needs an f32/f16/bf16 V cache; ignoring the "
                "quantized type_v=%s and using llama.cpp's default.",
                type_v,
            )
            type_v = None
        self.flash_attn = flash_attn

        self._llama_kwargs: dict[str, Any] = dict(
            n_batch=n_batch,
            n_ubatch=n_ubatch,
            n_threads=n_threads,
            n_threads_batch=n_threads_batch,
            n_gpu_layers=n_gpu_layers,
            type_k=type_k,
            type_v=type_v,
            flash_attn=flash_attn,
            logits_all=True,
            seed=seed,
            verbose=verbose,
        )

        # Lazily-created pool of independent contexts (weights mmap-shared).
        self._llms: list[Any] = []
        self._llm_pool: queue.Queue[Any] | None = None
        self._pool_nctx: int | None = None
        self._ctx_cost: dict[str, int] = {}  # measured per-context memory cost

        if not isinstance(tokenizer, str) and tokenizer is not None:
            from transformers import PreTrainedTokenizerBase

            if not isinstance(tokenizer, (PreTrainedTokenizerBase, LlamaCppTokenizer)):
                raise TypeError(
                    "tokenizer must be a repo id, a local dir, a "
                    f"PreTrainedTokenizerBase, got {type(tokenizer)}"
                )
        else:
            if tokenizer is None:
                candidate = (
                    os.path.dirname(os.path.abspath(model_path))
                    if os.path.exists(model_path)
                    else model_path
                )
                tokenizer = (
                    candidate
                    if os.path.exists(os.path.join(candidate, "tokenizer_config.json"))
                    else model_path
                )
            from transformers import AutoTokenizer

            tokenizer = AutoTokenizer.from_pretrained(tokenizer)
        self.tokenizer = tokenizer

        if self._max_length is not None and self._max_length > self._ctx_cap():
            eval_logger.warning(
                f"max_length ({self._max_length}) exceeds the llama.cpp context cap "
                f"({self._ctx_cap()}); clamping to the cap."
            )
            self._max_length = self._ctx_cap()

    def close(self) -> None:
        """Destroy the context pool, freeing KV-cache / logits memory."""
        self._destroy_pool()

    def reset_auto_probe(self) -> None:
        """Forget the cached ``n_parallel="auto"`` result.

        The probe's worker count is optimal for the request geometry (and
        per-context memory footprint) it was measured on. The suite runner
        calls this before each task, so every task re-probes on its own
        first batch instead of reusing a count that was sized for a
        previous task's larger or smaller requests.
        """
        self._auto_workers = None

    # ------------------------------------------------------------------ #
    # Context pool management
    # ------------------------------------------------------------------ #

    def _new_llm(self, n_ctx: int):
        from llama_cpp import Llama

        return Llama(self.model_path, n_ctx=n_ctx, **self._llama_kwargs)

    def _probe_n_ctx_train(self) -> int:
        """Model's training context size, read without allocating a context."""
        import llama_cpp
        from llama_cpp import _internals

        params = llama_cpp.llama_model_default_params()
        model = _internals.LlamaModel(
            path_model=os.path.abspath(self.model_path), params=params, verbose=False
        )
        try:
            return int(model.n_ctx_train())
        finally:
            model.close()

    def _ctx_cap(self) -> int:
        if self._fixed_nctx:
            return self._fixed_nctx
        if self._n_ctx_train is None:
            self._n_ctx_train = self._probe_n_ctx_train()
        return self._n_ctx_train

    def _mem_headroom_ok(self) -> bool:
        """Conservative check that one more context fits in memory."""
        if not self._llms or not self._ctx_cost:
            return True
        gpu_free = _gpu_free_bytes() if self.n_gpu_layers else None
        if gpu_free is not None and self._ctx_cost.get("gpu", 0) > 0:
            if gpu_free < 2 * self._ctx_cost["gpu"]:
                return False
        sys_free = _sys_free_bytes()
        if sys_free is not None and self._ctx_cost.get("rss", 0) > 0:
            if sys_free < 2 * self._ctx_cost["rss"] + 512 * 1024 * 1024:
                return False
        return True

    def _add_llm(self) -> bool:
        """Add one context to the pool; refuse (False) if headroom is short."""
        if self._llms and not self._mem_headroom_ok():
            eval_logger.warning(
                "Not adding another llama.cpp context: memory headroom is low. "
                "Continuing with the existing contexts."
            )
            return False
        rss0, gpu0 = _rss_bytes(), (_gpu_free_bytes() if self.n_gpu_layers else None)
        llm = self._new_llm(self._pool_nctx)
        if not self._llms:
            rss1, gpu1 = _rss_bytes(), (_gpu_free_bytes() if self.n_gpu_layers else None)
            if rss1 is not None and rss0 is not None:
                self._ctx_cost["rss"] = max(0, rss1 - rss0)
            if gpu1 is not None and gpu0 is not None:
                self._ctx_cost["gpu"] = max(0, gpu0 - gpu1)
        self._llms.append(llm)
        self._llm_pool.put(llm)
        return True

    def _destroy_pool(self) -> None:
        for llm in self._llms:
            try:
                llm.close()
            except Exception:  # already freed
                pass
        self._llms = []
        self._llm_pool = None
        self._pool_nctx = None
        self._ctx_cost = {}

    def _ensure_pool(self, needed_nctx: int, workers: int) -> int:
        """Ensure a pool of `workers` contexts large enough for `needed_nctx`.

        Returns the number of contexts actually available (may be < `workers`
        when memory headroom runs out).
        """
        target = self._fixed_nctx or min(_round_up_ctx(needed_nctx), self._ctx_cap())
        # The pool never needs to be larger than max_length: requests are
        # truncated to it (see _loglikelihood_tokens / generate_until), and
        # capping here also bounds the per-context KV-cache and logits
        # buffer during the n_parallel="auto" probe, which allocates k
        # contexts of this size per probing step.
        target = min(target, self.max_length)
        workers = max(1, workers)

        if self._pool_nctx is None or target > self._pool_nctx or target * 2 <= self._pool_nctx:
            self._destroy_pool()
            self._pool_nctx = target
            self._llm_pool = queue.Queue()

        while len(self._llms) < workers:
            if not self._add_llm():
                break
        while len(self._llms) > workers:
            llm = self._llm_pool.get_nowait()
            llm.close()
            self._llms.remove(llm)

        if len(self._llms) < workers:
            eval_logger.warning(
                f"Context pool has {len(self._llms)} context(s) instead of "
                f"{workers} due to memory limits."
            )
        return len(self._llms)

    def _resolve_workers(self, prepared: list[tuple[list[int], list[int]]], needed_nctx: int) -> int:
        """Determine worker count: fixed int, or auto-probe.

        The probe doubles the worker count (1, 2, 4, ... up to 32) while each
        step improves throughput by at least 5% and memory headroom allows
        another context, timing real requests on the actual batch geometry.
        Progress is printed (not logged) so it is visible at default verbosity.
        """
        if isinstance(self.n_parallel, int):
            return self.n_parallel
        if self._auto_workers is not None:
            return self._auto_workers
        if len(prepared) < 2:
            return 1  # too little work to probe; do not cache

        sample = prepared[:32]
        self._ensure_pool(needed_nctx, 1)
        # warm up: first decode loads weights / builds CUDA kernels
        for inp, cont in sample[:2]:
            self._score_continuation(self._llms[0], inp, cont)

        best_k, best_rate = 1, 0.0
        k = 1
        while True:
            if k > 1 and len(prepared) < 2 * k:
                print(
                    f"llama-cpp auto n_parallel: only {len(prepared)} requests, "
                    f"skipping k={k}"
                )
                break
            n = self._ensure_pool(needed_nctx, k)
            if n < k:
                print(
                    f"llama-cpp auto n_parallel: memory headroom allows only "
                    f"{n} context(s), stopping probe"
                )
                break
            t0 = time.perf_counter()
            with ThreadPoolExecutor(max_workers=n) as ex:
                futures = [ex.submit(self._pooled_score, inp, cont) for inp, cont in sample]
                for f in futures:
                    f.result()
            dt = max(time.perf_counter() - t0, 1e-9)
            rate = len(sample) / dt
            print(f"llama-cpp auto n_parallel: k={k} -> {rate:.1f} req/s")
            if rate > best_rate * 1.05:
                best_k, best_rate = k, rate
                if k >= 32:
                    break
                k *= 2
            else:
                break  # less than 5% improvement: stop probing
        self._auto_workers = best_k
        print(f"llama-cpp auto n_parallel resolved to {best_k} ({best_rate:.1f} req/s)")
        return best_k

    # ------------------------------------------------------------------ #
    # Scoring
    # ------------------------------------------------------------------ #

    @staticmethod
    def _score_continuation(llm, inp: list[int], cont_toks: list[int]) -> tuple[float, bool]:
        """Sum logprobs of `cont_toks` after feeding `inp` tokens.

        `inp` is the full sequence minus its last token; the continuation is
        scored from the last `len(cont_toks)` logit rows (mirroring HFLM).
        """
        llm.reset()
        llm.eval(inp)
        contlen = len(cont_toks)
        rows = llm.scores[len(inp) - contlen : len(inp)].astype(np.float64)
        m = rows.max(axis=-1, keepdims=True)
        logZ = m + np.log(np.exp(rows - m).sum(axis=-1, keepdims=True))
        logprobs = rows - logZ
        token_lps = logprobs[np.arange(contlen), cont_toks]
        is_greedy = bool((rows.argmax(axis=-1) == np.asarray(cont_toks)).all())
        return (float(token_lps.sum()), is_greedy)

    def _pooled_score(self, inp: list[int], cont_toks: list[int]) -> tuple[float, bool]:
        """Score using a context from the pool (blocks if all are busy)."""
        llm = self._llm_pool.get()
        try:
            return self._score_continuation(llm, inp, cont_toks)
        finally:
            self._llm_pool.put(llm)

    # ------------------------------------------------------------------ #
    # TemplateLM interface
    # ------------------------------------------------------------------ #

    @property
    def eot_token_id(self) -> int:
        return self.tokenizer.eos_token_id

    @property
    def max_length(self) -> int:
        return self._max_length or self._ctx_cap()

    def tok_encode(
        self,
        string: str,
        add_special_tokens: bool | None = None,
        left_truncate_len: int | None = None,
        **kwargs: Any,
    ) -> list[int]:
        special_tokens_kwargs = _add_special_kwargs(add_special_tokens, self.add_bos_token)
        if add_special_tokens is None and has_bos_prefix(
            string, self.tokenizer.decode(self.prefix_token_id)
        ):
            special_tokens_kwargs["add_special_tokens"] = False
        encoding = self.tokenizer.encode(string, **special_tokens_kwargs)
        if left_truncate_len:
            encoding = encoding[-left_truncate_len:]
        return encoding

    def tok_decode(self, tokens: list[int], skip_special_tokens: bool = True) -> str:
        return self.tokenizer.decode(tokens, skip_special_tokens=skip_special_tokens)

    def _loglikelihood_tokens(
        self,
        requests: list[tuple[tuple[str, str] | None, list[int], list[int]]],
        disable_tqdm: bool = False,
        **kwargs: Any,
    ) -> list[tuple[float, bool]]:
        res: list[tuple[float, bool] | None] = [None] * len(requests)

        def prepare(req):
            _, context_enc, continuation_enc = req
            assert len(context_enc) > 0
            assert len(continuation_enc) > 0
            assert len(continuation_enc) <= self.max_length
            # HFLM semantics: left-truncate to max_length+1, drop last token.
            inp = (context_enc + continuation_enc)[-(self.max_length + 1) :][:-1]
            return inp, list(continuation_enc)

        prepared = [prepare(req) for req in requests]
        needed = max((len(inp) for inp, _ in prepared), default=1)
        workers = self._resolve_workers(prepared, needed)
        n = self._ensure_pool(needed, workers)

        pbar = tqdm(
            total=len(requests),
            disable=disable_tqdm,
            desc="Running loglikelihood requests",
        )
        if n == 1:
            for i, (inp, cont_toks) in enumerate(prepared):
                res[i] = self._pooled_score(inp, cont_toks)
                self.cache_hook.add_partial("loglikelihood", requests[i][0], res[i])
                pbar.update(1)
            pbar.close()
            return res  # type: ignore[return-value]

        with ThreadPoolExecutor(max_workers=n) as ex:
            futures = [ex.submit(self._pooled_score, inp, cont) for inp, cont in prepared]
            for i, future in enumerate(futures):
                res[i] = future.result()
                self.cache_hook.add_partial("loglikelihood", requests[i][0], res[i])
                pbar.update(1)
        pbar.close()
        return res  # type: ignore[return-value]

    def loglikelihood_rolling(
        self,
        requests,
        disable_tqdm: bool = False,
    ) -> list[float]:
        all_windows: list[tuple[int, tuple[None, list[int], list[int]]]] = []
        window_counts: list[int] = []
        for req_idx, (string,) in enumerate(
            tqdm(
                [req.args for req in requests],
                disable=disable_tqdm,
                desc="Tokenizing rolling windows",
            )
        ):
            rolling = lm_eval_utils.get_rolling_token_windows(
                token_list=self.tok_encode(string),
                prefix_token=self.prefix_token_id,
                max_seq_len=self.max_length,
                context_len=1,
            )
            windows = [
                (None,) + lm_eval_utils.make_disjoint_window(w) for w in rolling
            ]
            all_windows.extend((req_idx, w) for w in windows)
            window_counts.append(len(windows))

        batch = [window for _, window in all_windows]
        nlls = self._loglikelihood_tokens(batch, disable_tqdm=disable_tqdm)

        out: list[float] = []
        pos = 0
        for count in window_counts:
            total = sum(nll[0] for nll in nlls[pos : pos + count])
            out.append(total)
            pos += count
        return out

    def generate_until(
        self,
        requests,
        disable_tqdm: bool = False,
    ) -> list[str]:
        eos = self.tok_decode(self.eot_token_id, skip_special_tokens=False)
        res: list[str] = [None] * len(requests)  # type: ignore[list-item]

        # First pass: encode and size the pool for the longest request.
        prepared: list[tuple[list[int], list[str], dict[str, Any], int]] = []
        needed = 1
        for context, gen_kwargs in [req.args for req in requests]:
            kwargs = normalize_gen_kwargs(gen_kwargs, self.max_gen_toks)
            until = handle_stop_sequences(kwargs.pop("until", None), eos=eos)
            max_gen_toks = kwargs.pop("max_gen_toks")
            max_ctx_len = self.max_length - max_gen_toks
            assert max_ctx_len > 0
            context_enc = self.tok_encode(context, left_truncate_len=max_ctx_len)
            needed = max(needed, len(context_enc) + max_gen_toks)
            prepared.append((context_enc, until, kwargs, max_gen_toks))

        workers = self.n_parallel if isinstance(self.n_parallel, int) else 1
        self._ensure_pool(needed, workers)

        pbar = tqdm(
            total=len(requests),
            disable=disable_tqdm,
            desc="Running generate_until requests",
        )
        for i, (context_enc, until, kwargs, max_gen_toks) in enumerate(prepared):
            do_sample = kwargs.pop("do_sample", False)
            temperature = kwargs.pop("temperature", 0.0) or 0.0

            if not do_sample or temperature == 0.0:
                sample_kwargs = dict(top_k=1, temp=0.0)
            else:
                sample_kwargs = dict(
                    temp=temperature,
                    top_p=kwargs.pop("top_p", 0.95) or 1.0,
                    top_k=kwargs.pop("top_k", 40) or 40,
                    min_p=kwargs.pop("min_p", 0.05) or 0.0,
                    repeat_penalty=kwargs.pop("repeat_penalty", 1.0) or 1.0,
                )

            llm = self._llm_pool.get()
            try:
                out_toks: list[int] = []
                gen = llm.generate(context_enc, reset=True, **sample_kwargs)
                for tok in gen:
                    if tok == self.eot_token_id or len(out_toks) >= max_gen_toks:
                        break
                    out_toks.append(tok)
            finally:
                self._llm_pool.put(llm)

            text = self.tok_decode(out_toks)
            res[i] = postprocess_generated_text(text, until, None)
            pbar.update(1)
        pbar.close()
        return res


# --------------------------------------------------------------------------- #
# Suite runner used by the CLI (mirrors gguf_lm.run_lm_eval_tasks_gguf)
# --------------------------------------------------------------------------- #

def run_lm_eval_tasks_llama_cpp(
    *,
    tasks: list[str],
    gguf_path: str,
    fewshot_map: dict,
    limit: int | None = None,
    output_dir,
    max_length: int | None = None,
    n_gpu_layers: int | None = None,
    n_parallel: int | str = "auto",
    flash_attn: bool | None = None,
) -> dict:
    """Run lm-eval loglikelihood tasks locally on a GGUF via llama.cpp.

    Scores the GGUF directly with llama-cpp-python (no transformers
    dequant), one results JSON per task under ``<output_dir>/lm-eval/``,
    then closes the context pool so the memory is free for the llama.cpp
    server that serves the generation tasks afterwards.

    ``max_length`` caps the context size: requests are truncated to it and
    llama.cpp contexts (including the ones the ``n_parallel`` probe
    allocates) are never sized above it. Pass the harness's target ctx
    per slot. ``None`` uses the model's full training context.
    ``n_gpu_layers`` defaults to -1 (all layers) when CUDA is available,
    0 (CPU only) otherwise. ``n_parallel`` is the concurrency of
    independent llama.cpp contexts (``"auto"`` probes; see LlamaCppLM).
    ``flash_attn`` selects llama.cpp flash attention (``None`` = enabled
    when CUDA is available).

    Returns the same plain-data summary dict as gguf_lm's runner:
    ``{"results": {task: status}, "scores": {task: [(metric, score)]},
    "json_paths": {task: path}}``.
    """
    import json
    from pathlib import Path

    from lm_eval import evaluator

    from .run_evals import lm_eval_scores, lm_eval_task_manager

    if n_gpu_layers is None:
        try:
            import torch

            n_gpu_layers = -1 if torch.cuda.is_available() else 0
        except Exception:
            n_gpu_layers = 0

    output_dir = Path(output_dir)
    out_dir = output_dir / "lm-eval"
    out_dir.mkdir(parents=True, exist_ok=True)

    summary: dict = {"results": {}, "scores": {}, "json_paths": {}}
    lm = None
    tokenizer = None
    try:
        # The harness downloads bare GGUF files (no tokenizer sidecar
        # files), so build the tokenizer from the GGUF itself, exactly like
        # the HFLM path in gguf_lm.py does. transformers' GGUF integration
        # only supports a fixed list of architectures; when it rejects the
        # file (e.g. lfm2moe / lfm3, or gemma-4, whose alternating
        # intermediate_size breaks its metadata strict dataclass), fall
        # back to llama.cpp's own tokenizer, built from the same
        # vocabulary the scoring backend uses.
        from transformers import AutoTokenizer

        try:
            tokenizer = AutoTokenizer.from_pretrained(".", gguf_file=str(gguf_path))
        except Exception as e:
            print(f"[!] transformers could not build a tokenizer from the GGUF "
                  f"({e})\n    falling back to llama.cpp's own tokenizer")
            tokenizer = LlamaCppTokenizer(gguf_path)
        lm = LlamaCppLM(
            model_path=str(gguf_path),
            tokenizer=tokenizer,
            max_length=max_length,
            n_gpu_layers=n_gpu_layers,
            n_parallel=n_parallel,
            flash_attn=flash_attn,
        )
        for task in tasks:
            print(f"=== {task} (local GGUF, llama.cpp) ===")
            # Re-probe n_parallel="auto" per task: the cached worker count
            # was measured on another task's request geometry (context
            # size -> per-context memory), which need not fit this one.
            if lm.n_parallel == "auto":
                lm.reset_auto_probe()
            t0 = time.time()
            try:
                results = evaluator.simple_evaluate(
                    model=lm,
                    tasks=[task],
                    num_fewshot=fewshot_map.get(task, 0),
                    limit=limit,
                    log_samples=False,
                    task_manager=lm_eval_task_manager(),
                )
                if results is None:
                    raise RuntimeError("simple_evaluate returned no results")
                stamp = time.strftime("%Y%m%d_%H%M%S")
                json_path = out_dir / f"{task}_{stamp}.json"
                with open(json_path, "w", encoding="utf-8") as f:
                    json.dump(results, f, indent=2, default=str)
                summary["results"][task] = f"ok ({time.time() - t0:.0f}s)"
                summary["scores"][task] = lm_eval_scores(results, task)
                summary["json_paths"][task] = str(json_path)
                print(f"  results JSON: {json_path}")
            except Exception as e:  # noqa: BLE001
                summary["results"][task] = f"FAILED ({time.time() - t0:.0f}s): {e}"
                print(f"[!] {task} failed: {e}")
    finally:
        # Free the contexts (KV cache + logits buffers) so the memory is
        # available for the llama.cpp server that runs generation next.
        if lm is not None:
            lm.close()
        if isinstance(tokenizer, LlamaCppTokenizer):
            tokenizer.close()
    print("\n================ lm-eval scores (local GGUF backend) ================")
    print(f"  {'task':<18} {'metric':<28} score")
    for task in tasks:
        for name, score in summary["scores"].get(task, []):
            print(f"  {task:<18} {name:<28} {score:.4f}")
    return summary
