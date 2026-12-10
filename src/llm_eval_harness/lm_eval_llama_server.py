"""lm-eval-llama-server: lm-eval CLI wrapper with the custom `llama-server`
model registered, for use against a llama.cpp router server (start-server.sh).

Usage (after `pip install .` / `uv pip install -e .`):

    lm-eval-llama-server run \
        --model llama-server \
        --model_args base_url=http://localhost:8080,model=target \
        --tasks hellaswag --num_fewshot 10 --batch_size auto --cache_requests true

Everything after the command name is passed straight through to the lm-eval
CLI (`lm-eval run ...`), so all lm-eval flags work unchanged. The only
difference from the stock `lm-eval` binary is that `--model llama-server`
is available.

Model args (comma-separated key=value in --model_args):
    base_url          server root, e.g. http://localhost:8080  (required)
    model             router model id, e.g. target              (required)
    top_logprobs      initial top_logprobs N for scoring          (default 100)
    max_top_logprobs  ceiling for N on retry                      (default 5000)
    max_gen_toks      default generation cap                      (default 256)
    num_threads       parallel requests (keep <= server slots)    (default 4)
"""

try:
    from . import llama_server_lm  # noqa: F401  (registers the "llama-server" model)
except ImportError:  # running as a plain script, not as an installed package
    import llama_server_lm  # noqa: F401

from lm_eval.__main__ import cli_evaluate


def main():
    cli_evaluate()


if __name__ == "__main__":
    main()
