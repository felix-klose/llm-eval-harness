#!/usr/bin/env python
"""llm-eval-harness: unified CLI for the benchmark harness.

Subcommands:
    run    Download models, run the lm-eval loglikelihood tasks on the local
           GGUF (llama.cpp backend by default, HFLM via --lm-backend hflm),
           start the router server, run the generation evals against
           it, then stop the server. (The full pipeline in one command.)
           With multiple --models entries the pipeline runs once per
           model, in turn.
    serve  Download models and start the router server (blocks until
           Ctrl+C). All --models entries are served on the one router.
           Use this when you want to run evals separately.
    find-slots  Probe the maximum parallel slots for each --models entry
           without OOM, then print the recommended --target-slots value.
    eval   Run the eval suite against an already-running server.
    report Build the unified JSON report for one model's results.
    browser Generate the static model-browser website into ./report.

Examples:
    # Full pipeline (smoke test):
    llm-eval-harness run --models unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M --limit 10

    # Full suite, several models benchmarked one after the other:
    llm-eval-harness run --models unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M \
        LiquidAI/LFM2.5-350M-GGUF:Q4_K_M

    # Start server only (serves all listed models plus the judge), then
    # eval separately:
    llm-eval-harness serve --models unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M &
    llm-eval-harness eval --model-id unsloth__Qwen3-4B-Instruct-2507-GGUF__Q4_K_M \
        --judge-model-id AtlaAI__Selene-1-Mini-Llama-3.1-8B-Q4_K_M-GGUF__selene-1-mini-llama-3.1-8b-q4_k_m.gguf
"""

from __future__ import annotations

import argparse
import dataclasses
import json
import signal
import sys
import time

from .config import DEFAULT_JUDGE_SPEC, HarnessConfig, ModelSpec
from .models import (
    alias_from_model_id,
    alias_from_spec,
    ensure_models,
    find_gguf_for_model_id,
    model_id_from_spec,
    resolve_to_local,
)
from .run_evals import (
    ALL_DATASETS,
    DEFAULT_BFCL_SUBSETS,
    DEFAULT_DATASETS,
    DEFAULT_FEWSHOT,
    run_suite,
    split_datasets,
)


# ---------------------------------------------------------------------------
# Argument parser construction
# ---------------------------------------------------------------------------

def _add_server_args(p: argparse.ArgumentParser) -> None:
    """Server / model / download options shared by `run`, `serve` and
    `find-slots`."""
    p.add_argument("--models", nargs="+", required=True, metavar="MODEL",
                   help="Target model(s): HF repo[:QUANT_OR_FILE.gguf] or "
                        "local .gguf path, e.g. "
                        "unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M. Pass "
                        "several to benchmark them in a row ('run') or "
                        "serve them all on one router ('serve', 'find-slots')")
    p.add_argument("--judge-model", default=DEFAULT_JUDGE_SPEC,
                   help="Judge model (MT-Bench), same format as a --models "
                        "entry")
    p.add_argument("--host", default=None, help="Server host (default 127.0.0.1)")
    p.add_argument("--port", type=int, default=None, help="Server port (default 8080)")
    p.add_argument("--api-key", default=None, help="API key for the server")
    p.add_argument("--llama-bin", dest="llama_bin", default=None,
                   help="Path to the unified `llama` binary (served via "
                        "`llama serve`). If omitted, $LLAMA_BIN is tried "
                        "first, then the pre-built ~/.llama-app/llama, then "
                        "'llama' and 'llama-server' on PATH.")
    p.add_argument("--llama-server-bin", dest="llama_server_bin", default=None,
                   help="Legacy alias for --llama-bin (also $LLAMA_SERVER_BIN); "
                        "accepts a standalone llama-server binary too.")
    p.add_argument("--target-slots", type=int, default=None,
                   help="Parallel slots for the target model (default 4)")
    p.add_argument("--target-ctx-per-slot", type=int, default=None,
                   help="Context per slot for the target model (default 32768)")
    p.add_argument("--target-reasoning", default=None,
                   choices=["off", "on", "auto"],
                   help="Reasoning mode for the target model (default off)")
    p.add_argument("--judge-slots", type=int, default=None,
                   help="Parallel slots for the judge model (default 2)")
    p.add_argument("--judge-ctx-per-slot", type=int, default=None,
                   help="Context per slot for the judge model (default 8192)")
    p.add_argument("--models-max", type=int, default=None,
                   help="Max models resident in VRAM (default 1)")
    p.add_argument("--memory-margin", type=int, default=None,
                   help="MiB kept free per device (default 512)")
    p.add_argument("--ngl", type=int, default=None,
                   help="GPU layers to offload (default 999)")
    p.add_argument("--target-batch-size", type=int, default=None,
                   help="Prompt-processing batch size for the target model "
                        "(default: auto — llama.cpp server default)")
    p.add_argument("--judge-batch-size", type=int, default=None,
                   help="Prompt-processing batch size for the judge model "
                        "(default: auto — llama.cpp server default)")


def _add_eval_args(p: argparse.ArgumentParser) -> None:
    """Eval-suite options shared by `run` and `eval`."""
    p.add_argument("--datasets", nargs="+", choices=ALL_DATASETS,
                   default=DEFAULT_DATASETS, help="Benchmarks to run")
    p.add_argument("--limit", type=int, default=None,
                   help="Samples per dataset, for smoke tests")
    p.add_argument("--use-cache", default=None,
                   help="EvalScope only: output dir of a previous run, to resume from")
    p.add_argument("--fail-on-error", action="store_true",
                   help="EvalScope only: abort on errored samples "
                        "(default: ignore errors)")
    p.add_argument("--max-tokens", type=int, default=4096,
                   help="EvalScope only: generation cap for standard benchmarks")
    p.add_argument("--bfcl-max-tokens", type=int, default=1024,
                   help="EvalScope only: generation cap for BFCL v3")
    p.add_argument("--bfcl-max-steps", type=int, default=10,
                   help="EvalScope only: max inference steps per turn for "
                        "BFCL v3 (default 10; bfcl_eval's upstream "
                        "default is 20)")
    p.add_argument("--no-fc-model", action="store_true",
                   help="EvalScope only: target has no native tool calling")
    p.add_argument("--bfcl-subsets", nargs="+", default=DEFAULT_BFCL_SUBSETS,
                   help="EvalScope only: BFCL v3 subsets to run")
    p.add_argument("--fewshot", default="{}",
                   help="JSON dict of lm-eval task -> num_fewshot overrides")
    p.add_argument("--http-logs", action="store_true",
                   help="Keep per-request httpx INFO logs")
    p.add_argument("--lm-backend", default="llama-cpp",
                   choices=["llama-cpp", "hflm"],
                   help="Backend for the local lm-eval loglikelihood phase: "
                        "'llama-cpp' scores the GGUF directly with "
                        "llama.cpp (default); 'hflm' loads it as a "
                        "transformers model through lm-eval's HFLM")
    p.add_argument("--lm-flash-attn", action=argparse.BooleanOptionalAction,
                   default=None,
                   help="llama-cpp backend only: use llama.cpp flash "
                        "attention for the local loglikelihood phase "
                        "(default: on when CUDA is available)")
    p.add_argument("--log-likelihood-batch-size", default="auto",
                   help="hflm backend only: HFLM batch size for the local "
                        "GGUF loglikelihood phase — 'auto' or an int "
                        "(default auto)")


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(
        prog="llm-eval-harness",
        description="Benchmark harness for llama.cpp router servers: download "
                    "models, start the server, and run evals — all from one CLI.",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    sub = p.add_subparsers(dest="command", required=True)

    run_p = sub.add_parser("run", help="Download, start server, run evals, stop server")
    _add_server_args(run_p)
    _add_eval_args(run_p)

    serve_p = sub.add_parser("serve", help="Download models and start the server (blocks)")
    _add_server_args(serve_p)

    find_p = sub.add_parser(
        "find-slots",
        help="Probe the maximum parallel slots the target model can be "
             "served with without going OOM (restarts the server per probe)")
    _add_server_args(find_p)
    find_p.add_argument("--max-cap", type=int, default=8,
                        help="Never probe above this many slots (default 8)")
    find_p.add_argument("--probe-tokens", type=int, default=None,
                        help="Prompt length per probe request in tokens "
                             "(default: target ctx-per-slot)")

    eval_p = sub.add_parser("eval", help="Run evals against an already-running server")
    eval_p.add_argument("--model-id", required=True,
                        help="Router model id of the model under test")
    eval_p.add_argument("--judge-model-id", required=True,
                        help="Router model id of the MT-Bench judge")
    eval_p.add_argument("--host", default="127.0.0.1")
    eval_p.add_argument("--port", type=int, default=8080)
    eval_p.add_argument("--base-url", default=None)
    eval_p.add_argument("--api-key", default="EMPTY")
    eval_p.add_argument("--target-slots", type=int, default=4,
                        help="Slots the server runs the target model with; "
                             "used as the eval concurrency (default 4)")
    eval_p.add_argument("--target-ctx-per-slot", type=int, default=32768,
                        help="Context per slot the server runs the target "
                             "model with; caps the local llama-cpp "
                             "loglikelihood backend's context size "
                             "(default 32768)")
    eval_p.add_argument("--judge-slots", type=int, default=2,
                        help="Slots the server runs the judge model with; "
                             "used as the eval concurrency for the mt_bench "
                             "judging pass (default 2)")
    eval_p.add_argument("--output-dir", default=None,
                        help="Default: ./results/<alias derived from --model-id>")
    eval_p.add_argument("--target-gguf", default=None,
                        help="Local GGUF file of the model under test, used for "
                             "the local lm-eval loglikelihood phase (default: "
                             "auto-detected from ./models via --model-id)")
    _add_eval_args(eval_p)

    report_p = sub.add_parser(
        "report",
        help="Build the unified JSON report for a model's results "
             "(default: ./results/<alias>/report.json)")
    report_p.add_argument("--model-id", required=True,
                          help="Model alias whose results dir to scan "
                               "(the subdirectory name under ./results)")
    report_p.add_argument("--results-dir", default=None,
                          help="Per-model results dir to scan "
                               "(default: ./results/<model-id>)")
    report_p.add_argument("--output", default=None,
                          help="Report output path "
                               "(default: <results-dir>/report.json)")

    browser_p = sub.add_parser(
        "browser",
        help="Generate the static model-browser website (plain HTML+JS) "
             "from all ./results/<alias>/report.json files")
    browser_p.add_argument("--results-dir", default=None,
                           help="Results root to scan (default: ./results)")
    browser_p.add_argument("--output", default=None,
                           help="Website output directory (default: ./report)")

    return p


# ---------------------------------------------------------------------------
# Config building from parsed args
# ---------------------------------------------------------------------------

def _build_config(args, target_spec: str) -> HarnessConfig:
    """Build a HarnessConfig for one target model, letting env vars fill
    gaps."""
    overrides: dict = {}
    if getattr(args, "host", None):
        overrides["host"] = args.host
    if getattr(args, "port", None):
        overrides["port"] = args.port
    if getattr(args, "api_key", None):
        overrides["api_key"] = args.api_key
    if getattr(args, "llama_bin", None):
        overrides["llama_server_bin"] = args.llama_bin
    elif getattr(args, "llama_server_bin", None):
        overrides["llama_server_bin"] = args.llama_server_bin
    if getattr(args, "models_max", None):
        overrides["models_max"] = args.models_max
    if getattr(args, "memory_margin", None):
        overrides["memory_margin"] = args.memory_margin
    if getattr(args, "ngl", None):
        overrides["ngl"] = args.ngl
    if getattr(args, "target_batch_size", None):
        overrides["target_batch_size"] = args.target_batch_size
    if getattr(args, "judge_batch_size", None):
        overrides["judge_batch_size"] = args.judge_batch_size

    cfg = HarnessConfig.from_env(
        target_spec=target_spec,
        judge_spec=args.judge_model,
        **overrides,
    )
    # Per-model slot/ctx/reasoning overrides.
    if getattr(args, "target_slots", None):
        cfg.target.slots = args.target_slots
    if getattr(args, "target_ctx_per_slot", None):
        cfg.target.ctx_per_slot = args.target_ctx_per_slot
    if getattr(args, "target_reasoning", None):
        cfg.target.reasoning = args.target_reasoning
    if getattr(args, "judge_slots", None):
        cfg.judge.slots = args.judge_slots
    if getattr(args, "judge_ctx_per_slot", None):
        cfg.judge.ctx_per_slot = args.judge_ctx_per_slot
    if getattr(args, "target_batch_size", None):
        cfg.target.batch_size = args.target_batch_size
    if getattr(args, "judge_batch_size", None):
        cfg.judge.batch_size = args.judge_batch_size
    return cfg


# ---------------------------------------------------------------------------
# Subcommand handlers
# ---------------------------------------------------------------------------

def _run_local_lm_phase(args, lm_tasks, target_gguf, output_dir,
                        n_gpu_layers=None, max_length=None) -> None:
    """Run the lm-eval loglikelihood tasks locally on the GGUF.

    Backend is chosen by ``--lm-backend``: ``llama-cpp`` (default) scores
    the GGUF directly with llama.cpp; ``hflm`` loads it as a transformers
    model through lm-eval's HFLM. In both cases the model is loaded,
    evaluated and unloaded (memory freed) inside this call, before any
    server is started. ``max_length`` caps the llama-cpp backend's context
    size (request truncation bound; llama.cpp contexts, including the
    n_parallel probe's, are never sized above it).
    """
    if not lm_tasks:
        return
    if target_gguf is None:
        print("ERROR: the lm-eval loglikelihood tasks need the local GGUF "
              "file; pass --target-gguf.", file=sys.stderr)
        raise SystemExit(1)
    fewshot = dict(DEFAULT_FEWSHOT)
    fewshot.update(json.loads(args.fewshot))
    if args.lm_backend == "hflm":
        from .gguf_lm import run_lm_eval_tasks_gguf

        batch_size = args.log_likelihood_batch_size
        if isinstance(batch_size, str) and batch_size.isdigit():
            batch_size = int(batch_size)
        print(f"\n== lm-eval loglikelihood tasks on local GGUF "
              f"(HFLM backend): {target_gguf} ==")
        run_lm_eval_tasks_gguf(
            tasks=lm_tasks,
            gguf_path=target_gguf,
            fewshot_map=fewshot,
            limit=args.limit,
            output_dir=output_dir,
            batch_size=batch_size,
        )
    else:
        from .llama_cpp_lm import run_lm_eval_tasks_llama_cpp

        print(f"\n== lm-eval loglikelihood tasks on local GGUF "
              f"(llama.cpp backend): {target_gguf} ==")
        run_lm_eval_tasks_llama_cpp(
            tasks=lm_tasks,
            gguf_path=target_gguf,
            fewshot_map=fewshot,
            limit=args.limit,
            output_dir=output_dir,
            max_length=max_length,
            n_gpu_layers=n_gpu_layers,
            flash_attn=getattr(args, "lm_flash_attn", None),
        )


def _write_report(output_dir, model_id, alias) -> None:
    from .report import write_report
    path = write_report(output_dir, model_id=model_id, alias=alias)
    print(f"Unified report: {path}")


def _auto_size_slots(args, cfg, target_local, judge_local, target_id,
                     judge_id) -> None:
    """Probe the max OOM-free slot count for each model and set it on the
    config, unless the user passed an explicit override for that role
    (--target-slots/--target-batch-size or --judge-slots/--judge-batch-size).
    """
    from .slots import find_max_slots

    skip = {
        "target": bool(getattr(args, "target_slots", None)
                       or getattr(args, "target_batch_size", None)),
        "judge": bool(getattr(args, "judge_slots", None)
                      or getattr(args, "judge_batch_size", None)),
    }
    for role in ("target", "judge"):
        if skip[role]:
            print(f"[{role}] slots kept at user/config value "
                  f"{getattr(cfg, role).slots} (override flag passed)")
            continue
        print(f"\n== Auto-sizing {role} slots (find-slots probe) ==")
        n = find_max_slots(cfg, role, target_local, judge_local,
                           target_id, judge_id)
        if n == 0:
            print(f"ERROR: even 1 {role} slot OOMs — check the server log; "
                  f"lower --{role}-ctx-per-slot or pass --{role}-slots.",
                  file=sys.stderr)
            raise SystemExit(1)
        getattr(cfg, role).slots = n
        print(f"[{role}] auto-sized to {n} slots")


def _format_duration(seconds: float) -> str:
    """Format a duration as e.g. '1h 02m 03s', '12m 34s' or '45.2s'."""
    if seconds < 60:
        return f"{seconds:.1f}s"
    seconds = int(round(seconds))
    h, rem = divmod(seconds, 3600)
    m, s = divmod(rem, 60)
    if h:
        return f"{h}h {m:02d}m {s:02d}s"
    return f"{m}m {s:02d}s"


def _run_pipeline(args, model_spec: str) -> None:
    """Full pipeline for ONE target model: download → local GGUF
    loglikelihood evals → start server → remaining evals → stop server."""
    cfg = _build_config(args, model_spec)

    print("== Step 1: resolving/downloading models ==")
    target_local, judge_local, target_id, judge_id = ensure_models(cfg)
    target_alias = alias_from_spec(cfg.target.spec)
    print(f"  target model id: {target_id} (alias: {target_alias})")
    print(f"  judge  model id: {judge_id}")
    print(f"  target file: {target_local}")
    print(f"  judge  file: {judge_local}")

    # Time the eval run for this model, download excluded.
    eval_start = time.perf_counter()

    # Clamp ctx/slot to each model's supported context before anything
    # (evals, find-slots, server) runs, so the combined ctx-size in the
    # preset is never larger than what the model supports.
    from .slots import clamp_ctx_per_slot
    clamp_ctx_per_slot(cfg, target_local, judge_local)

    output_dir = cfg.results_dir_for(target_alias)
    lm_tasks, es_tasks = split_datasets(args.datasets)

    # Step 2 (optional): loglikelihood tasks on the local GGUF model, before
    # the server is started, so the backend's memory is released again.
    # Cap the llama-cpp backend's context at the target ctx per slot (this
    # also bounds the per-context memory its n_parallel probe allocates).
    _run_local_lm_phase(args, lm_tasks, target_local, output_dir,
                        n_gpu_layers=cfg.ngl,
                        max_length=cfg.target.ctx_per_slot)
    server_tasks = es_tasks

    if server_tasks:
        # Step 2.5: auto-size slots now that the local lm-eval phase has
        # released its VRAM, before the server claims any.
        _auto_size_slots(args, cfg, target_local, judge_local,
                         target_id, judge_id)
        print("\n== Step 3: starting server ==")
        from .server import start_server, stop_server
        proc = start_server(
            cfg, [(target_id, target_local, cfg.target)],
            judge_local, judge_id,
        )
        try:
            print("\n== Step 4: running generation evals against the server ==")
            run_suite(
                model_id=target_id,
                judge_model_id=judge_id,
                base_url=cfg.base_url,
                api_key=cfg.api_key or "EMPTY",
                concurrency=cfg.target.slots,
                judge_concurrency=cfg.judge.slots,
                datasets=server_tasks,
                limit=args.limit,
                output_dir=output_dir,
                alias=target_alias,
                use_cache=args.use_cache,
                fail_on_error=args.fail_on_error,
                max_tokens=args.max_tokens,
                bfcl_max_tokens=args.bfcl_max_tokens,
                bfcl_max_steps=args.bfcl_max_steps,
                no_fc_model=args.no_fc_model,
                bfcl_subsets=args.bfcl_subsets,
                http_logs=args.http_logs,
            )
        finally:
            print("\n== Stopping server ==")
            stop_server(proc)
    else:
        print("\n== No server-based tasks; writing unified report ==")
        _write_report(output_dir, target_id, target_alias)

    print(f"\n== Eval run time for '{target_alias}': "
          f"{_format_duration(time.perf_counter() - eval_start)} "
          f"(model download excluded) ==")


def cmd_run(args) -> int:
    """Full pipeline, once per --models entry, in turn. A model that fails
    is reported at the end; the remaining models still run."""
    models: list[str] = args.models
    failures: list[tuple[str, str]] = []
    for idx, model_spec in enumerate(models, 1):
        if len(models) > 1:
            print(f"\n########## model {idx}/{len(models)}: {model_spec} ##########")
        try:
            _run_pipeline(args, model_spec)
        except SystemExit as e:
            failures.append((model_spec, f"exited with {e.code}"))
            print(f"[!] pipeline for '{model_spec}' failed "
                  f"(exit code {e.code}); continuing with the next model",
                  file=sys.stderr)
        except KeyboardInterrupt:
            raise
        except Exception as e:  # noqa: BLE001
            failures.append((model_spec, str(e)))
            print(f"[!] pipeline for '{model_spec}' failed: {e}; "
                  f"continuing with the next model", file=sys.stderr)
    if len(models) > 1:
        print("\n================ run summary ================")
        for model_spec in models:
            failed = next((msg for spec, msg in failures if spec == model_spec),
                          None)
            status = f"FAILED ({failed})" if failed else "ok"
            print(f"  {model_spec:<50} {status}")
    if failures:
        n_ok = len(models) - len(failures)
        print(f"\n{len(failures)} of {len(models)} model(s) failed; "
              f"{n_ok} completed.", file=sys.stderr)
        return 1
    return 0


def cmd_serve(args) -> int:
    """Download models and start the server with every --models entry
    (plus the judge); block until interrupted."""
    from .slots import clamp_spec_ctx_per_slot

    cfg = _build_config(args, args.models[0])

    print("== Resolving models ==")
    judge_local = resolve_to_local(cfg.judge.spec, cfg.models_dir)
    judge_id = model_id_from_spec(cfg.judge.spec)
    print(f"  judge  model id: {judge_id}")

    # One router preset section per target model, each with its own
    # (clamped) serving parameters; the base per-model settings come from
    # the --target-* flags / env, duplicated per model.
    targets = []
    for model_spec in args.models:
        target_local = resolve_to_local(model_spec, cfg.models_dir)
        target_id = model_id_from_spec(model_spec)
        spec = clamp_spec_ctx_per_slot(
            dataclasses.replace(cfg.target, spec=model_spec),
            target_local, f"target {target_id}")
        targets.append((target_id, target_local, spec))
        print(f"  target model id: {target_id}")
    cfg.judge = clamp_spec_ctx_per_slot(cfg.judge, judge_local, "judge")

    from .server import start_server, stop_server
    proc = start_server(cfg, targets, judge_local, judge_id)

    def _handle_sigint(signum, frame):
        print("\n== Stopping server ==")
        stop_server(proc)
        sys.exit(0)

    signal.signal(signal.SIGINT, _handle_sigint)
    signal.signal(signal.SIGTERM, _handle_sigint)
    print("\nServer running. Press Ctrl+C to stop.")
    try:
        proc.wait()
    except KeyboardInterrupt:
        stop_server(proc)
    return 0


def cmd_find_slots(args) -> int:
    """Probe the max OOM-free slot count for each --models entry (the
    judge is probed once up front)."""
    from .slots import clamp_ctx_per_slot, find_max_slots

    # Judge slots are model-independent: probe it once, with the first
    # target model filling the target side of the server.
    cfg = _build_config(args, args.models[0])
    print("== Resolving models ==")
    target_local, judge_local, target_id, judge_id = ensure_models(cfg)
    print(f"  target model id: {target_id}")
    print(f"  target file: {target_local}")
    clamp_ctx_per_slot(cfg, target_local, judge_local)

    print("\n== Probing max slots for the judge model ==")
    judge_max = find_max_slots(
        cfg, "judge", target_local, judge_local, target_id, judge_id,
        max_cap=args.max_cap, probe_tokens=args.probe_tokens,
    )

    failures = []
    target_maxima = []
    for model_spec in args.models:
        cfg = _build_config(args, model_spec)
        print(f"\n== Probing max slots for target model: {model_spec} ==")
        target_local, judge_local, target_id, judge_id = ensure_models(cfg)
        clamp_ctx_per_slot(cfg, target_local, judge_local)
        target_max = find_max_slots(
            cfg, "target", target_local, judge_local, target_id, judge_id,
            max_cap=args.max_cap, probe_tokens=args.probe_tokens,
        )
        target_maxima.append((model_spec, target_id, target_max))
        if target_max == 0:
            print(f"Even 1 target slot failed for '{model_spec}' — check "
                  f"the server log for OOM details.", file=sys.stderr)
            failures.append(model_spec)
        else:
            print(f"Max slots without OOM: target={target_max}, "
                  f"judge={judge_max}")
            print(f"Use them with: --target-slots {target_max} "
                  f"--judge-slots {judge_max}")

    if len(args.models) > 1:
        print("\n================ find-slots summary ================")
        for model_spec, _target_id, target_max in target_maxima:
            print(f"  {model_spec:<50} target={target_max} "
                  f"(judge={judge_max})")
    return 1 if failures else 0


def cmd_eval(args) -> int:
    """Run evals; the lm-eval loglikelihood tasks run locally on the GGUF,
    the generation tasks against an already-running server."""
    from .config import PROJECT_ROOT

    base_url = args.base_url or f"http://{args.host}:{args.port}/v1"
    alias = alias_from_model_id(args.model_id)
    output_dir = args.output_dir or None
    if output_dir is None:
        output_dir = PROJECT_ROOT / "results" / alias
    lm_tasks, es_tasks = split_datasets(args.datasets)

    target_gguf = args.target_gguf
    if lm_tasks and target_gguf is None:
        target_gguf = find_gguf_for_model_id(args.model_id, PROJECT_ROOT / "models")
        if target_gguf is not None:
            print(f"Auto-detected local GGUF for '{args.model_id}': {target_gguf}")

    _run_local_lm_phase(args, lm_tasks, target_gguf, output_dir,
                        max_length=args.target_ctx_per_slot)

    if es_tasks:
        run_suite(
            model_id=args.model_id,
            judge_model_id=args.judge_model_id,
            base_url=base_url,
            api_key=args.api_key,
            concurrency=args.target_slots,
            judge_concurrency=args.judge_slots,
            datasets=es_tasks,
            limit=args.limit,
            output_dir=output_dir,
            alias=alias,
            use_cache=args.use_cache,
            fail_on_error=args.fail_on_error,
            max_tokens=args.max_tokens,
            bfcl_max_tokens=args.bfcl_max_tokens,
            bfcl_max_steps=args.bfcl_max_steps,
            no_fc_model=args.no_fc_model,
            bfcl_subsets=args.bfcl_subsets,
            http_logs=args.http_logs,
        )
    else:
        _write_report(output_dir, args.model_id, alias)
    return 0


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

def cmd_report(args) -> int:
    """Build the unified JSON report from an existing results dir."""
    from .config import PROJECT_ROOT
    from .report import write_report
    results_dir = args.results_dir or PROJECT_ROOT / "results" / args.model_id
    path = write_report(results_dir, args.output, model_id=args.model_id)
    report = json.loads(path.read_text(encoding="utf-8"))
    print(f"Unified report written to {path}")
    for name, node in report.get("benchmarks", {}).items():
        n_sub = len(node.get("subtasks", {}))
        n_metrics = len(node.get("metrics", {}))
        print(f"  {name:<18} engine={node.get('engine'):<10} "
              f"metrics={n_metrics} subtasks={n_sub}")
    return 0


def cmd_browser(args) -> int:
    """Generate the static model-browser website into ./report."""
    from pathlib import Path
    from .config import PROJECT_ROOT
    from .browser import build_browser
    results_dir = Path(args.results_dir) if args.results_dir else PROJECT_ROOT / "results"
    output_dir = Path(args.output) if args.output else PROJECT_ROOT / "report"
    data = build_browser(results_dir, output_dir)
    print(f"Model browser written to {output_dir}/")
    print(f"  index.html, style.css, app.js, data.js")
    print(f"  models: {len(data['models'])}")
    for model in data["models"]:
        cells = "  ".join(
            f"{g['id']}={'' if model['groups'][g['id']] is None else format(model['groups'][g['id']], '.1f') + '%'}"
            for g in data["groups"]
        )
        print(f"    {model['name']}  [{cells}]")
    for name in data.get("skipped", []):
        print(f"  skipped (unreadable report.json): {name}")
    print(f"Open {output_dir / 'index.html'} in a browser.")
    return 0


def main(argv=None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    if args.command == "run":
        return cmd_run(args)
    elif args.command == "serve":
        return cmd_serve(args)
    elif args.command == "find-slots":
        return cmd_find_slots(args)
    elif args.command == "eval":
        return cmd_eval(args)
    elif args.command == "report":
        return cmd_report(args)
    elif args.command == "browser":
        return cmd_browser(args)
    parser.print_help()
    return 1


if __name__ == "__main__":
    sys.exit(main())
