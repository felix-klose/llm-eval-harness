#!/usr/bin/env python
"""Unified JSON report across all benchmarks of one model.

Scans a per-model results directory (``results/<model-id>/``) and merges
every benchmark result into a single JSON report:

  * lm-eval-harness results (``lm-eval/<task>_<stamp>.json``): groups are
    scaffolded into their subtasks (``mmlu_redux -> mmlu_redux_stem ->
    mmlu_redux_abstract_algebra -> ...``) using the result file's
    ``group_subtasks`` mapping. Every node — group or leaf task — carries
    the eval results of that node (all numeric metrics, e.g. ``acc,none``
    *and* ``acc_stderr,none``), so the full-group aggregate sits next to
    its subtasks.

  * EvalScope reports (``<stamp>/reports/<model>/<dataset>.json``): all
    metrics of the report are kept (e.g. ifeval's prompt/inst level strict
    and loose), and the category/subset hierarchy is scaffolded into
    subtasks the same way.

When several runs of the same benchmark exist, the latest one (by
timestamp) wins.

Report shape::

    {
      "model_id": ...,   # router model id
      "alias": ...,      # human-readable model name, when known
      "generated_at": ...,
      "benchmarks": {
        "<benchmark>": {
          "engine": "lm-eval" | "evalscope",
          "source": "<relative path of the result file>",
          "metrics": {"<metric>": <value>, ...},        # full-group results
          "sample_len": <int>,                            # lm-eval only
          "subtasks": {"<subtask>": { ... recursive ... }}
        }
      }
    }
"""

from __future__ import annotations

import json
import re
import time
from pathlib import Path

# lm-eval result files: <task>_<YYYYMMDD_HHMMSS>.json
_LM_STAMP_RE = re.compile(r"^(?P<task>.+)_(?P<stamp>\d{8}_\d{6})\.json$")
# EvalScope run directories: <YYYYMMDD_HHMMSS>/
_ES_STAMP_RE = re.compile(r"^\d{8}_\d{6}$")

# Keys in an lm-eval result entry that are metadata, not metrics.
_LM_META_KEYS = {"name", "alias", "sample_len", "sample_count"}

REPORT_FILENAME = "report.json"


# ---------------------------------------------------------------------------
# lm-eval-harness results
# ---------------------------------------------------------------------------

def _lm_metrics(entry: dict) -> dict:
    """All numeric metrics of one lm-eval result entry (acc, stderrs, ...)."""
    return {
        key: value
        for key, value in entry.items()
        if key not in _LM_META_KEYS
        and isinstance(value, (int, float))
        and not isinstance(value, bool)
    }


def _lm_node(name: str, results: dict, groups: dict,
             group_subtasks: dict) -> dict:
    """One node of the group/subtask tree, with its own eval results."""
    entry = results.get(name) or groups.get(name) or {}
    node = {"name": name}
    if entry.get("alias"):
        node["alias"] = entry["alias"]
    if entry.get("sample_len") is not None:
        node["sample_len"] = entry["sample_len"]
    metrics = _lm_metrics(entry)
    if metrics:
        node["metrics"] = metrics
    children = group_subtasks.get(name, [])
    if children:
        node["subtasks"] = {
            child: _lm_node(child, results, groups, group_subtasks)
            for child in children
        }
    return node


def _lm_benchmark(task: str, path: Path, data: dict) -> dict:
    """Benchmark node for one lm-eval result file.

    The requested task (e.g. ``mmlu_redux``) is the root; groups hang off it via
    ``group_subtasks``. Tasks without groups are single-node benchmarks.
    """
    results = data.get("results", {})
    groups = data.get("groups", {})
    group_subtasks = data.get("group_subtasks", {})

    # Roots: nodes that are nobody's subtask. Normally exactly the
    # requested task (e.g. 'mmlu_redux'); fall back to every results key.
    subtask_names = {s for subs in group_subtasks.values() for s in subs}
    all_nodes = set(results) | set(groups)
    roots = sorted(n for n in all_nodes if n not in subtask_names) or sorted(all_nodes)

    if roots == [task]:
        node = _lm_node(task, results, groups, group_subtasks)
    else:
        node = {"name": task}
        entry = results.get(task) or {}
        metrics = _lm_metrics(entry)
        if metrics:
            node["metrics"] = metrics
        node["subtasks"] = {
            root: _lm_node(root, results, groups, group_subtasks)
            for root in roots
        }
    node["engine"] = "lm-eval"
    return node


# ---------------------------------------------------------------------------
# EvalScope results
# ---------------------------------------------------------------------------

def _es_metric_name(m: dict) -> str:
    identity = m.get("identity") or {}
    return str(identity.get("name") or m.get("legacy_name") or "unknown")


def _es_score(value) -> float | None:
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _es_benchmark(report: dict) -> dict:
    """Benchmark node for one EvalScope report JSON.

    All metrics of the report are kept at the top; the category -> subset
    hierarchy of the metrics is scaffolded into subtasks.
    """
    node: dict = {
        "name": report.get("dataset_name") or report.get("name", ""),
        "engine": "evalscope",
    }
    metrics = {}
    categories: dict[str, dict] = {}
    for m in report.get("metrics", []):
        mname = _es_metric_name(m)
        score = _es_score(m.get("score"))
        entry = {"score": score}
        if m.get("num") is not None:
            entry["num"] = m["num"]
        if m.get("macro_score") is not None:
            entry["macro_score"] = _es_score(m.get("macro_score"))
        identity = m.get("identity") or {}
        if identity.get("aggregation"):
            entry["aggregation"] = identity["aggregation"]
        metrics[mname] = entry
        for cat in m.get("categories", []):
            cat_name_raw = cat.get("name")
            if isinstance(cat_name_raw, list):
                cat_name = "/".join(str(c) for c in cat_name_raw)
            else:
                cat_name = str(cat_name_raw)
            cat_node = categories.setdefault(
                cat_name, {"name": cat_name, "metrics": {}, "subtasks": {}}
            )
            cat_node["metrics"][mname] = {
                "score": _es_score(cat.get("score")),
                "num": cat.get("num"),
            }
            for sub in cat.get("subsets", []):
                sub_name = str(sub.get("name"))
                cat_node["subtasks"][sub_name] = {
                    "name": sub_name,
                    "metrics": {
                        mname: {"score": _es_score(sub.get("score")),
                                "num": sub.get("num")}
                    },
                }
    if metrics:
        node["metrics"] = metrics
    if report.get("num") is not None:
        node["sample_len"] = report["num"]
    if categories:
        node["subtasks"] = categories
    return node


# ---------------------------------------------------------------------------
# Scanning a per-model results directory
# ---------------------------------------------------------------------------

def _latest_by_stamp(items):
    """items: iterable of (stamp, value); keep the newest stamp per key.

    `items` yields (key, stamp, value); returns {key: value}.
    """
    latest: dict = {}
    for key, stamp, value in items:
        if key not in latest or stamp > latest[key][0]:
            latest[key] = (stamp, value)
    return {key: value for key, (_, value) in latest.items()}


def build_unified_report(results_dir: str | Path,
                         model_id: str | None = None,
                         alias: str | None = None) -> dict:
    """Build the unified report dict for one per-model results dir."""
    results_dir = Path(results_dir)
    if model_id is None:
        model_id = results_dir.name

    benchmarks: dict = {}

    # lm-eval-harness results.
    lm_dir = results_dir / "lm-eval"
    if lm_dir.is_dir():
        found = []
        for path in sorted(lm_dir.glob("*.json")):
            m = _LM_STAMP_RE.match(path.name)
            if not m:
                continue
            try:
                data = json.loads(path.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                continue
            found.append((m.group("task"), m.group("stamp"),
                          (path, data)))
        for task, (path, data) in _latest_by_stamp(found).items():
            node = _lm_benchmark(task, path, data)
            node["source"] = str(path.relative_to(results_dir))
            benchmarks[task] = node

    # EvalScope reports: <stamp>/reports/<model>/<dataset>.json
    found = []
    for run_dir in sorted(results_dir.iterdir()):
        if not run_dir.is_dir() or not _ES_STAMP_RE.match(run_dir.name):
            continue
        reports_dir = run_dir / "reports"
        if not reports_dir.is_dir():
            continue
        for report_path in sorted(reports_dir.glob("*/*.json")):
            try:
                data = json.loads(report_path.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                continue
            dataset = data.get("dataset_name") or report_path.stem
            found.append((str(dataset), run_dir.name, (report_path, data)))
    for dataset, (report_path, data) in _latest_by_stamp(found).items():
        node = _es_benchmark(data)
        if not node["name"]:
            node["name"] = dataset
        node["source"] = str(report_path.relative_to(results_dir))
        benchmarks[dataset] = node

    report = {
        "model_id": model_id,
        "generated_at": time.strftime("%Y-%m-%dT%H:%M:%S"),
        "benchmarks": benchmarks,
    }
    if alias:
        report["alias"] = alias
    return report


def write_report(results_dir: str | Path,
                 output_path: str | Path | None = None,
                 model_id: str | None = None,
                 alias: str | None = None) -> Path:
    """Build the unified report and write it as JSON.

    Default output: ``<results_dir>/report.json``. Returns the path.
    """
    results_dir = Path(results_dir)
    report = build_unified_report(results_dir, model_id=model_id, alias=alias)
    if output_path is None:
        output_path = results_dir / REPORT_FILENAME
    output_path = Path(output_path)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)
    return output_path
