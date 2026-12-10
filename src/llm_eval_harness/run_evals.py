#!/usr/bin/env python
"""run_evals: run the benchmark suite against a llama.cpp router server
(see start-server.sh).

Two engines are used, chosen per task:

  * lm-eval-harness (loglikelihood / multiple-choice scoring, via
    simple_evaluate() with the custom `llama-server` model):
        mmlu (replaces mmlu_redux, which lm-eval does not support for
        loglikelihood), arc_challenge, hellaswag, winogrande,
        truthfulqa_mc2 (replaces truthful_qa), gsm8k (5-shot)
    Full results are also written to a JSON file under the output dir.

  * EvalScope (generation-based protocols):
        ifeval, mt_bench (judged by the judge model on the same server),
        bfcl_v3 (function calling; needs the evalscope[bfcl] extra)

Few-shot: everything is zero-shot except gsm8k (5-shot).

Important: the lm-eval tasks report loglikelihood metrics (acc_norm, mc2,
...) that ARE comparable to published leaderboard values. The EvalScope tasks
report EvalScope-protocol scores (judge scores, generation accuracy), which
are NOT comparable to lm-eval leaderboard numbers.

Examples:
    run-evals --limit 10                          # smoke test
    run-evals --datasets mmlu gsm8k               # lm-eval tasks only
    run-evals --datasets ifeval bfcl_v3           # EvalScope tasks only
    run-evals --concurrency 4 --port 8080
"""

import argparse
import dataclasses
import json
import logging
import sys
import time
import urllib.request
from pathlib import Path

# Repo root (this file lives in <root>/src/llm_eval_harness/), so everything
# the harness writes stays inside the project directory, not ~/llm-eval.
PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_OUTPUT_DIR = PROJECT_ROOT / "outputs"

# Tasks run through lm-eval-harness (loglikelihood scoring).
LM_EVAL_TASKS = [
    "mmlu", "arc_challenge", "hellaswag", "winogrande", "truthfulqa_mc2",
    "gsm8k",
]

# Tasks run through EvalScope (generation-based protocols).
EVALSCOPE_TASKS = ["ifeval", "mt_bench", "bfcl_v3"]

ALL_DATASETS = LM_EVAL_TASKS + EVALSCOPE_TASKS

# Default suite: all tasks from both engines.
DEFAULT_DATASETS = list(ALL_DATASETS)

# Few-shot counts for the lm-eval tasks. Everything is zero-shot except
# gsm8k (5-shot).
DEFAULT_FEWSHOT = {task: 0 for task in LM_EVAL_TASKS}
DEFAULT_FEWSHOT["gsm8k"] = 5

# BFCL v3 subsets: all 17, including multi_turn_long_context (its prompts are
# deliberately huge; it needs a large --target-ctx-per-slot on the server,
# see start-server.sh).
BFCL_ALL_SUBSETS = [
    "simple", "multiple", "parallel", "parallel_multiple", "java", "javascript",
    "live_simple", "live_multiple", "live_parallel", "live_parallel_multiple",
    "irrelevance", "live_relevance", "live_irrelevance", "multi_turn_base",
    "multi_turn_miss_func", "multi_turn_miss_param", "multi_turn_long_context",
]
DEFAULT_BFCL_SUBSETS = list(BFCL_ALL_SUBSETS)


def parse_args():
    p = argparse.ArgumentParser(
        description="Run the benchmark suite (lm-eval loglikelihood + EvalScope "
                    "generation tasks) against a llama.cpp router server.",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter,
    )
    p.add_argument("--host", default="127.0.0.1", help="llama-server host")
    p.add_argument("--port", type=int, default=8080, help="llama-server port")
    p.add_argument("--base-url", default=None,
                   help="Full override, e.g. http://127.0.0.1:8080/v1 "
                        "(wins over --host/--port)")
    p.add_argument("--model-id", default="target",
                   help="Router model id of the model under test")
    p.add_argument("--judge-model-id", default="judge",
                   help="Router model id of the MT-Bench judge (EvalScope only)")
    p.add_argument("--api-key", default="EMPTY")
    p.add_argument("--concurrency", "--eval-batch-size", dest="concurrency",
                   type=int, default=4,
                   help="Concurrent requests (keep <= target slots on the server)")
    p.add_argument("--datasets", nargs="+", choices=ALL_DATASETS,
                   default=DEFAULT_DATASETS, help="Benchmarks to run")
    p.add_argument("--limit", type=int, default=None,
                   help="Samples per dataset, for smoke tests")
    p.add_argument("--output-dir", default=str(DEFAULT_OUTPUT_DIR),
                   help="Where reports and lm-eval result JSONs are written")
    p.add_argument("--use-cache", default=None,
                   help="EvalScope only: output dir of a previous run, to resume from")
    p.add_argument("--ignore-errors", action="store_true",
                   help="EvalScope only: skip samples that error out instead of "
                        "failing the run")
    p.add_argument("--max-tokens", type=int, default=4096,
                   help="EvalScope only: generation cap for standard benchmarks")
    p.add_argument("--bfcl-max-tokens", type=int, default=8192,
                   help="EvalScope only: generation cap for BFCL v3")
    p.add_argument("--no-fc-model", action="store_true",
                   help="EvalScope only: target has no native tool calling; BFCL "
                        "uses the prompt-based bypass (is_fc_model=False)")
    p.add_argument("--bfcl-subsets", nargs="+",
                   default=DEFAULT_BFCL_SUBSETS,
                   help="EvalScope only: BFCL v3 subsets to run. Default: all 17 "
                        "(multi_turn_long_context needs a large "
                        "--target-ctx-per-slot).")
    p.add_argument("--fewshot", default="{}",
                   help="JSON dict of lm-eval task -> num_fewshot overrides, "
                        'e.g. \'{"arc_challenge": 5}\'')
    p.add_argument("--http-logs", action="store_true",
                   help="Keep the per-request httpx/httpx2 INFO logs "
                        "(suppressed by default)")
    return p.parse_args()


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
        print("Start the server first, e.g.:\n  ./start-server.sh --target-model ...",
              file=sys.stderr)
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
# lm-eval-harness engine (loglikelihood tasks)
# ---------------------------------------------------------------------------

def run_lm_eval_task(task, args, fewshot, root_url):
    """Run one lm-eval task via simple_evaluate() with the custom
    `llama-server` model, write the full results to a JSON file, and return
    (results_dict, json_path)."""
    from lm_eval import evaluator

    from . import llama_server_lm  # noqa: F401  (registers "llama-server")

    model_args = {
        "base_url": root_url,
        "model": args.model_id,
        "num_threads": args.concurrency,
    }
    results = evaluator.simple_evaluate(
        model="llama-server",
        model_args=model_args,
        tasks=[task],
        num_fewshot=fewshot,
        limit=args.limit,
        log_samples=False,
    )
    if results is None:
        raise RuntimeError("simple_evaluate returned no results")

    out_dir = Path(args.output_dir) / "lm-eval"
    out_dir.mkdir(parents=True, exist_ok=True)
    stamp = time.strftime("%Y%m%d_%H%M%S")
    json_path = out_dir / f"{task}_{stamp}.json"
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2, default=str)
    return results, json_path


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


def build_generation_config(ds, args):
    if ds == "mt_bench":
        # The adapter enforces the official 1024-token generation cap itself;
        # only pin the temperature for reproducibility.
        return {"temperature": 0}
    if ds == "bfcl_v3":
        return {"temperature": 0, "max_tokens": args.bfcl_max_tokens,
                "parallel_tool_calls": True}
    return {"temperature": 0, "max_tokens": args.max_tokens}


def quiet_http_loggers():
    """Silence the per-request INFO logs of the HTTP clients used under the
    hood (httpx, and the httpx2 fork EvalScope uses). One INFO line is
    emitted per request, which floods the console during a full suite run.
    WARNING and above still come through."""
    for name in ("httpx", "httpx2"):
        logging.getLogger(name).setLevel(logging.WARNING)


def extract_scores(run_task_result):
    """Pull metrics and execution counts out of what EvalScope's run_task
    returns: a dict {benchmark_name: Report}. Report is a pydantic model with
    a .metrics list; each Metric has .name and .score (a fraction in [0, 1],
    rounded to 4 digits) and .num (its denominator). With --ignore-errors,
    errored samples are EXCLUDED from that denominator, so we also read
    Report.execution_summary (requested/succeeded/errored) to be able to
    show a conservative "errored counts as failed" score.
    Returns {bench: {"metrics": [(name, score, num)], "exec": (requested,
    succeeded, errored) or None}}. Written defensively so report-shape
    changes across EvalScope versions degrade to missing extras, not crashes."""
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


def run_evalscope_task(ds, args, base_url, supported):
    """Run one EvalScope task; returns the raw run_task result."""
    from evalscope import run_task
    from evalscope.config import TaskConfig

    is_fc_model = not args.no_fc_model
    desired = {
        "model": args.model_id,
        "api_url": base_url,
        "api_key": args.api_key,
        "eval_type": "openai_api",
        "datasets": [ds],
        "dataset_args": {ds: build_dataset_args(ds, is_fc_model, args.bfcl_subsets)},
        "generation_config": build_generation_config(ds, args),
        "eval_batch_size": args.concurrency,
        "work_dir": args.output_dir,
        "ignore_errors": args.ignore_errors,
    }
    if args.limit is not None:
        desired["limit"] = args.limit
    if args.use_cache:
        desired["use_cache"] = args.use_cache
    if ds == "mt_bench":
        desired["judge"] = {
            "strategy": "llm",
            "models": [{
                "model_id": args.judge_model_id,
                "api_url": base_url,
                "api_key": args.api_key,
            }],
        }
    if supported is not None:
        dropped = [k for k in desired if k not in supported]
        if dropped:
            print(f"  (TaskConfig ignores unsupported keys: {', '.join(dropped)})")
        desired = {k: v for k, v in desired.items() if k in supported}
    return run_task(task_cfg=TaskConfig(**desired))


# ---------------------------------------------------------------------------

def main():
    args = parse_args()
    if not args.http_logs:
        quiet_http_loggers()
    base_url = args.base_url or f"http://{args.host}:{args.port}/v1"
    root_url = base_url.rstrip("/").removesuffix("/v1")

    fewshot = dict(DEFAULT_FEWSHOT)
    fewshot.update(json.loads(args.fewshot))

    lm_tasks = [d for d in args.datasets if d in LM_EVAL_TASKS]
    es_tasks = [d for d in args.datasets if d in EVALSCOPE_TASKS]

    needed = [args.model_id] + ([args.judge_model_id] if "mt_bench" in es_tasks else [])
    check_server(base_url, args.api_key, needed)

    if es_tasks:
        from evalscope import run_task  # noqa: F401
        if not args.http_logs:
            # Re-apply in case importing evalscope reconfigured logging.
            quiet_http_loggers()
    supported = taskconfig_supported_fields() if es_tasks else None

    print(f"Running {len(args.datasets)} benchmark(s) on model '{args.model_id}' "
          f"with concurrency {args.concurrency}")
    if lm_tasks:
        print(f"lm-eval tasks (loglikelihood): {', '.join(lm_tasks)}")
        print(f"Few-shot: {fewshot}")
    if es_tasks:
        print(f"EvalScope tasks (generation): {', '.join(es_tasks)}")
    print(f"Output dir: {args.output_dir}\n")

    results = {}
    lm_scores = {}
    lm_json_paths = {}
    es_scores = {}
    for ds in args.datasets:
        print(f"=== {ds} ===")
        t0 = time.time()
        try:
            if ds in LM_EVAL_TASKS:
                res, json_path = run_lm_eval_task(ds, args, fewshot[ds], root_url)
                results[ds] = f"ok ({time.time() - t0:.0f}s)"
                lm_scores[ds] = lm_eval_scores(res, ds)
                lm_json_paths[ds] = str(json_path)
                print(f"  results JSON: {json_path}")
            else:
                ret = run_evalscope_task(ds, args, base_url, supported)
                results[ds] = f"ok ({time.time() - t0:.0f}s)"
                es_scores.update(extract_scores(ret))
        except Exception as e:  # noqa: BLE001
            results[ds] = f"FAILED ({time.time() - t0:.0f}s): {e}"
            print(f"[!] {ds} failed: {e}", file=sys.stderr)

    print("\n================ summary ================")
    for ds, status in results.items():
        print(f"  {ds:<18} {status}")
    if lm_scores:
        print("\n================ lm-eval scores (loglikelihood) ================")
        print(f"  {'task':<18} {'metric':<28} score")
        for ds in lm_tasks:
            for name, score in lm_scores.get(ds, []):
                print(f"  {ds:<18} {name:<28} {score:.4f}")
        print("\n  Full results (config, metrics, metadata) written to:")
        for ds, path in lm_json_paths.items():
            print(f"    {ds:<18} {path}")
    if es_scores:
        print("\n================ EvalScope scores (generation protocol) ================")
        print(f"  {'dataset':<18} {'metric':<28} score")
        for ds in es_tasks:
            for name, score, num in es_scores.get(ds, {}).get("metrics", []):
                print(f"  {ds:<18} {name:<28} {score:.4f}")
        # Report keys that differ from the dataset name (e.g. judge reports)
        # are still shown, just not re-ordered.
        known = set(es_tasks)
        for bench, data in es_scores.items():
            if bench not in known:
                for name, score, num in data.get("metrics", []):
                    print(f"  {bench:<18} {name:<28} {score:.4f}")
        # With --ignore-errors, errored samples are excluded from the
        # reported score. Show the conservative "errored counts as failed"
        # score (correct / requested) for any benchmark with errors.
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
            print("\n  (with --ignore-errors, errored samples are excluded")
            print("   from the scores above; conservative 'errored=failed'")
            print("   scores, i.e. correct / requested:)")
            for bench, name, adj, succeeded, errored, requested in adjusted:
                print(f"  {bench:<18} {name:<28} {adj:.4f}"
                      f"  ({errored} errored of {requested}, {succeeded} ok)")
    print(f"\nReports: lm-eval JSONs under '{args.output_dir}/lm-eval/'; EvalScope "
          f"writes one timestamped folder per dataset under '{args.output_dir}/'")
    print("  each contains configs/, logs/eval_log.log, predictions/,")
    print("  reports/<model_id>/<dataset>.json, reviews/ and an HTML report")


if __name__ == "__main__":
    main()
