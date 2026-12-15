# llm-eval

Benchmark harness for evaluating models served by a **llama.cpp router
server** (`llama serve --models-preset ...`). Everything — model download,
server startup, and eval execution — is driven by a single CLI:
`llm-eval-harness`.

Two evaluation engines are used, chosen per task:

| Task | Engine | Protocol |
|---|---|---|
| `mmlu_redux` | lm-eval-harness (local GGUF) | loglikelihood (acc) |
| `arc_challenge` | lm-eval-harness (local GGUF) | loglikelihood (acc_norm) |
| `hellaswag` | lm-eval-harness (local GGUF) | loglikelihood (acc_norm) |
| `winogrande` | lm-eval-harness (local GGUF) | loglikelihood (acc_norm) |
| `truthfulqa_mc2` | lm-eval-harness (local GGUF) | loglikelihood (mc2) |
| `gsm8k` | EvalScope | generation (exact-match acc) |
| `ifeval` | EvalScope | generation |
| `mt_bench` | EvalScope | generation, LLM-judged |
| `bfcl_v3` (all 17 subsets) | EvalScope | generation, function calling |

The lm-eval loglikelihood tasks run **locally on the target GGUF**, before
the llama.cpp server is started, via one of two backends
(`--lm-backend`):

- `llama-cpp` (default): the GGUF is scored directly by llama.cpp through
  llama-cpp-python — no transformers dequantization (see
  `llama_cpp_lm.py`; for GPU offload, see
  [GPU support for the llama-cpp backend](#gpu-support-for-the-llama-cpp-backend-llama-cpp-python)).
  Contexts are freed again afterwards so their memory
  is available for the server.
- `hflm`: the GGUF is loaded as a transformers `PreTrainedModel` and scored
  by lm-eval's HFLM in batched GPU forward passes (`batch_size="auto"`;
  see `gguf_lm.py`), then fully unloaded (all references dropped, GC +
  CUDA cache emptied).

The generation tasks (gsm8k included — it is a generation task, not
loglikelihood) go through the server's API via EvalScope.

Notes:

- `mmlu_redux` runs as a **custom loglikelihood task** shipped in
  `src/llm_eval_harness/lm_eval_tasks/mmlu_redux/` — lm-eval ships MMLU
  Redux only as a generative task, so the harness provides the
  multiple-choice (loglikelihood) variant itself: the same protocol as
  lm-eval's `mmlu` task (57 subjects, groups `mmlu_redux_stem`,
  `mmlu_redux_humanities`, `mmlu_redux_social_sciences`,
  `mmlu_redux_other`), pointed at the
  [`fxmarty/mmlu-redux-2.0-ok`](https://huggingface.co/datasets/fxmarty/mmlu-redux-2.0-ok)
  dataset (~100 re-annotated questions per subject, test split only, so
  it runs zero-shot). The task package is registered automatically via
  lm-eval's `TaskManager(include_path=...)`. `truthfulqa_mc2` replaces
  `truthful_qa`.
- The lm-eval scores **are** comparable to published leaderboard values.
  The EvalScope scores are not (different protocol).
- All files the harness writes stay inside this project directory:
  downloaded models in `./models/`, results in `./results/<alias>/`.

## Requirements

- A **pre-built llama.cpp `llama` executable** — the router mode that the
  CLI depends on (`llama serve --models-preset ...`, `--models-max`,
  `--models-memory-margin`) ships in the official pre-built packages:
  <https://github.com/ggml-org/llama.cpp/releases>
  (router/server flags are documented in
  <https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md>).
  The CLI looks for the pre-built `~/.llama-app/llama` first, then `llama`
  on `PATH` (a legacy standalone `llama-server` on `PATH` also works).
  Set the `LLAMA_BIN` environment variable or pass `--llama-bin` to point
  at a different binary (`LLAMA_SERVER_BIN` / `--llama-server-bin` are
  kept as legacy aliases).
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

## GPU support for the llama-cpp backend (llama-cpp-python)

The default `llama-cpp` loglikelihood backend only offloads layers to the
GPU (`--ngl`, used as the backend's `n_gpu_layers`) if its
`llama-cpp-python` dependency is built with CUDA support. A plain
`pip install llama-cpp-python` compiles llama.cpp for **CPU only** — GPU
offload is then silently ignored. Worse, a build compiled against a
CUDA/architecture setup that does not match the system can crash at model
load with `Illegal instruction (core dumped)`, so install a matching build
before running the full pipeline.

### Check the system's CUDA toolkit first

Pick the install variant from the CUDA version actually installed:

```bash
nvcc --version     # the installed CUDA toolkit version -> use this to pick the wheel tag
nvidia-smi         # driver version + max CUDA version the DRIVER supports (top right)
nvidia-smi --query-gpu=compute_cap --format=csv,noheader   # GPU compute capability
```

`nvcc` ships with the CUDA toolkit and reports its version (e.g.
`release 12.4` → wheel tag `cu124`). `nvidia-smi` reports the *driver's*
maximum supported CUDA version — it is **not** the installed toolkit
version; the wheel's CUDA version must not exceed it. If `nvcc` is not
found, the CUDA toolkit is not installed (or not on `PATH`).

### Install a prebuilt CUDA wheel

Per <https://pypi.org/project/llama-cpp-python/>, prebuilt wheels with
CUDA support are available from an extra index, with tag matching the
toolkit version reported by `nvcc`:

```bash
uv pip install --python .venv/bin/python llama-cpp-python \
    --extra-index-url https://abetlen.github.io/llama-cpp-python/whl/<cuda-version>
```

Wheel tags: `cu118` (CUDA 11.8), `cu121`/`cu122`/`cu123`/`cu124`/`cu125`
(CUDA 12.1–12.5), `cu130` (CUDA 13.0), `cu132` (CUDA 13.2). Example for a
CUDA 12.4 toolkit:

```bash
uv pip install --python .venv/bin/python llama-cpp-python \
    --extra-index-url https://abetlen.github.io/llama-cpp-python/whl/cu124
```

Wheel requirements (see the PyPI page for the authoritative list): the
CUDA version matches the tag, GPU compute capability is 6.0–8.9 for
`cu118` wheels, 6.0+ for CUDA 12 wheels, 7.5+ for CUDA 13 wheels, and
Python is 3.10–3.12 (this harness uses 3.11). If the toolkit's minor
version has no exact tag, use the closest lower tag within the same
major version. The CUDA runtime libraries the wheel links against
(cuBLAS etc.) can come from the system toolkit or from the pip-provided
`cuda-toolkit` / `nvidia-*` packages — in either case the CUDA version
must match the wheel tag, and the driver (`nvidia-smi`) must support it.

Two gotchas:

- The wheel index lags PyPI releases: at the time of writing its newest
  version is 0.3.37, while this project pins 0.3.38 (needed for the
  `lfm2moe` / `lfm3` architectures). **No prebuilt CUDA wheel exists
  for the pinned version** — the source build below is the only CUDA
  option until the index catches up.
- The project's `pyproject.toml`/`uv.lock` reference plain PyPI, whose
  `llama-cpp-python` package builds from source for CPU only. A plain
  `uv sync` (or recreating `.venv`) therefore replaces the CUDA build
  with the CPU build — the GPU is then *silently* unused. Re-sync with
  the no-binary override so `llama-cpp-python` is always compiled from
  source with CUDA:

  ```bash
  CMAKE_ARGS="-DGGML_CUDA=on" uv sync --no-binary-package llama-cpp-python
  ```

### Alternative: build from source with the local toolkit

If you prefer a build tailored to your machine (or no wheel matches):

```bash
CMAKE_ARGS="-DGGML_CUDA=on" \
    uv pip install --python .venv/bin/python llama-cpp-python \
    --force-reinstall --no-cache
```

This compiles llama.cpp against the local CUDA toolkit (`nvcc`) and the
native CPU architecture, and takes considerably longer than a wheel.

### Verify the installed build

```bash
.venv/bin/python -c "import llama_cpp; print(llama_cpp.llama_supports_gpu_offload())"
```

`True` means GPU offload is available to the llama-cpp backend. A quick
load test (any small GGUF) catches `Illegal instruction`-style build
mismatches before a long eval run:

```bash
.venv/bin/python -c "
from llama_cpp import Llama
Llama('models/<model>.gguf', n_ctx=512, n_gpu_layers=-1, verbose=True)
print('load OK')"
```

## Usage

### Full pipeline (download → serve → eval → stop)

```bash
# Smoke test (10 samples per dataset):
.venv/bin/llm-eval-harness run \
    --models unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M --limit 10

# Full suite:
.venv/bin/llm-eval-harness run \
    --models unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M

# Subset of datasets:
.venv/bin/llm-eval-harness run \
    --models unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M \
    --datasets mmlu_redux gsm8k ifeval

# Several models, benchmarked one after the other in a single run:
.venv/bin/llm-eval-harness run \
    --models unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M \
             LiquidAI/LFM2.5-350M-GGUF:Q4_K_M
```

`--models` accepts one or more target models. With several entries the
whole pipeline (download, local loglikelihood evals, slot probe, server,
generation evals, shutdown) runs once per model, in turn; a model that
fails is reported in the end-of-run summary and does not stop the others.

The CLI downloads both the target and judge models into `./models/` (once),
then runs the pipeline in phases: (1) the lm-eval loglikelihood tasks on the
local GGUF (model loaded and unloaded again, no server needed), (2) an
automatic `find-slots` probe that measures the max OOM-free slot count for
the target and judge and uses it as their `parallel` setting (skipped for
a model when `--target-slots`/`--target-batch-size` or
`--judge-slots`/`--judge-batch-size` is passed; see `find-slots` below), (3)
`llama serve` in router mode, (4) the EvalScope generation tasks (gsm8k,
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
# Terminal 1 — start the server (blocks until Ctrl+C); all --models
# entries are served on the one router:
.venv/bin/llm-eval-harness serve \
    --models unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M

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
subtasks (`mmlu_redux -> mmlu_redux_stem -> mmlu_redux_abstract_algebra -> ...`), every group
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
