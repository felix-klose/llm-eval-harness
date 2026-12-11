#!/usr/bin/env python
"""run_evals: run the benchmark suite against a llama.cpp router server.

Two engines are used, chosen per task:

  * lm-eval-harness (loglikelihood / multiple-choice scoring):
        mmlu (replaces mmlu_redux, which lm-eval does not support for
        loglikelihood), arc_challenge, hellaswag, winogrande,
        truthfulqa_mc2 (replaces truthful_qa), gsm8k (5-shot)
    Two backends (--llm-eval-backend): "gguf" loads the target GGUF directly
    as a transformers model and scores in batched GPU forward passes (see
    gguf_lm.py; used before the server is started); "api" scores through the
    llama.cpp server via simple_evaluate() with the custom `llama-server`
    model (this module's run_lm_eval_task). Both write the full results to
    a JSON file under the output dir.

  * EvalScope (generation-based protocols):
        ifeval, mt_bench (judged by the judge model on the same server),
        bfcl_v3 (function calling; needs the evalscope[bfcl] extra)

Few-shot: everything is zero-shot except gsm8k (5-shot).

Important: the lm-eval tasks report loglikelihood metrics (acc_norm, mc2,
...) that ARE comparable to published leaderboard values. The EvalScope tasks
report EvalScope-protocol scores (judge scores, generation accuracy), which
are NOT comparable to lm-eval leaderboard numbers.

This module is normally driven by the unified ``llm-eval-harness`` CLI
(cli.py); ``run_suite()`` is the programmatic entry point.
"""

import argparse
import dataclasses
import json
import logging
import sys
import time
import urllib.request
from pathlib import Path

from .config import PROJECT_ROOT

DEFAULT_OUTPUT_DIR = PROJECT_ROOT / "results"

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

# Backends for the lm-eval loglikelihood tasks:
#   "gguf" — load the target GGUF directly as a transformers model (see
#            gguf_lm.py); fast batched scoring, no server needed.
#   "api"  — score through the llama.cpp server (llama_server_lm.py); the
#            previous behaviour, kept for performance comparisons.
LLM_EVAL_BACKENDS = ["gguf", "api"]


def split_datasets(datasets):
    """Split a dataset list into (lm-eval tasks, EvalScope tasks)."""
    lm_tasks = [d for d in datasets if d in LM_EVAL_TASKS]
    es_tasks = [d for d in datasets if d in EVALSCOPE_TASKS]
    return lm_tasks, es_tasks

# Few-shot counts for the lm-eval tasks. Everything is zero-shot except
# gsm8k (5-shot).
DEFAULT_FEWSHOT = {task: 0 for task in LM_EVAL_TASKS}
DEFAULT_FEWSHOT["gsm8k"] = 5

# Default sample cap for hellaswag (the full validation set is ~10k
# samples). Used only when no --limit is given; an explicit --limit
# still takes precedence.
HELLASWAG_LIMIT = 1000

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
              "  llm-eval-harness serve --model <spec>", file=sys.stderr)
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

def run_lm_eval_task(task, model_id, concurrency, fewshot, limit, root_url,
                     output_dir):
    """Run one lm-eval task via simple_evaluate() with the custom
    `llama-server` model, write the full results to a JSON file, and return
    (results_dict, json_path)."""
    from lm_eval import evaluator

    from . import llama_server_lm  # noqa: F401  (registers "llama-server")

    model_args = {
        "base_url": root_url,
        "model": model_id,
        "num_threads": concurrency,
    }
    results = evaluator.simple_evaluate(
        model="llama-server",
        model_args=model_args,
        tasks=[task],
        num_fewshot=fewshot,
        limit=limit,
        log_samples=False,
    )
    if results is None:
        raise RuntimeError("simple_evaluate returned no results")

    out_dir = Path(output_dir) / "lm-eval"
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
                       no_fc_model, bfcl_subsets, supported):
    """Run one EvalScope task; returns the raw run_task result."""
    from evalscope import run_task
    from evalscope.config import TaskConfig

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
    if ds == "mt_bench":
        desired["judge"] = {
            "strategy": "llm",
            "models": [{
                "model_id": judge_model_id,
                "api_url": base_url,
                "api_key": api_key,
            }],
        }
    if supported is not None:
        dropped = [k for k in desired if k not in supported]
        if dropped:
            print(f"  (TaskConfig ignores unsupported keys: {', '.join(dropped)})")
        desired = {k: v for k, v in desired.items() if k in supported}
    return run_task(task_cfg=TaskConfig(**desired))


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
    datasets: list[str] | None = None,
    limit: int | None = None,
    output_dir: str | Path | None = None,
    alias: str | None = None,
    use_cache: str | None = None,
    fail_on_error: bool = False,
    max_tokens: int = 4096,
    bfcl_max_tokens: int = 8192,
    no_fc_model: bool = False,
    bfcl_subsets: list[str] | None = None,
    fewshot: dict | None = None,
    http_logs: bool = False,
) -> dict:
    """Run the benchmark suite against a running router server.

    All model references use the real router model ids (not "target"/"judge").
    ``alias`` is the human-readable model name used for the results
    subdirectory (default: ./results/<alias>) and in the unified report;
    it defaults to ``model_id``. Returns a dict with per-dataset status
    and scores.
    """
    if not http_logs:
        quiet_http_loggers()
    ignore_errors = not fail_on_error
    root_url = base_url.rstrip("/").removesuffix("/v1")
    if alias is None:
        alias = model_id
    if datasets is None:
        datasets = list(DEFAULT_DATASETS)
    if output_dir is None:
        output_dir = DEFAULT_OUTPUT_DIR / alias
    output_dir = Path(output_dir)
    if bfcl_subsets is None:
        bfcl_subsets = list(DEFAULT_BFCL_SUBSETS)
    fewshot_map = dict(DEFAULT_FEWSHOT)
    if fewshot:
        fewshot_map.update(fewshot)

    lm_tasks = [d for d in datasets if d in LM_EVAL_TASKS]
    es_tasks = [d for d in datasets if d in EVALSCOPE_TASKS]

    needed = [model_id] + ([judge_model_id] if "mt_bench" in es_tasks else [])
    check_server(base_url, api_key, needed)

    if es_tasks:
        from evalscope import run_task  # noqa: F401
        if not http_logs:
            quiet_http_loggers()
    supported = taskconfig_supported_fields() if es_tasks else None

    print(f"Running {len(datasets)} benchmark(s) on model '{model_id}' "
          f"with concurrency {concurrency}")
    if lm_tasks:
        print(f"lm-eval tasks (loglikelihood): {', '.join(lm_tasks)}")
        print(f"Few-shot: {fewshot_map}")
    if es_tasks:
        print(f"EvalScope tasks (generation): {', '.join(es_tasks)}")
    print(f"Output dir: {output_dir}\n")

    results = {}
    lm_scores = {}
    lm_json_paths = {}
    es_scores = {}
    for ds in datasets:
        print(f"=== {ds} ===")
        t0 = time.time()
        try:
            if ds in LM_EVAL_TASKS:
                if limit is not None:
                    task_limit = limit
                elif ds == "hellaswag":
                    task_limit = HELLASWAG_LIMIT
                else:
                    task_limit = None
                res, json_path = run_lm_eval_task(
                    ds, model_id, concurrency, fewshot_map[ds], task_limit,
                    root_url, output_dir,
                )
                results[ds] = f"ok ({time.time() - t0:.0f}s)"
                lm_scores[ds] = lm_eval_scores(res, ds)
                lm_json_paths[ds] = str(json_path)
                print(f"  results JSON: {json_path}")
            else:
                ret = run_evalscope_task(
                    ds, model_id, judge_model_id, base_url, api_key,
                    concurrency, output_dir, limit, use_cache,
                    ignore_errors, max_tokens, bfcl_max_tokens,
                    no_fc_model, bfcl_subsets, supported,
                )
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
        known = set(es_tasks)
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
    print(f"\nReports: lm-eval JSONs under '{output_dir}/lm-eval/'; EvalScope "
          f"writes one timestamped folder per dataset under '{output_dir}/'")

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
        "lm_scores": lm_scores,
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
        description="Run the benchmark suite against a llama.cpp router server.",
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
    p.add_argument("--concurrency", "--eval-batch-size", dest="concurrency",
                   type=int, default=4)
    p.add_argument("--datasets", nargs="+", choices=ALL_DATASETS,
                   default=DEFAULT_DATASETS)
    p.add_argument("--limit", type=int, default=None)
    p.add_argument("--output-dir", default=None,
                   help="Default: ./results/<alias derived from --model-id>")
    p.add_argument("--use-cache", default=None)
    p.add_argument("--fail-on-error", action="store_true")
    p.add_argument("--max-tokens", type=int, default=4096)
    p.add_argument("--bfcl-max-tokens", type=int, default=8192)
    p.add_argument("--no-fc-model", action="store_true")
    p.add_argument("--bfcl-subsets", nargs="+", default=DEFAULT_BFCL_SUBSETS)
    p.add_argument("--fewshot", default="{}")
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
        concurrency=args.concurrency,
        datasets=args.datasets,
        limit=args.limit,
        output_dir=args.output_dir,
        alias=alias_from_model_id(args.model_id),
        use_cache=args.use_cache,
        fail_on_error=args.fail_on_error,
        max_tokens=args.max_tokens,
        bfcl_max_tokens=args.bfcl_max_tokens,
        no_fc_model=args.no_fc_model,
        bfcl_subsets=args.bfcl_subsets,
        fewshot=json.loads(args.fewshot),
        http_logs=args.http_logs,
    )


if __name__ == "__main__":
    main()
