window.REPORT_DATA = {
 "generated_at": "2026-12-14 13:10:14",
 "groups": [
  {
   "id": "general",
   "name": "General Intelligence",
   "blurb": "Average of all remaining tasks (acc_norm where available, else acc).",
   "color": "#4f46e5"
  },
  {
   "id": "chat",
   "name": "Chat",
   "blurb": "MT-Bench, LLM-judged score on [1-10] scaled to a percentage.",
   "color": "#0ea5e9"
  },
  {
   "id": "ifeval",
   "name": "Instruction Following",
   "blurb": "IFEval: average of prompt-level and instruction-level strict accuracy.",
   "color": "#10b981"
  },
  {
   "id": "tools",
   "name": "Tool Calling",
   "blurb": "BFCL v3 overall accuracy across all subsets.",
   "color": "#f59e0b"
  }
 ],
 "models": [
  {
   "id": "SmolLM2-135M-Instruct-GGUF",
   "name": "SmolLM2-135M-Instruct-GGUF",
   "generated_at": "2026-12-14T13:10:07",
   "groups": {
    "general": 40.80275600443002,
    "chat": null,
    "ifeval": null,
    "tools": null
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 26.023890784982935,
      "metrics": {
       "acc,none": 25.597269624573375,
       "acc_norm,none": 26.023890784982935
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "hellaswag",
      "value": 42.11312487552281,
      "metrics": {
       "acc,none": 34.4353714399522,
       "acc_norm,none": 42.11312487552281
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 42.508893913646894,
      "metrics": {
       "acc,none": 42.508893913646894
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 52.56511444356748,
      "metrics": {
       "acc,none": 52.56511444356748
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [],
    "ifeval": [],
    "tools": []
   }
  }
 ],
 "skipped": []
};
