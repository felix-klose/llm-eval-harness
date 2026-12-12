# llm-eval

Benchmark harness for evaluating models served by a **llama.cpp router
server** (`llama-server --models-preset ...`). Everything — model download,
server startup, and eval execution — is driven by a single CLI:
`llm-eval-harness`.

Two evaluation engines are used, chosen per task:

| Task | Engine | Protocol |
|---|---|---|
| `mmlu` | lm-eval-harness (local GGUF) | loglikelihood (acc_norm) |
| `arc_challenge` | lm-eval-harness (local GGUF) | loglikelihood (acc_norm) |
| `hellaswag` | lm-eval-harness (local GGUF) | loglikelihood (acc_norm) |
| `winogrande` | lm-eval-harness (local GGUF) | loglikelihood (acc_norm) |
| `truthfulqa_mc2` | lm-eval-harness (local GGUF) | loglikelihood (mc2) |
| `gsm8k` | EvalScope | generation (exact-match acc) |
| `ifeval` | EvalScope | generation |
| `mt_bench` | EvalScope | generation, LLM-judged |
| `bfcl_v3` (16 subsets; `multi_turn_long_context` excluded) | EvalScope | generation, function calling |

The lm-eval loglikelihood tasks run **locally on the target GGUF**: it is
loaded directly as a transformers `PreTrainedModel` and scored by lm-eval's
HFLM in batched GPU forward passes (`batch_size="auto"`). This runs **before**
the llama.cpp server is started; the model is then fully unloaded (all
references dropped, GC + CUDA cache emptied) so its VRAM is free for the
server. The generation tasks (gsm8k included — it is a generation task, not
loglikelihood) go through the server's API via EvalScope.

Notes:

- `mmlu` replaces the former EvalScope `mmlu_redux` task (lm-eval has no
  `mmlu_redux` loglikelihood task); `truthfulqa_mc2` replaces `truthful_qa`.
- `gsm8k` runs **5-shot** CoT (the lm-eval protocol), overriding EvalScope's
  built-in 4-shot default; tune with `--gsm8k-fewshot`.
- The lm-eval tasks use the standard lm-eval few-shot counts: `mmlu` 5,
  `arc_challenge` 25, `hellaswag` 10, `winogrande` 5, `truthfulqa_mc2` 0;
  override per task with `--fewshot '{"mmlu": 0}'`.
- `bfcl_v3` runs 16 of the 17 subsets: the `multi_turn_long_context`
  long-context benchmark is **excluded** (its deliberately huge prompts need
  a large ctx-per-slot on the server). Pass it explicitly via
  `--bfcl-subsets multi_turn_long_context` if you want it.
- The lm-eval scores **are** comparable to published leaderboard values.
  The EvalScope scores are not (different protocol).
- All files the harness writes stay inside this project directory:
  downloaded models in `./models/`, results in `./results/<alias>/`.

## Requirements

- A **custom llama.cpp build** — the router mode that the CLI depends on
  (`--models-preset`, `--models-max`, `--models-memory-margin`) requires a
  current source build. Build it following the official docs:
  <https://github.com/ggml-org/llama.cpp/blob/master/docs/build.md>
  (router/server flags are documented in
  <https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md>).
  The CLI looks for `llama-server` on `PATH` by default; set the
  `LLAMA_SERVER_BIN` environment variable or pass `--llama-server-bin` to
  point at a custom binary.
- Python >= 3.11 with `uv` (or plain `pip`).

## Install

```bash
uv venv .venv --python 3.11
uv pip install --python .venv/bin/python -e .
```

This installs the Python dependencies (declared in `pyproject.toml`:
`lm_eval`, `evalscope[bfcl,ifeval]`, `bfcl-eval`, ...) and registers the CLIs:

- `llm-eval-harness` — the unified CLI (download + serve + eval)
- `run-evals` — standalone eval runner for the generation tasks (assumes a
  server is already running)

## Usage

### Full pipeline (download → serve → eval → stop)

```bash
# Smoke test (10 samples per dataset):
.venv/bin/llm-eval-harness run \
    --model unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M --limit 10

# Full suite:
.venv/bin/llm-eval-harness run \
    --model unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M

# Subset of datasets:
.venv/bin/llm-eval-harness run \
    --model unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M \
    --datasets mmlu gsm8k ifeval
```

The CLI downloads both the target and judge models into `./models/` (once),
then runs the pipeline in phases: (1) the lm-eval loglikelihood tasks on the
local GGUF (model loaded and unloaded again, no server needed), (2) an
automatic `find-slots` probe that measures the max OOM-free slot count for
the target and judge and uses it as their `parallel` setting (skipped for
a model when `--target-slots`/`--target-batch-size` or
`--judge-slots`/`--judge-batch-size` is passed; see `find-slots` below), (3)
`llama-server` in router mode, (4) the EvalScope generation tasks (gsm8k,
ifeval, mt_bench, bfcl_v3) with concurrency = target slots, (5) server
shutdown. mt_bench runs as two passes so the router never swaps between the
target and judge model within a single run: first the answer generation
with the target model (concurrency = target slots, judged by EvalScope's
mock model so nothing is scored yet), then the judging pass with the judge
model (concurrency = judge slots) reusing the cached predictions via
`use_cache`. If no server-based tasks are selected, the server is not
started at all. Results land in `./results/<alias>/` (see below).

### Serve and eval separately

```bash
# Terminal 1 — start the server (blocks until Ctrl+C):
.venv/bin/llm-eval-harness serve \
    --model unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M

# Terminal 2 — run evals against it:
.venv/bin/llm-eval-harness eval \
    --model-id unsloth__Qwen3-4B-Instruct-2507-GGUF__Q4_K_M \
    --judge-model-id AtlaAI__Selene-1-Mini-Llama-3.1-8B-Q4_K_M-GGUF__selene-1-mini-llama-3.1-8b-q4_k_m.gguf \
    --limit 10
```

### Model ids

Router model ids are derived from the model spec (HF repo or local path)
by replacing `/` and `:` with `__`:

| Spec | Model id |
|---|---|
| `unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M` | `unsloth__Qwen3-4B-Instruct-2507-GGUF__Q4_K_M` |
| `/models/foo.gguf` | `foo` |

These ids are used as the preset section names (the `model` field clients
send). For display and for the results subdirectory under `./results/` the
harness uses a shorter *alias*: just the model part of the HF id (the repo
name without org and quant/file tag):

| Spec | Model id | Alias |
|---|---|---|
| `unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M` | `unsloth__Qwen3-4B-Instruct-2507-GGUF__Q4_K_M` | `Qwen3-4B-Instruct-2507-GGUF` |
| `/models/foo.gguf` | `foo` | `foo` |

### Unified report

Every run writes a unified JSON report to `./results/<alias>/report.json`
(regenerate anytime with `llm-eval-harness report --model-id <alias>`).
The report carries both the router `model_id` and the readable `alias`.
It merges all benchmarks into one file: groups are scaffolded into their
subtasks (`mmlu -> mmlu_stem -> mmlu_abstract_algebra -> ...`), every group
node also carries the eval results of the full group, and all metrics of a
task are kept (e.g. `acc,none` + `acc_stderr,none`, or all four IFEval
metrics).

### Model browser website

```bash
.venv/bin/llm-eval-harness browser            # scans ./results, writes ./report
.venv/bin/llm-eval-harness browser --output ./report
```

Generates a static, dependency-free website (plain HTML + CSS + vanilla JS)
in `./report/` — open `./report/index.html` in a browser. The first page
lists every evaluated model with the four task groups (General Intelligence:
average of all remaining tasks, `acc_norm` where available else `acc`; Chat:
MT-Bench on [1-10] scaled to a percentage; Instruction Following: IFEval
average of prompt-/instruction-level strict accuracy; Tool Calling: BFCL v3
accuracy). Clicking a group scaffolds down into the atomic tasks of the
harness hierarchy. All values are percentages, tables are sortable by name
or any value, and the site supports light/dark mode.

See `llm-eval-harness --help` and `llm-eval-harness <subcommand> --help`
for all options (port, slots, ctx-per-slot, batch sizes, etc.).
EvalScope concurrency is always set to the target model's slot count.
