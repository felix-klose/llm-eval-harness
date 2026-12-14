#!/usr/bin/env python
"""run_evals: run the generation benchmark suite against a llama.cpp router
server via its OpenAI-compatible API.

Two engines are used, chosen per task:

  * lm-eval-harness (loglikelihood / multiple-choice scoring):
        mmlu_redux (custom loglikelihood task in lm_eval_tasks/; lm-eval
        ships MMLU Redux only as a generative task), arc_challenge,
        hellaswag, winogrande, truthfulqa_mc2 (replaces truthful_qa)
    These run locally on the target GGUF (llama.cpp backend by default,
    or lm-eval's HFLM via ``--lm-backend hflm``; see llama_cpp_lm.py and
    gguf_lm.py), driven by the unified CLI before the server is started —
    there is no server-based lm-eval path.

  * EvalScope (generation-based protocols, via the server API):
        gsm8k, ifeval, mt_bench, bfcl_v3 (function calling; needs the
        evalscope[bfcl] extra). mt_bench runs in two passes (see
        run_mt_bench_two_pass): predictions from the target model with a
        mock judge, then judging by the judge model on the same server
        with the predictions reused from cache — so the router never has
        to swap between the target and judge model within one run.

Important: the lm-eval tasks report loglikelihood metrics (acc_norm, mc2,
...) that ARE comparable to published leaderboard values. The EvalScope tasks
report EvalScope-protocol scores (judge scores, generation accuracy), which
are NOT comparable to lm-eval leaderboard numbers.

This module is normally driven by the unified ``llm-eval-harness`` CLI
(cli.py); ``run_suite()`` is the programmatic entry point for the
server-based generation tasks.
"""

import argparse
import dataclasses
import json
import logging
import re
import sys
import time
import urllib.request
from pathlib import Path

from .config import PROJECT_ROOT

DEFAULT_OUTPUT_DIR = PROJECT_ROOT / "results"

# Tasks run through lm-eval-harness on the local GGUF (loglikelihood
# scoring; driven by the CLI via llama_cpp_lm.py / gguf_lm.py, not
# through this module).
LM_EVAL_TASKS = [
    "mmlu_redux", "arc_challenge", "hellaswag", "winogrande", "truthfulqa_mc2",
]

# Tasks run through EvalScope against the server API (generation-based
# protocols). gsm8k is a generation task (5-shot CoT in lm-eval), so it
# goes through the API like the other generation benchmarks.
EVALSCOPE_TASKS = ["gsm8k", "ifeval", "mt_bench", "bfcl_v3"]

ALL_DATASETS = LM_EVAL_TASKS + EVALSCOPE_TASKS

# Default suite: all tasks from both engines.
DEFAULT_DATASETS = list(ALL_DATASETS)

# Judge config for the mt_bench prediction pass: evalscope's mock model
# answers judge requests locally (no server load). Its output never parses
# as a verdict, which pass 1 tolerates via ignore_errors — the pass only
# exists to generate the answers.
MOCK_JUDGE_CONFIG = {
    "strategy": "llm",
    "models": [{"model_id": "mockllm", "eval_type": "mock_llm"}],
}


def split_datasets(datasets):
    """Split a dataset list into (lm-eval tasks, EvalScope tasks)."""
    lm_tasks = [d for d in datasets if d in LM_EVAL_TASKS]
    es_tasks = [d for d in datasets if d in EVALSCOPE_TASKS]
    return lm_tasks, es_tasks

# Few-shot counts for the lm-eval tasks: everything is zero-shot.
# (gsm8k runs through EvalScope now, which applies its own few-shot CoT
# prompt.)
DEFAULT_FEWSHOT = {task: 0 for task in LM_EVAL_TASKS}

# BFCL v3 subsets: all 17, including multi_turn_long_context (its prompts are
# deliberately huge; it needs a large ctx-per-slot on the server).
BFCL_ALL_SUBSETS = [
    "simple", "multiple", "parallel", "parallel_multiple", "java", "javascript",
    "live_simple", "live_multiple", "live_parallel", "live_parallel_multiple",
    "irrelevance", "live_relevance", "live_irrelevance", "multi_turn_base",
    "multi_turn_miss_func", "multi_turn_miss_param", "multi_turn_long_context",
]
DEFAULT_BFCL_SUBSETS = list(BFCL_ALL_SUBSETS)


def check_server(base_url, api_key, needed_ids):
    """Verify the router is up and exposes the required model ids."""
    req = urllib.request.Request(
        base_url.rstrip("/") + "/models",
        headers={"Authorization": f"Bearer {api_key}"},
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            data = json.load(r)
    except Exception as e:  # noqa: BLE001
        print(f"ERROR: cannot reach {base_url}: {e}", file=sys.stderr)
        print("Start the server first, e.g.:\n"
              "  llm-eval-harness serve --models <spec>", file=sys.stderr)
        sys.exit(1)
    ids = {m.get("id") for m in data.get("data", [])}
    missing = [i for i in needed_ids if i not in ids]
    if missing:
        print(f"ERROR: server does not expose model id(s): {', '.join(missing)}",
              file=sys.stderr)
        print(f"Available: {', '.join(sorted(i for i in ids if i))}", file=sys.stderr)
        sys.exit(1)
    print(f"Server OK at {base_url}; models: {', '.join(sorted(i for i in ids if i))}")


# ---------------------------------------------------------------------------
# lm-eval helpers (used by the local GGUF backends in gguf_lm.py /
# llama_cpp_lm.py)
# ---------------------------------------------------------------------------

def lm_eval_scores(results, task):
    """Flatten results['results'][task] into (metric, score) pairs."""
    entry = results.get("results", {}).get(task, {})
    scores = []
    for key, value in entry.items():
        if key in ("name", "alias", "sample_len"):
            continue
        if isinstance(value, (int, float)) and not isinstance(value, bool):
            scores.append((key, float(value)))
    return scores


def lm_eval_task_manager():
    """lm-eval TaskManager that also indexes the custom task packages
    shipped in this harness (``llm_eval_harness/lm_eval_tasks/``) on top
    of lm-eval's built-in tasks.

    This is what makes ``mmlu_redux`` runnable as a loglikelihood
    (multiple_choice) task: lm-eval ships MMLU Redux only as a generative
    task, so the loglikelihood variant lives here as a custom package
    (same protocol as lm-eval's ``mmlu`` task, pointed at the
    ``fxmarty/mmlu-redux-2.0-ok`` dataset).
    """
    from pathlib import Path

    from lm_eval.tasks import TaskManager

    custom_dir = Path(__file__).parent / "lm_eval_tasks"
    return TaskManager(include_path=str(custom_dir))


# ---------------------------------------------------------------------------
# EvalScope engine (generation tasks)
# ---------------------------------------------------------------------------

def build_dataset_args(ds, is_fc_model, bfcl_subsets=None):
    if ds == "bfcl_v3":
        out = {"extra_params": {"is_fc_model": is_fc_model}}
        if bfcl_subsets and bfcl_subsets != ["all"]:
            out["subset_list"] = list(bfcl_subsets)
        return out
    return {}


def apply_bfcl_max_steps(max_steps):
    """Override bfcl_eval's per-turn inference step limit.

    BFCL v3's generation loop caps the number of model inference steps
    per multi-turn step with the module constant
    ``bfcl_eval.constants.default_prompts.MAXIMUM_STEP_LIMIT`` (hardcoded
    upstream, not exposed through TaskConfig/dataset_args). The loop
    imports it at call time from that module, so patching the module
    attribute before the run takes effect.
    """
    if max_steps <= 0:
        raise ValueError("bfcl_max_steps must be greater than 0")
    from bfcl_eval.constants import default_prompts
    default_prompts.MAXIMUM_STEP_LIMIT = max_steps


def build_generation_config(ds, max_tokens, bfcl_max_tokens):
    if ds == "mt_bench":
        # The adapter enforces the official 1024-token generation cap itself;
        # only pin the temperature for reproducibility.
        return {"temperature": 0}
    if ds == "bfcl_v3":
        return {"temperature": 0, "max_tokens": bfcl_max_tokens,
                "parallel_tool_calls": True}
    return {"temperature": 0, "max_tokens": max_tokens}


def quiet_http_loggers():
    """Silence the per-request INFO logs of the HTTP clients used under the
    hood (httpx, and the httpx2 fork EvalScope uses)."""
    for name in ("httpx", "httpx2"):
        logging.getLogger(name).setLevel(logging.WARNING)


def extract_scores(run_task_result):
    """Pull metrics and execution counts out of what EvalScope's run_task
    returns. Written defensively so report-shape changes across EvalScope
    versions degrade to missing extras, not crashes."""
    scores = {}
    if not isinstance(run_task_result, dict):
        return scores
    for bench, report in run_task_result.items():
        metrics = getattr(report, "metrics", None)
        if metrics is None and isinstance(report, dict):
            metrics = report.get("metrics", [])
        entries = []
        for m in metrics or []:
            name = getattr(m, "name", None)
            score = getattr(m, "score", None)
            num = getattr(m, "num", None)
            if name is None and isinstance(m, dict):
                name = m.get("name")
                score = m.get("score")
                num = m.get("num")
            if name is not None and score is not None:
                try:
                    entries.append((str(name), float(score),
                                    int(num) if num is not None else None))
                except (TypeError, ValueError):
                    continue
        exec_summary = getattr(report, "execution_summary", None)
        exec_tuple = None
        if exec_summary is not None:
            try:
                exec_tuple = (int(exec_summary.requested),
                              int(exec_summary.succeeded),
                              int(exec_summary.errored))
            except (AttributeError, TypeError, ValueError):
                exec_tuple = None
        if entries:
            scores[str(bench)] = {"metrics": entries, "exec": exec_tuple}
    return scores


def taskconfig_supported_fields():
    """Field names accepted by evalscope's TaskConfig, across versions."""
    from evalscope.config import TaskConfig
    try:
        return {f.name for f in dataclasses.fields(TaskConfig)}
    except TypeError:
        pass
    try:
        return set(TaskConfig.model_fields.keys())  # pydantic v2
    except AttributeError:
        return None


def run_evalscope_task(ds, model_id, judge_model_id, base_url, api_key,
                       concurrency, output_dir, limit, use_cache,
                       ignore_errors, max_tokens, bfcl_max_tokens,
                       no_fc_model, bfcl_subsets, supported,
                       bfcl_max_steps=10,
                       judge=None, rerun_review=False):
    """Run one EvalScope task; returns the raw run_task result.

    ``judge`` overrides the mt_bench judge config (default: the real judge
    model on the router). ``rerun_review`` is passed through to EvalScope;
    combined with ``use_cache`` it reuses cached predictions while forcing
    the review/scoring to re-run (needed when the judge config changed
    between passes).
    """
    from evalscope import run_task
    from evalscope.config import TaskConfig

    if ds == "bfcl_v3":
        apply_bfcl_max_steps(bfcl_max_steps)

    is_fc_model = not no_fc_model
    desired = {
        "model": model_id,
        "api_url": base_url,
        "api_key": api_key,
        "eval_type": "openai_api",
        "datasets": [ds],
        "dataset_args": {ds: build_dataset_args(ds, is_fc_model, bfcl_subsets)},
        "generation_config": build_generation_config(ds, max_tokens, bfcl_max_tokens),
        "eval_batch_size": concurrency,
        "work_dir": str(output_dir),
        "ignore_errors": ignore_errors,
    }
    if limit is not None:
        desired["limit"] = limit
    if use_cache:
        desired["use_cache"] = use_cache
    if rerun_review:
        desired["rerun_review"] = True
    if ds == "mt_bench":
        if judge is None:
            judge = {
                "strategy": "llm",
                "models": [{
                    "model_id": judge_model_id,
                    "api_url": base_url,
                    "api_key": api_key,
                }],
            }
        desired["judge"] = judge
    if supported is not None:
        dropped = [k for k in desired if k not in supported]
        if dropped:
            print(f"  (TaskConfig ignores unsupported keys: {', '.join(dropped)})")
        desired = {k: v for k, v in desired.items() if k in supported}
    return run_task(task_cfg=TaskConfig(**desired))


# Timestamped EvalScope run dirs: <YYYYMMDD_HHMMSS>/ (the same pattern
# report.py scans under the per-model results dir).
_ES_RUN_STAMP_RE = re.compile(r"\d{8}_\d{6}")


def _run_dir_stamps(output_dir: Path) -> set:
    """Names of the timestamped EvalScope run dirs inside output_dir."""
    if not output_dir.is_dir():
        return set()
    return {p.name for p in output_dir.iterdir()
            if p.is_dir() and _ES_RUN_STAMP_RE.fullmatch(p.name)}


def run_mt_bench_two_pass(model_id, judge_model_id, base_url, api_key,
                          target_concurrency, judge_concurrency, output_dir,
                          limit, use_cache, ignore_errors, max_tokens,
                          bfcl_max_tokens, no_fc_model, bfcl_subsets, supported,
                          bfcl_max_steps=10):
    """Run mt_bench in two passes so the router never swaps models mid-run.

    Pass 1 generates both answer turns with the target model only: the judge
    is evalscope's mock model (local, zero server load) and ignore_errors is
    forced on, so every answer is generated even though mock verdicts never
    parse. Concurrency = target model server slots.

    Pass 2 re-runs the task with the real judge model, ``use_cache`` pointing
    at pass 1's output dir and ``rerun_review`` set, so the cached
    predictions are reused and only the judging runs (the judge config is
    part of EvalScope's cache identity, hence rerun_review). Concurrency =
    judge model server slots. Pass 2 writes its report into pass 1's run dir,
    so the unified report picks up the judged scores.

    Returns (pass1_result, pass2_result); pass 2 carries the real scores.
    """
    output_dir = Path(output_dir)
    before = _run_dir_stamps(output_dir)
    print(f"  pass 1/2: generate answers with '{model_id}' "
          f"(mock judge, concurrency {target_concurrency})")
    ret1 = run_evalscope_task(
        "mt_bench", model_id, judge_model_id, base_url, api_key,
        target_concurrency, output_dir, limit, use_cache,
        True,  # ignore_errors: mock verdicts never parse; keep generating
        max_tokens, bfcl_max_tokens, no_fc_model, bfcl_subsets, supported,
        bfcl_max_steps=bfcl_max_steps,
        judge=MOCK_JUDGE_CONFIG,
    )
    # Locate pass 1's run dir: with use_cache set, EvalScope pins work_dir to
    # it (no new timestamp); otherwise it appends a fresh <stamp> to work_dir.
    new = _run_dir_stamps(output_dir) - before
    if new:
        pass1_dir = output_dir / max(new)
    elif use_cache:
        pass1_dir = Path(use_cache)
    else:
        remaining = _run_dir_stamps(output_dir)
        pass1_dir = output_dir / max(remaining) if remaining else output_dir
    print(f"  pass 2/2: judge with '{judge_model_id}' "
          f"(concurrency {judge_concurrency}, reusing predictions from "
          f"{pass1_dir.name})")
    ret2 = run_evalscope_task(
        "mt_bench", model_id, judge_model_id, base_url, api_key,
        judge_concurrency, output_dir, limit, str(pass1_dir),
        ignore_errors, max_tokens, bfcl_max_tokens, no_fc_model,
        bfcl_subsets, supported, bfcl_max_steps=bfcl_max_steps,
        rerun_review=True,
    )
    return ret1, ret2


# ---------------------------------------------------------------------------
# Suite runner — the programmatic entry point used by the CLI
# ---------------------------------------------------------------------------

def run_suite(
    *,
    model_id: str,
    judge_model_id: str,
    base_url: str,
    api_key: str = "EMPTY",
    concurrency: int = 4,
    judge_concurrency: int | None = None,
    datasets: list[str] | None = None,
    limit: int | None = None,
    output_dir: str | Path | None = None,
    alias: str | None = None,
    use_cache: str | None = None,
    fail_on_error: bool = False,
    max_tokens: int = 4096,
    bfcl_max_tokens: int = 1024,
    bfcl_max_steps: int = 10,
    no_fc_model: bool = False,
    bfcl_subsets: list[str] | None = None,
    http_logs: bool = False,
) -> dict:
    """Run the generation benchmark suite against a running router server.

    Only EvalScope (generation) tasks can be run here — the lm-eval
    loglikelihood tasks run locally on the GGUF (driven by the CLI). All model references use the real router model ids (not
    "target"/"judge"). ``alias`` is the human-readable model name used for
    the results subdirectory (default: ./results/<alias>) and in the
    unified report; it defaults to ``model_id``. ``concurrency`` is the
    EvalScope concurrency for regular tasks (target model slots);
    ``judge_concurrency`` is used for the mt_bench judging pass (judge
    model slots; defaults to ``concurrency``). mt_bench runs in two passes
    (predictions, then judging from cache — see run_mt_bench_two_pass).
    Returns a dict with per-dataset status and scores.
    """
    if not http_logs:
        quiet_http_loggers()
    ignore_errors = not fail_on_error
    if judge_concurrency is None:
        judge_concurrency = concurrency
    if alias is None:
        alias = model_id
    if datasets is None:
        datasets = list(EVALSCOPE_TASKS)
    datasets = [d for d in datasets if d in EVALSCOPE_TASKS]
    if output_dir is None:
        output_dir = DEFAULT_OUTPUT_DIR / alias
    output_dir = Path(output_dir)
    if bfcl_subsets is None:
        bfcl_subsets = list(DEFAULT_BFCL_SUBSETS)

    needed = [model_id] + ([judge_model_id] if "mt_bench" in datasets else [])
    check_server(base_url, api_key, needed)

    from evalscope import run_task  # noqa: F401
    if not http_logs:
        quiet_http_loggers()
    supported = taskconfig_supported_fields()

    print(f"Running {len(datasets)} benchmark(s) on model '{model_id}' "
          f"with concurrency {concurrency}")
    print(f"EvalScope tasks (generation): {', '.join(datasets)}")
    print(f"Output dir: {output_dir}\n")

    results = {}
    es_scores = {}
    for ds in datasets:
        print(f"=== {ds} ===")
        t0 = time.time()
        try:
            if ds == "mt_bench":
                _, ret = run_mt_bench_two_pass(
                    model_id, judge_model_id, base_url, api_key,
                    concurrency, judge_concurrency, output_dir, limit,
                    use_cache, ignore_errors, max_tokens, bfcl_max_tokens,
                    no_fc_model, bfcl_subsets, supported,
                    bfcl_max_steps=bfcl_max_steps,
                )
            else:
                ret = run_evalscope_task(
                    ds, model_id, judge_model_id, base_url, api_key,
                    concurrency, output_dir, limit, use_cache,
                    ignore_errors, max_tokens, bfcl_max_tokens,
                    no_fc_model, bfcl_subsets, supported,
                    bfcl_max_steps=bfcl_max_steps,
                )
            results[ds] = f"ok ({time.time() - t0:.0f}s)"
            es_scores.update(extract_scores(ret))
        except Exception as e:  # noqa: BLE001
            results[ds] = f"FAILED ({time.time() - t0:.0f}s): {e}"
            print(f"[!] {ds} failed: {e}", file=sys.stderr)

    print("\n================ summary ================")
    for ds, status in results.items():
        print(f"  {ds:<18} {status}")
    if es_scores:
        print("\n================ EvalScope scores (generation protocol) ================")
        print(f"  {'dataset':<18} {'metric':<28} score")
        for ds in datasets:
            for name, score, num in es_scores.get(ds, {}).get("metrics", []):
                print(f"  {ds:<18} {name:<28} {score:.4f}")
        known = set(datasets)
        for bench, data in es_scores.items():
            if bench not in known:
                for name, score, num in data.get("metrics", []):
                    print(f"  {bench:<18} {name:<28} {score:.4f}")
        adjusted = []
        for bench, data in es_scores.items():
            exec_tuple = data.get("exec")
            if not exec_tuple or exec_tuple[2] == 0:
                continue
            requested, succeeded, errored = exec_tuple
            for name, score, num in data.get("metrics", []):
                if num and requested and num != requested:
                    adjusted.append((bench, name, score * num / requested,
                                     succeeded, errored, requested))
        if adjusted:
            print("\n  (errored samples are excluded from the scores above")
            print("   by default; conservative 'errored=failed'")
            print("   scores, i.e. correct / requested:)")
            for bench, name, adj, succeeded, errored, requested in adjusted:
                print(f"  {bench:<18} {name:<28} {adj:.4f}"
                      f"  ({errored} errored of {requested}, {succeeded} ok)")
    print(f"\nReports: EvalScope writes one timestamped folder per dataset "
          f"under '{output_dir}/'")

    report_path = None
    try:
        from .report import write_report
        report_path = str(write_report(output_dir, model_id=model_id,
                                       alias=alias))
        print(f"Unified report: {report_path}")
    except Exception as e:  # noqa: BLE001
        print(f"[!] unified report generation failed: {e}", file=sys.stderr)

    return {
        "results": results,
        "es_scores": es_scores,
        "output_dir": str(output_dir),
        "alias": alias,
        "report": report_path,
    }


# ---------------------------------------------------------------------------
# Standalone entry point (backward-compatible `run-evals` CLI)
# ---------------------------------------------------------------------------

def parse_args(argv=None):
    p = argparse.ArgumentParser(
        description="Run the generation benchmark suite (EvalScope tasks) "
                    "against a llama.cpp router server. The lm-eval "
                    "loglikelihood tasks run locally on the GGUF via "
                    "'llm-eval-harness run/eval' instead.",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    p.add_argument("--host", default="127.0.0.1")
    p.add_argument("--port", type=int, default=8080)
    p.add_argument("--base-url", default=None)
    p.add_argument("--model-id", required=True,
                   help="Router model id of the model under test")
    p.add_argument("--judge-model-id", required=True,
                   help="Router model id of the MT-Bench judge")
    p.add_argument("--api-key", default="EMPTY")
    p.add_argument("--target-slots", type=int, default=4,
                   help="Slots the server runs the target model with; "
                        "used as the eval concurrency (default 4)")
    p.add_argument("--judge-slots", type=int, default=2,
                   help="Slots the server runs the judge model with; used "
                        "as the eval concurrency for the mt_bench judging "
                        "pass (default 2)")
    p.add_argument("--datasets", nargs="+", choices=EVALSCOPE_TASKS,
                   default=list(EVALSCOPE_TASKS))
    p.add_argument("--limit", type=int, default=None)
    p.add_argument("--output-dir", default=None,
                   help="Default: ./results/<alias derived from --model-id>")
    p.add_argument("--use-cache", default=None)
    p.add_argument("--fail-on-error", action="store_true")
    p.add_argument("--max-tokens", type=int, default=4096)
    p.add_argument("--bfcl-max-tokens", type=int, default=1024)
    p.add_argument("--bfcl-max-steps", type=int, default=10,
                   help="Max inference steps per turn for BFCL v3 "
                        "multi-turn subsets (default 10; bfcl_eval's "
                        "upstream default is 20)")
    p.add_argument("--no-fc-model", action="store_true")
    p.add_argument("--bfcl-subsets", nargs="+", default=DEFAULT_BFCL_SUBSETS)
    p.add_argument("--http-logs", action="store_true")
    return p.parse_args(argv)


def main(argv=None):
    from .models import alias_from_model_id
    args = parse_args(argv)
    base_url = args.base_url or f"http://{args.host}:{args.port}/v1"
    run_suite(
        model_id=args.model_id,
        judge_model_id=args.judge_model_id,
        base_url=base_url,
        api_key=args.api_key,
        concurrency=args.target_slots,
        judge_concurrency=args.judge_slots,
        datasets=args.datasets,
        limit=args.limit,
        output_dir=args.output_dir,
        alias=alias_from_model_id(args.model_id),
        use_cache=args.use_cache,
        fail_on_error=args.fail_on_error,
        max_tokens=args.max_tokens,
        bfcl_max_tokens=args.bfcl_max_tokens,
        bfcl_max_steps=args.bfcl_max_steps,
        no_fc_model=args.no_fc_model,
        bfcl_subsets=args.bfcl_subsets,
        http_logs=args.http_logs,
    )


if __name__ == "__main__":
    main()
