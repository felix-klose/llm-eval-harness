#!/usr/bin/env python
"""Model-browser website generator.

Scans every ``<results-dir>/<model-id>/report.json`` (the unified reports
written by ``llm-eval-harness report``) and generates a static, dependency
free website (plain HTML + CSS + vanilla JS) into the output directory —
``./report`` by default.

The site has two levels:

* **Home** — one row per evaluated model, one column per task group:
  General Intelligence (average of all non-chat/ifeval/tool tasks, using
  ``acc_norm`` where available, else ``acc``), Chat (MT-Bench judge score,
  [1-10] scaled to a percentage), Instruction Following (IFEval average of
  prompt- and instruction-level strict accuracy) and Tool Calling
  (BFCL v3 accuracy). All values are percentages.

* **Model views** — clicking a model opens its per-model overview of group
  scores; clicking a group value scaffolds down through the harness
  hierarchy (e.g. ``mmlu_redux -> mmlu_redux_stem -> mmlu_redux_abstract_algebra``,
  ``bfcl_v3 -> AST_LIVE -> live_simple``) into the atomic tasks, showing
  only that model's results. Tables are sortable by name or value; the
  site supports light/dark mode.
"""

from __future__ import annotations

import json
import time
from pathlib import Path

from .browser_templates import APP_JS, INDEX_HTML, STYLE_CSS
from .report import REPORT_FILENAME

# Benchmarks that are not part of the General Intelligence average.
CHAT_TASK = "mt_bench"
IFEVAL_TASK = "ifeval"
TOOLS_TASK = "bfcl_v3"
NON_GENERAL_TASKS = {CHAT_TASK, IFEVAL_TASK, TOOLS_TASK}

# Metric priority for the general tasks: acc_norm where applicable, else
# acc (lm-eval's "acc,none" or EvalScope's "acc", e.g. gsm8k), else
# exact_match variants.
LM_PRIMARY_KEYS = [
    "acc_norm,none", "acc,none", "acc",
    "exact_match,strict-match", "exact_match,flexible-extract",
]
# MT-Bench metrics live on a [1-10] scale.
CHAT_PRIMARY_KEYS = ["judge_score", "second_turn_judge_score", "first_turn_judge_score"]
TOOLS_PRIMARY_KEYS = ["accuracy"]

GROUP_SPECS = [
    {
        "id": "general",
        "name": "General Intelligence",
        "blurb": "Average of all remaining tasks (acc_norm where available, else acc).",
        "color": "#4f46e5",
    },
    {
        "id": "chat",
        "name": "Chat",
        "blurb": "MT-Bench, LLM-judged score on [1-10] scaled to a percentage.",
        "color": "#0ea5e9",
    },
    {
        "id": "ifeval",
        "name": "Instruction Following",
        "blurb": "IFEval: average of prompt-level and instruction-level strict accuracy.",
        "color": "#10b981",
    },
    {
        "id": "tools",
        "name": "Tool Calling",
        "blurb": "BFCL v3 overall accuracy across all subsets.",
        "color": "#f59e0b",
    },
]

IFEVAL_METRIC_LABELS = {
    "prompt_level_strict": "Prompt-level strict",
    "inst_level_strict": "Instruction-level strict",
    "prompt_level_loose": "Prompt-level loose",
    "inst_level_loose": "Instruction-level loose",
}

# Short hover descriptions for benchmark / benchmark-group nodes in the
# drill-down views (the top-level task groups already have blurbs).
TASK_DESCRIPTIONS = {
    # General benchmarks
    "arc_challenge": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions.",
    "gsm8k": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy.",
    "hellaswag": "HellaSwag: commonsense sentence completion (acc_norm shown).",
    "truthfulqa_mc2": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance.",
    "winogrande": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems.",
    # MMLU Redux
    "mmlu_redux": "MMLU Redux: re-annotated, error-corrected MMLU subset — 57 subjects, ~100 questions each, 4-option multiple choice.",
    "mmlu_redux_stem": "MMLU Redux STEM category (science, technology, engineering, math subjects).",
    "mmlu_redux_humanities": "MMLU Redux humanities category.",
    "mmlu_redux_social_sciences": "MMLU Redux social sciences category.",
    "mmlu_redux_other": "MMLU Redux 'other' category (business, health, miscellaneous).",
    "mmlu_redux_abstract_algebra": "MMLU Redux: abstract algebra (groups, rings, fields).",
    "mmlu_redux_anatomy": "MMLU Redux: human anatomy.",
    "mmlu_redux_astronomy": "MMLU Redux: astronomy.",
    "mmlu_redux_college_biology": "MMLU Redux: college-level biology.",
    "mmlu_redux_college_chemistry": "MMLU Redux: college-level chemistry.",
    "mmlu_redux_college_computer_science": "MMLU Redux: college-level computer science.",
    "mmlu_redux_college_mathematics": "MMLU Redux: college-level mathematics.",
    "mmlu_redux_college_physics": "MMLU Redux: college-level physics.",
    "mmlu_redux_computer_security": "MMLU Redux: computer security.",
    "mmlu_redux_conceptual_physics": "MMLU Redux: conceptual physics.",
    "mmlu_redux_electrical_engineering": "MMLU Redux: electrical engineering.",
    "mmlu_redux_elementary_mathematics": "MMLU Redux: elementary mathematics.",
    "mmlu_redux_high_school_biology": "MMLU Redux: high-school biology.",
    "mmlu_redux_high_school_chemistry": "MMLU Redux: high-school chemistry.",
    "mmlu_redux_high_school_computer_science": "MMLU Redux: high-school computer science.",
    "mmlu_redux_high_school_mathematics": "MMLU Redux: high-school mathematics.",
    "mmlu_redux_high_school_physics": "MMLU Redux: high-school physics.",
    "mmlu_redux_high_school_statistics": "MMLU Redux: high-school statistics.",
    "mmlu_redux_machine_learning": "MMLU Redux: machine learning.",
    "mmlu_redux_business_ethics": "MMLU Redux: business ethics.",
    "mmlu_redux_clinical_knowledge": "MMLU Redux: clinical knowledge.",
    "mmlu_redux_college_medicine": "MMLU Redux: college-level medicine.",
    "mmlu_redux_global_facts": "MMLU Redux: global facts (broad world knowledge).",
    "mmlu_redux_human_aging": "MMLU Redux: human aging.",
    "mmlu_redux_management": "MMLU Redux: management.",
    "mmlu_redux_marketing": "MMLU Redux: marketing.",
    "mmlu_redux_medical_genetics": "MMLU Redux: medical genetics.",
    "mmlu_redux_miscellaneous": "MMLU Redux: miscellaneous knowledge.",
    "mmlu_redux_nutrition": "MMLU Redux: nutrition.",
    "mmlu_redux_professional_accounting": "MMLU Redux: professional accounting.",
    "mmlu_redux_professional_medicine": "MMLU Redux: professional medicine.",
    "mmlu_redux_virology": "MMLU Redux: virology.",
    "mmlu_redux_econometrics": "MMLU Redux: econometrics.",
    "mmlu_redux_high_school_geography": "MMLU Redux: high-school geography.",
    "mmlu_redux_high_school_government_and_politics": "MMLU Redux: high-school government and politics.",
    "mmlu_redux_high_school_macroeconomics": "MMLU Redux: high-school macroeconomics.",
    "mmlu_redux_high_school_microeconomics": "MMLU Redux: high-school microeconomics.",
    "mmlu_redux_high_school_psychology": "MMLU Redux: high-school psychology.",
    "mmlu_redux_human_sexuality": "MMLU Redux: human sexuality.",
    "mmlu_redux_professional_psychology": "MMLU Redux: professional psychology.",
    "mmlu_redux_public_relations": "MMLU Redux: public relations.",
    "mmlu_redux_security_studies": "MMLU Redux: security studies.",
    "mmlu_redux_sociology": "MMLU Redux: sociology.",
    "mmlu_redux_us_foreign_policy": "MMLU Redux: US foreign policy.",
    "mmlu_redux_formal_logic": "MMLU Redux: formal logic.",
    "mmlu_redux_high_school_european_history": "MMLU Redux: high-school European history.",
    "mmlu_redux_high_school_us_history": "MMLU Redux: high-school US history.",
    "mmlu_redux_high_school_world_history": "MMLU Redux: high-school world history.",
    "mmlu_redux_international_law": "MMLU Redux: international law.",
    "mmlu_redux_jurisprudence": "MMLU Redux: jurisprudence.",
    "mmlu_redux_logical_fallacies": "MMLU Redux: logical fallacies.",
    "mmlu_redux_moral_disputes": "MMLU Redux: moral disputes.",
    "mmlu_redux_moral_scenarios": "MMLU Redux: moral scenarios.",
    "mmlu_redux_philosophy": "MMLU Redux: philosophy.",
    "mmlu_redux_prehistory": "MMLU Redux: prehistory.",
    "mmlu_redux_professional_law": "MMLU Redux: professional law.",
    "mmlu_redux_world_religions": "MMLU Redux: world religions.",
    # Chat (MT-Bench)
    "mt_bench": "MT-Bench: multi-turn dialogue benchmark, LLM-judged on a 1-10 scale (shown as %).",
    "writing": "MT-Bench: writing category.",
    "roleplay": "MT-Bench: roleplay category.",
    "reasoning": "MT-Bench: reasoning category.",
    "math": "MT-Bench: math category.",
    "coding": "MT-Bench: coding category.",
    "extraction": "MT-Bench: extraction category.",
    "stem": "MT-Bench: STEM category.",
    "humanities": "MT-Bench: humanities category.",
    # IFEval
    "ifeval": "IFEval: instruction-following with verifiable constraints (e.g. 'write at least 100 words').",
    "prompt_level_strict": "IFEval: prompt-level strict accuracy.",
    "inst_level_strict": "IFEval: instruction-level strict accuracy.",
    "prompt_level_loose": "IFEval: prompt-level loose accuracy.",
    "inst_level_loose": "IFEval: instruction-level loose accuracy.",
    # Tool calling (BFCL v3)
    "bfcl_v3": "BFCL v3 (Berkeley Function Calling Leaderboard): function/tool-calling accuracy.",
    "AST_LIVE": "BFCL live AST subset: real user questions with live tools.",
    "AST_NON_LIVE": "BFCL non-live AST subset: curated function-calling questions.",
    "live_simple": "BFCL live: single simple tool call.",
    "live_multiple": "BFCL live: multiple tool calls.",
    "live_parallel": "BFCL live: parallel tool calls.",
    "live_parallel_multiple": "BFCL live: parallel and multiple tool calls.",
    "simple": "BFCL non-live: single simple call (Python).",
    "multiple": "BFCL non-live: multiple calls.",
    "parallel": "BFCL non-live: parallel calls.",
    "parallel_multiple": "BFCL non-live: parallel and multiple calls.",
    "java": "BFCL non-live: Java function calls.",
    "javascript": "BFCL non-live: JavaScript function calls.",
    "MULTI_TURN": "BFCL multi-turn: tool use across multiple conversation turns.",
    "multi_turn_base": "BFCL multi-turn: base scenario.",
    "multi_turn_miss_func": "BFCL multi-turn: scenario with a missing function.",
    "multi_turn_miss_param": "BFCL multi-turn: scenario with a missing parameter.",
    "multi_turn_long_context": "BFCL multi-turn: long-context scenario.",
    "RELEVANCE": "BFCL relevance detection: judging whether a tool call is relevant to the user query.",
    "irrelevance": "BFCL: irrelevant queries (model should not call any tool).",
    "live_relevance": "BFCL: live relevance detection.",
    "live_irrelevance": "BFCL: live irrelevance detection.",
}


# ---------------------------------------------------------------------------
# Metric helpers
# ---------------------------------------------------------------------------

def _flat_metrics(node: dict) -> dict[str, float]:
    """All numeric metrics of a report node as {name: float}.

    Handles both shapes: lm-eval flat numbers and EvalScope
    ``{"score": ...}`` dicts.
    """
    out: dict[str, float] = {}
    for key, value in (node.get("metrics") or {}).items():
        score = value.get("score") if isinstance(value, dict) else value
        if isinstance(score, (int, float)) and not isinstance(score, bool):
            out[key] = float(score)
    return out


def _primary(metrics: dict[str, float], priority: list[str]) -> str | None:
    for key in priority:
        if key in metrics:
            return key
    return next(iter(metrics), None)


def _display_metrics(metrics: dict[str, float], scale: float) -> dict[str, float]:
    """Metrics as percentages, dropping stderrs."""
    return {
        key: value / scale * 100
        for key, value in metrics.items()
        if "stderr" not in key
    }


# ---------------------------------------------------------------------------
# Tree building (scaffolding per harness hierarchy)
# ---------------------------------------------------------------------------

def _children_of(node: dict) -> list[dict]:
    """Direct subtasks, flattening EvalScope's single 'default' wrapper."""
    subs = node.get("subtasks") or {}
    if len(subs) == 1:
        only = next(iter(subs.values()))
        if only.get("name") == "default":
            subs = only.get("subtasks") or {}
    return list(subs.values())


def _with_desc(node: dict) -> dict:
    desc = TASK_DESCRIPTIONS.get(node["name"])
    if desc:
        node["desc"] = desc
    return node


def _tree(node: dict, priority: list[str], scale: float) -> dict:
    """One display node: {name, value, metrics, children} (value in %)."""
    metrics = _flat_metrics(node)
    primary = _primary(metrics, priority)
    value = metrics[primary] / scale * 100 if primary else None
    return _with_desc({
        "name": node.get("name") or "?",
        "value": value,
        "metrics": _display_metrics(metrics, scale),
        "children": [_tree(c, priority, scale) for c in _children_of(node)],
    })


def _general_tree(benchmarks: dict) -> list[dict]:
    roots = []
    for task in sorted(benchmarks):
        if task in NON_GENERAL_TASKS:
            continue
        roots.append(_tree(benchmarks[task], LM_PRIMARY_KEYS, scale=1.0))
    return roots


def _chat_tree(benchmarks: dict) -> list[dict]:
    node = benchmarks.get(CHAT_TASK)
    return [_tree(node, CHAT_PRIMARY_KEYS, scale=10.0)] if node else []


def _ifeval_tree(benchmarks: dict) -> list[dict]:
    node = benchmarks.get(IFEVAL_TASK)
    if not node:
        return []
    metrics = _flat_metrics(node)
    root = _with_desc({
        "name": IFEVAL_TASK,
        "value": _ifeval_group_value(metrics),
        "metrics": _display_metrics(metrics, 1.0),
        "children": [
            _with_desc({
                "name": key,
                "label": IFEVAL_METRIC_LABELS.get(key, key),
                "value": metrics[key] * 100,
                "metrics": {IFEVAL_METRIC_LABELS.get(key, key): metrics[key] * 100},
                "children": [],
            })
            for key in ("prompt_level_strict", "inst_level_strict",
                        "prompt_level_loose", "inst_level_loose")
            if key in metrics
        ],
    })
    return [root]


def _tools_tree(benchmarks: dict) -> list[dict]:
    node = benchmarks.get(TOOLS_TASK)
    if not node:
        return []
    tree = _tree(node, TOOLS_PRIMARY_KEYS, scale=1.0)
    # Drop the '-' aggregate pseudo-category (NON_LIVE / LIVE / OVERALL ...).
    tree["children"] = [c for c in tree["children"] if c["name"] != "-"]
    return [tree]


# ---------------------------------------------------------------------------
# Group values
# ---------------------------------------------------------------------------

def _mean(values: list[float]) -> float | None:
    return sum(values) / len(values) if values else None


def _ifeval_group_value(metrics: dict[str, float]) -> float | None:
    """Average of prompt-level and instruction-level strict accuracy (%)."""
    strict = [metrics[k] for k in ("prompt_level_strict", "inst_level_strict")
              if k in metrics]
    return sum(strict) / len(strict) * 100 if strict else None


def _model_entry(report: dict) -> dict:
    benchmarks = report.get("benchmarks", {})

    general_roots = _general_tree(benchmarks)
    general_value = _mean([r["value"] for r in general_roots if r["value"] is not None])

    chat_roots = _chat_tree(benchmarks)
    chat_value = chat_roots[0]["value"] if chat_roots else None

    ifeval_roots = _ifeval_tree(benchmarks)
    ifeval_value = ifeval_roots[0]["value"] if ifeval_roots else None

    tools_roots = _tools_tree(benchmarks)
    tools_value = tools_roots[0]["value"] if tools_roots else None

    return {
        "id": report.get("model_id", ""),
        "name": report.get("alias") or report.get("model_id", ""),
        "generated_at": report.get("generated_at", ""),
        "groups": {
            "general": general_value,
            "chat": chat_value,
            "ifeval": ifeval_value,
            "tools": tools_value,
        },
        "trees": {
            "general": general_roots,
            "chat": chat_roots,
            "ifeval": ifeval_roots,
            "tools": tools_roots,
        },
    }


# ---------------------------------------------------------------------------
# Site generation
# ---------------------------------------------------------------------------

def build_browser_data(results_dir: str | Path) -> dict:
    """Collect every model's unified report into the website data dict."""
    results_dir = Path(results_dir)
    models = []
    skipped: list[str] = []
    if results_dir.is_dir():
        for child in sorted(results_dir.iterdir()):
            report_path = child / REPORT_FILENAME
            if not child.is_dir() or not report_path.is_file():
                continue
            try:
                report = json.loads(report_path.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                skipped.append(child.name)
                continue
            models.append(_model_entry(report))
    models.sort(key=lambda m: m["name"].lower())
    return {
        "generated_at": time.strftime("%Y-%m-%d %H:%M:%S"),
        "groups": GROUP_SPECS,
        "models": models,
        "skipped": skipped,
    }


def build_browser(results_dir: str | Path, output_dir: str | Path) -> dict:
    """Generate the website into ``output_dir``. Returns the data dict."""
    results_dir = Path(results_dir)
    output_dir = Path(output_dir)
    if not results_dir.is_dir():
        raise FileNotFoundError(f"results directory not found: {results_dir}")

    data = build_browser_data(results_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    data_js = "window.REPORT_DATA = " + json.dumps(data, indent=1) + ";\n"
    (output_dir / "index.html").write_text(INDEX_HTML, encoding="utf-8")
    (output_dir / "style.css").write_text(STYLE_CSS, encoding="utf-8")
    (output_dir / "app.js").write_text(APP_JS, encoding="utf-8")
    (output_dir / "data.js").write_text(data_js, encoding="utf-8")
    return data
