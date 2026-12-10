# llm-eval

Benchmark harness for evaluating models served by a **llama.cpp router
server** (`llama-server --models-preset ...`, started by `start-server.sh`).

Two evaluation engines are used, chosen per task:

| Task | Engine | Protocol |
|---|---|---|
| `mmlu` | lm-eval-harness | loglikelihood (acc_norm) |
| `arc_challenge` | lm-eval-harness | loglikelihood (acc_norm) |
| `hellaswag` | lm-eval-harness | loglikelihood (acc_norm) |
| `winogrande` | lm-eval-harness | loglikelihood (acc_norm) |
| `truthfulqa_mc2` | lm-eval-harness | loglikelihood (mc2) |
| `gsm8k` (5-shot) | lm-eval-harness | loglikelihood (acc) |
| `ifeval` | EvalScope | generation |
| `mt_bench` | EvalScope | generation, LLM-judged |
| `bfcl_v3` (all 17 subsets) | EvalScope | generation, function calling |

Notes:

- `mmlu` replaces the former EvalScope `mmlu_redux` task (lm-eval has no
  `mmlu_redux` loglikelihood task); `truthfulqa_mc2` replaces `truthful_qa`.
- The lm-eval scores **are** comparable to published leaderboard values.
  The EvalScope scores are not (different protocol).
- All files the harness writes (reports, lm-eval result JSONs) stay inside
  this project directory (`outputs/` by default).

## Requirements

- A **custom llama.cpp build** — the router mode that `start-server.sh`
  depends on (`--models-preset`, `--models-max`, `--models-memory-margin`)
  requires a current source build. Build it following the official docs:
  <https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md>
  (router/server flags are documented in
  <https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md>).
  Then point `start-server.sh` at the binary via `--llama-server-bin`,
  `LLAMA_SERVER_BIN`, or a `server.env` file next to the script.
- Python >= 3.11 with `uv` (or plain `pip`).

## Install

```bash
uv venv .venv --python 3.11
uv pip install --python .venv/bin/python -e .
```

This installs the Python dependencies (declared in `pyproject.toml`:
`lm_eval`, `evalscope[bfcl,ifeval]`, `bfcl-eval`, ...) and registers two
CLI tools:

- `run-evals` — the benchmark suite runner
- `lm-eval-llama-server` — the stock `lm-eval` CLI with the custom
  `llama-server` model registered

## Usage

1. Start the router server (target = model under test, judge = MT-Bench
   judge):

   ```bash
   ./.start-server.sh --target-model unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M
   ```

2. Run the suite (smoke test first):

   ```bash
   .venv/bin/run-evals --limit 10
   .venv/bin/run-evals                      # full suite
   .venv/bin/run-evals --datasets mmlu gsm8k ifeval
   ```

   lm-eval tasks are run one at a time through `simple_evaluate()` and each
   full result is stored as JSON under `outputs/lm-eval/<task>_<timestamp>.json`.
   EvalScope tasks write their usual timestamped report folders under
   `outputs/`.

3. Or drive lm-eval directly with the custom model:

   ```bash
   .venv/bin/lm-eval-llama-server run \
       --model llama-server \
       --model_args base_url=http://localhost:8080,model=target,num_threads=4 \
       --tasks hellaswag --num_fewshot 10 --batch_size auto
   ```

See `run-evals --help` and `start-server.sh --help` for all options.
