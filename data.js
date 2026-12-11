window.REPORT_DATA = {
 "generated_at": "2026-12-11 10:48:38",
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
   "id": "unsloth__Qwen3.5-0.8B-GGUF__Q4_K_M",
   "name": "Qwen3.5-0.8B-GGUF",
   "generated_at": "2026-12-11T04:48:56",
   "groups": {
    "general": 44.223255707045524,
    "chat": 72.244,
    "ifeval": 58.37,
    "tools": 44.79
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 37.116040955631405,
      "metrics": {
       "acc,none": 33.020477815699664,
       "acc_norm,none": 37.116040955631405
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 30.09855951478393,
      "metrics": {
       "exact_match,strict-match": 30.09855951478393,
       "exact_match,flexible-extract": 30.401819560272937
      },
      "children": [],
      "desc": "GSM8K: grade-school math word problems, scored by exact match."
     },
     {
      "name": "hellaswag",
      "value": 48.5,
      "metrics": {
       "acc,none": 39.1,
       "acc_norm,none": 48.5
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu",
      "value": 49.1810283435408,
      "metrics": {
       "acc,none": 49.1810283435408
      },
      "children": [
       {
        "name": "mmlu_stem",
        "value": 45.51221059308595,
        "metrics": {
         "acc,none": 45.51221059308595
        },
        "children": [
         {
          "name": "mmlu_abstract_algebra",
          "value": 30.0,
          "metrics": {
           "acc,none": 30.0
          },
          "children": [],
          "desc": "MMLU: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_anatomy",
          "value": 54.074074074074076,
          "metrics": {
           "acc,none": 54.074074074074076
          },
          "children": [],
          "desc": "MMLU: human anatomy."
         },
         {
          "name": "mmlu_astronomy",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU: astronomy."
         },
         {
          "name": "mmlu_college_biology",
          "value": 54.861111111111114,
          "metrics": {
           "acc,none": 54.861111111111114
          },
          "children": [],
          "desc": "MMLU: college-level biology."
         },
         {
          "name": "mmlu_college_chemistry",
          "value": 40.0,
          "metrics": {
           "acc,none": 40.0
          },
          "children": [],
          "desc": "MMLU: college-level chemistry."
         },
         {
          "name": "mmlu_college_computer_science",
          "value": 44.0,
          "metrics": {
           "acc,none": 44.0
          },
          "children": [],
          "desc": "MMLU: college-level computer science."
         },
         {
          "name": "mmlu_college_mathematics",
          "value": 31.0,
          "metrics": {
           "acc,none": 31.0
          },
          "children": [],
          "desc": "MMLU: college-level mathematics."
         },
         {
          "name": "mmlu_college_physics",
          "value": 36.27450980392157,
          "metrics": {
           "acc,none": 36.27450980392157
          },
          "children": [],
          "desc": "MMLU: college-level physics."
         },
         {
          "name": "mmlu_computer_security",
          "value": 66.0,
          "metrics": {
           "acc,none": 66.0
          },
          "children": [],
          "desc": "MMLU: computer security."
         },
         {
          "name": "mmlu_conceptual_physics",
          "value": 49.787234042553195,
          "metrics": {
           "acc,none": 49.787234042553195
          },
          "children": [],
          "desc": "MMLU: conceptual physics."
         },
         {
          "name": "mmlu_electrical_engineering",
          "value": 51.724137931034484,
          "metrics": {
           "acc,none": 51.724137931034484
          },
          "children": [],
          "desc": "MMLU: electrical engineering."
         },
         {
          "name": "mmlu_elementary_mathematics",
          "value": 37.301587301587304,
          "metrics": {
           "acc,none": 37.301587301587304
          },
          "children": [],
          "desc": "MMLU: elementary mathematics."
         },
         {
          "name": "mmlu_high_school_biology",
          "value": 69.03225806451613,
          "metrics": {
           "acc,none": 69.03225806451613
          },
          "children": [],
          "desc": "MMLU: high-school biology."
         },
         {
          "name": "mmlu_high_school_chemistry",
          "value": 49.26108374384236,
          "metrics": {
           "acc,none": 49.26108374384236
          },
          "children": [],
          "desc": "MMLU: high-school chemistry."
         },
         {
          "name": "mmlu_high_school_computer_science",
          "value": 52.0,
          "metrics": {
           "acc,none": 52.0
          },
          "children": [],
          "desc": "MMLU: high-school computer science."
         },
         {
          "name": "mmlu_high_school_mathematics",
          "value": 27.77777777777778,
          "metrics": {
           "acc,none": 27.77777777777778
          },
          "children": [],
          "desc": "MMLU: high-school mathematics."
         },
         {
          "name": "mmlu_high_school_physics",
          "value": 36.423841059602644,
          "metrics": {
           "acc,none": 36.423841059602644
          },
          "children": [],
          "desc": "MMLU: high-school physics."
         },
         {
          "name": "mmlu_high_school_statistics",
          "value": 39.81481481481482,
          "metrics": {
           "acc,none": 39.81481481481482
          },
          "children": [],
          "desc": "MMLU: high-school statistics."
         },
         {
          "name": "mmlu_machine_learning",
          "value": 39.285714285714285,
          "metrics": {
           "acc,none": 39.285714285714285
          },
          "children": [],
          "desc": "MMLU: machine learning."
         }
        ],
        "desc": "MMLU STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_other",
        "value": 52.39781139362729,
        "metrics": {
         "acc,none": 52.39781139362729
        },
        "children": [
         {
          "name": "mmlu_business_ethics",
          "value": 51.0,
          "metrics": {
           "acc,none": 51.0
          },
          "children": [],
          "desc": "MMLU: business ethics."
         },
         {
          "name": "mmlu_clinical_knowledge",
          "value": 54.339622641509436,
          "metrics": {
           "acc,none": 54.339622641509436
          },
          "children": [],
          "desc": "MMLU: clinical knowledge."
         },
         {
          "name": "mmlu_college_medicine",
          "value": 50.28901734104046,
          "metrics": {
           "acc,none": 50.28901734104046
          },
          "children": [],
          "desc": "MMLU: college-level medicine."
         },
         {
          "name": "mmlu_global_facts",
          "value": 30.0,
          "metrics": {
           "acc,none": 30.0
          },
          "children": [],
          "desc": "MMLU: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_human_aging",
          "value": 47.53363228699551,
          "metrics": {
           "acc,none": 47.53363228699551
          },
          "children": [],
          "desc": "MMLU: human aging."
         },
         {
          "name": "mmlu_management",
          "value": 68.93203883495146,
          "metrics": {
           "acc,none": 68.93203883495146
          },
          "children": [],
          "desc": "MMLU: management."
         },
         {
          "name": "mmlu_marketing",
          "value": 78.2051282051282,
          "metrics": {
           "acc,none": 78.2051282051282
          },
          "children": [],
          "desc": "MMLU: marketing."
         },
         {
          "name": "mmlu_medical_genetics",
          "value": 55.00000000000001,
          "metrics": {
           "acc,none": 55.00000000000001
          },
          "children": [],
          "desc": "MMLU: medical genetics."
         },
         {
          "name": "mmlu_miscellaneous",
          "value": 56.44955300127714,
          "metrics": {
           "acc,none": 56.44955300127714
          },
          "children": [],
          "desc": "MMLU: miscellaneous knowledge."
         },
         {
          "name": "mmlu_nutrition",
          "value": 60.130718954248366,
          "metrics": {
           "acc,none": 60.130718954248366
          },
          "children": [],
          "desc": "MMLU: nutrition."
         },
         {
          "name": "mmlu_professional_accounting",
          "value": 37.94326241134752,
          "metrics": {
           "acc,none": 37.94326241134752
          },
          "children": [],
          "desc": "MMLU: professional accounting."
         },
         {
          "name": "mmlu_professional_medicine",
          "value": 36.76470588235294,
          "metrics": {
           "acc,none": 36.76470588235294
          },
          "children": [],
          "desc": "MMLU: professional medicine."
         },
         {
          "name": "mmlu_virology",
          "value": 40.963855421686745,
          "metrics": {
           "acc,none": 40.963855421686745
          },
          "children": [],
          "desc": "MMLU: virology."
         }
        ],
        "desc": "MMLU 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_social_sciences",
        "value": 56.516087097822556,
        "metrics": {
         "acc,none": 56.516087097822556
        },
        "children": [
         {
          "name": "mmlu_econometrics",
          "value": 29.82456140350877,
          "metrics": {
           "acc,none": 29.82456140350877
          },
          "children": [],
          "desc": "MMLU: econometrics."
         },
         {
          "name": "mmlu_high_school_geography",
          "value": 57.07070707070707,
          "metrics": {
           "acc,none": 57.07070707070707
          },
          "children": [],
          "desc": "MMLU: high-school geography."
         },
         {
          "name": "mmlu_high_school_government_and_politics",
          "value": 62.17616580310881,
          "metrics": {
           "acc,none": 62.17616580310881
          },
          "children": [],
          "desc": "MMLU: high-school government and politics."
         },
         {
          "name": "mmlu_high_school_macroeconomics",
          "value": 48.97435897435897,
          "metrics": {
           "acc,none": 48.97435897435897
          },
          "children": [],
          "desc": "MMLU: high-school macroeconomics."
         },
         {
          "name": "mmlu_high_school_microeconomics",
          "value": 55.46218487394958,
          "metrics": {
           "acc,none": 55.46218487394958
          },
          "children": [],
          "desc": "MMLU: high-school microeconomics."
         },
         {
          "name": "mmlu_high_school_psychology",
          "value": 66.97247706422019,
          "metrics": {
           "acc,none": 66.97247706422019
          },
          "children": [],
          "desc": "MMLU: high-school psychology."
         },
         {
          "name": "mmlu_human_sexuality",
          "value": 60.30534351145038,
          "metrics": {
           "acc,none": 60.30534351145038
          },
          "children": [],
          "desc": "MMLU: human sexuality."
         },
         {
          "name": "mmlu_professional_psychology",
          "value": 45.751633986928105,
          "metrics": {
           "acc,none": 45.751633986928105
          },
          "children": [],
          "desc": "MMLU: professional psychology."
         },
         {
          "name": "mmlu_public_relations",
          "value": 53.63636363636364,
          "metrics": {
           "acc,none": 53.63636363636364
          },
          "children": [],
          "desc": "MMLU: public relations."
         },
         {
          "name": "mmlu_security_studies",
          "value": 63.26530612244898,
          "metrics": {
           "acc,none": 63.26530612244898
          },
          "children": [],
          "desc": "MMLU: security studies."
         },
         {
          "name": "mmlu_sociology",
          "value": 71.64179104477611,
          "metrics": {
           "acc,none": 71.64179104477611
          },
          "children": [],
          "desc": "MMLU: sociology."
         },
         {
          "name": "mmlu_us_foreign_policy",
          "value": 67.0,
          "metrics": {
           "acc,none": 67.0
          },
          "children": [],
          "desc": "MMLU: US foreign policy."
         }
        ],
        "desc": "MMLU social sciences category."
       },
       {
        "name": "mmlu_humanities",
        "value": 44.718384697130716,
        "metrics": {
         "acc,none": 44.718384697130716
        },
        "children": [
         {
          "name": "mmlu_formal_logic",
          "value": 41.269841269841265,
          "metrics": {
           "acc,none": 41.269841269841265
          },
          "children": [],
          "desc": "MMLU: formal logic."
         },
         {
          "name": "mmlu_high_school_european_history",
          "value": 60.0,
          "metrics": {
           "acc,none": 60.0
          },
          "children": [],
          "desc": "MMLU: high-school European history."
         },
         {
          "name": "mmlu_high_school_us_history",
          "value": 53.92156862745098,
          "metrics": {
           "acc,none": 53.92156862745098
          },
          "children": [],
          "desc": "MMLU: high-school US history."
         },
         {
          "name": "mmlu_high_school_world_history",
          "value": 60.75949367088608,
          "metrics": {
           "acc,none": 60.75949367088608
          },
          "children": [],
          "desc": "MMLU: high-school world history."
         },
         {
          "name": "mmlu_international_law",
          "value": 68.59504132231406,
          "metrics": {
           "acc,none": 68.59504132231406
          },
          "children": [],
          "desc": "MMLU: international law."
         },
         {
          "name": "mmlu_jurisprudence",
          "value": 59.25925925925925,
          "metrics": {
           "acc,none": 59.25925925925925
          },
          "children": [],
          "desc": "MMLU: jurisprudence."
         },
         {
          "name": "mmlu_logical_fallacies",
          "value": 59.50920245398773,
          "metrics": {
           "acc,none": 59.50920245398773
          },
          "children": [],
          "desc": "MMLU: logical fallacies."
         },
         {
          "name": "mmlu_moral_disputes",
          "value": 56.64739884393064,
          "metrics": {
           "acc,none": 56.64739884393064
          },
          "children": [],
          "desc": "MMLU: moral disputes."
         },
         {
          "name": "mmlu_moral_scenarios",
          "value": 25.027932960893857,
          "metrics": {
           "acc,none": 25.027932960893857
          },
          "children": [],
          "desc": "MMLU: moral scenarios."
         },
         {
          "name": "mmlu_philosophy",
          "value": 57.556270096463024,
          "metrics": {
           "acc,none": 57.556270096463024
          },
          "children": [],
          "desc": "MMLU: philosophy."
         },
         {
          "name": "mmlu_prehistory",
          "value": 53.086419753086425,
          "metrics": {
           "acc,none": 53.086419753086425
          },
          "children": [],
          "desc": "MMLU: prehistory."
         },
         {
          "name": "mmlu_professional_law",
          "value": 37.809647979139505,
          "metrics": {
           "acc,none": 37.809647979139505
          },
          "children": [],
          "desc": "MMLU: professional law."
         },
         {
          "name": "mmlu_world_religions",
          "value": 60.81871345029239,
          "metrics": {
           "acc,none": 60.81871345029239
          },
          "children": [],
          "desc": "MMLU: world religions."
         }
        ],
        "desc": "MMLU humanities category."
       }
      ],
      "desc": "MMLU: Massive Multitask Language Understanding \u2014 57 subjects, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 42.985341892405415,
      "metrics": {
       "acc,none": 42.985341892405415
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 57.4585635359116,
      "metrics": {
       "acc,none": 57.4585635359116
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 72.244,
      "metrics": {
       "judge_score": 72.244,
       "first_turn_judge_score": 73.461,
       "second_turn_judge_score": 71.026
      },
      "children": [
       {
        "name": "writing",
        "value": 71.0,
        "metrics": {
         "second_turn_judge_score": 71.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 70.0,
        "metrics": {
         "second_turn_judge_score": 70.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 68.0,
        "metrics": {
         "second_turn_judge_score": 68.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 72.0,
        "metrics": {
         "second_turn_judge_score": 72.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 67.778,
        "metrics": {
         "second_turn_judge_score": 67.778
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 60.0,
        "metrics": {
         "second_turn_judge_score": 60.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 78.0,
        "metrics": {
         "second_turn_judge_score": 78.0
        },
        "children": [],
        "desc": "MT-Bench: humanities category."
       }
      ],
      "desc": "MT-Bench: multi-turn dialogue benchmark, LLM-judged on a 1-10 scale (shown as %)."
     }
    ],
    "ifeval": [
     {
      "name": "ifeval",
      "value": 58.37,
      "metrics": {
       "prompt_level_strict": 52.959999999999994,
       "inst_level_strict": 63.78,
       "prompt_level_loose": 57.04,
       "inst_level_loose": 67.63
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 52.959999999999994,
        "metrics": {
         "Prompt-level strict": 52.959999999999994
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 63.78,
        "metrics": {
         "Instruction-level strict": 63.78
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 57.04,
        "metrics": {
         "Prompt-level loose": 57.04
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 67.63,
        "metrics": {
         "Instruction-level loose": 67.63
        },
        "children": [],
        "desc": "IFEval: instruction-level loose accuracy."
       }
      ],
      "desc": "IFEval: instruction-following with verifiable constraints (e.g. 'write at least 100 words')."
     }
    ],
    "tools": [
     {
      "name": "bfcl_v3",
      "value": 44.79,
      "metrics": {
       "accuracy": 44.79
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 47.0,
        "metrics": {
         "accuracy": 47.0
        },
        "children": [
         {
          "name": "live_simple",
          "value": 45.739999999999995,
          "metrics": {
           "accuracy": 45.739999999999995
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 47.39,
          "metrics": {
           "accuracy": 47.39
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 56.25,
          "metrics": {
           "accuracy": 56.25
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 37.5,
          "metrics": {
           "accuracy": 37.5
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 31.65,
        "metrics": {
         "accuracy": 31.65
        },
        "children": [
         {
          "name": "simple",
          "value": 43.25,
          "metrics": {
           "accuracy": 43.25
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 44.0,
          "metrics": {
           "accuracy": 44.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 20.5,
          "metrics": {
           "accuracy": 20.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 18.0,
          "metrics": {
           "accuracy": 18.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 16.0,
          "metrics": {
           "accuracy": 16.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 20.0,
          "metrics": {
           "accuracy": 20.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 3.2399999999999998,
        "metrics": {
         "accuracy": 3.2399999999999998
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 5.5,
          "metrics": {
           "accuracy": 5.5
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 0.51,
          "metrics": {
           "accuracy": 0.51
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 4.0,
          "metrics": {
           "accuracy": 4.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 2.8899999999999997,
          "metrics": {
           "accuracy": 2.8899999999999997
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 83.50999999999999,
        "metrics": {
         "accuracy": 83.50999999999999
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 95.42,
          "metrics": {
           "accuracy": 95.42
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 38.89,
          "metrics": {
           "accuracy": 38.89
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 81.17999999999999,
          "metrics": {
           "accuracy": 81.17999999999999
          },
          "children": [],
          "desc": "BFCL: live irrelevance detection."
         }
        ],
        "desc": "BFCL relevance detection: judging whether a tool call is relevant to the user query."
       }
      ],
      "desc": "BFCL v3 (Berkeley Function Calling Leaderboard): function/tool-calling accuracy."
     }
    ]
   }
  },
  {
   "id": "unsloth__SmolLM2-135M-Instruct-GGUF__Q4_K_M",
   "name": "SmolLM2-135M-Instruct-GGUF",
   "generated_at": "2026-12-11T06:49:23",
   "groups": {
    "general": 31.083380718870576,
    "chat": 42.308,
    "ifeval": 24.880000000000003,
    "tools": 26.76
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 26.023890784982935,
      "metrics": {
       "acc,none": 25.25597269624573,
       "acc_norm,none": 26.023890784982935
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 0.22744503411675512,
      "metrics": {
       "exact_match,strict-match": 0.22744503411675512,
       "exact_match,flexible-extract": 0.22744503411675512
      },
      "children": [],
      "desc": "GSM8K: grade-school math word problems, scored by exact match."
     },
     {
      "name": "hellaswag",
      "value": 42.9,
      "metrics": {
       "acc,none": 36.199999999999996,
       "acc_norm,none": 42.9
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu",
      "value": 22.82438399088449,
      "metrics": {
       "acc,none": 22.82438399088449
      },
      "children": [
       {
        "name": "mmlu_stem",
        "value": 21.091024421186173,
        "metrics": {
         "acc,none": 21.091024421186173
        },
        "children": [
         {
          "name": "mmlu_abstract_algebra",
          "value": 22.0,
          "metrics": {
           "acc,none": 22.0
          },
          "children": [],
          "desc": "MMLU: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_anatomy",
          "value": 18.51851851851852,
          "metrics": {
           "acc,none": 18.51851851851852
          },
          "children": [],
          "desc": "MMLU: human anatomy."
         },
         {
          "name": "mmlu_astronomy",
          "value": 20.394736842105264,
          "metrics": {
           "acc,none": 20.394736842105264
          },
          "children": [],
          "desc": "MMLU: astronomy."
         },
         {
          "name": "mmlu_college_biology",
          "value": 25.0,
          "metrics": {
           "acc,none": 25.0
          },
          "children": [],
          "desc": "MMLU: college-level biology."
         },
         {
          "name": "mmlu_college_chemistry",
          "value": 18.0,
          "metrics": {
           "acc,none": 18.0
          },
          "children": [],
          "desc": "MMLU: college-level chemistry."
         },
         {
          "name": "mmlu_college_computer_science",
          "value": 26.0,
          "metrics": {
           "acc,none": 26.0
          },
          "children": [],
          "desc": "MMLU: college-level computer science."
         },
         {
          "name": "mmlu_college_mathematics",
          "value": 18.0,
          "metrics": {
           "acc,none": 18.0
          },
          "children": [],
          "desc": "MMLU: college-level mathematics."
         },
         {
          "name": "mmlu_college_physics",
          "value": 22.54901960784314,
          "metrics": {
           "acc,none": 22.54901960784314
          },
          "children": [],
          "desc": "MMLU: college-level physics."
         },
         {
          "name": "mmlu_computer_security",
          "value": 27.0,
          "metrics": {
           "acc,none": 27.0
          },
          "children": [],
          "desc": "MMLU: computer security."
         },
         {
          "name": "mmlu_conceptual_physics",
          "value": 25.53191489361702,
          "metrics": {
           "acc,none": 25.53191489361702
          },
          "children": [],
          "desc": "MMLU: conceptual physics."
         },
         {
          "name": "mmlu_electrical_engineering",
          "value": 23.448275862068964,
          "metrics": {
           "acc,none": 23.448275862068964
          },
          "children": [],
          "desc": "MMLU: electrical engineering."
         },
         {
          "name": "mmlu_elementary_mathematics",
          "value": 21.428571428571427,
          "metrics": {
           "acc,none": 21.428571428571427
          },
          "children": [],
          "desc": "MMLU: elementary mathematics."
         },
         {
          "name": "mmlu_high_school_biology",
          "value": 17.741935483870968,
          "metrics": {
           "acc,none": 17.741935483870968
          },
          "children": [],
          "desc": "MMLU: high-school biology."
         },
         {
          "name": "mmlu_high_school_chemistry",
          "value": 15.270935960591133,
          "metrics": {
           "acc,none": 15.270935960591133
          },
          "children": [],
          "desc": "MMLU: high-school chemistry."
         },
         {
          "name": "mmlu_high_school_computer_science",
          "value": 25.0,
          "metrics": {
           "acc,none": 25.0
          },
          "children": [],
          "desc": "MMLU: high-school computer science."
         },
         {
          "name": "mmlu_high_school_mathematics",
          "value": 20.37037037037037,
          "metrics": {
           "acc,none": 20.37037037037037
          },
          "children": [],
          "desc": "MMLU: high-school mathematics."
         },
         {
          "name": "mmlu_high_school_physics",
          "value": 19.867549668874172,
          "metrics": {
           "acc,none": 19.867549668874172
          },
          "children": [],
          "desc": "MMLU: high-school physics."
         },
         {
          "name": "mmlu_high_school_statistics",
          "value": 15.277777777777779,
          "metrics": {
           "acc,none": 15.277777777777779
          },
          "children": [],
          "desc": "MMLU: high-school statistics."
         },
         {
          "name": "mmlu_machine_learning",
          "value": 31.25,
          "metrics": {
           "acc,none": 31.25
          },
          "children": [],
          "desc": "MMLU: machine learning."
         }
        ],
        "desc": "MMLU STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_other",
        "value": 23.88155777277116,
        "metrics": {
         "acc,none": 23.88155777277116
        },
        "children": [
         {
          "name": "mmlu_business_ethics",
          "value": 30.0,
          "metrics": {
           "acc,none": 30.0
          },
          "children": [],
          "desc": "MMLU: business ethics."
         },
         {
          "name": "mmlu_clinical_knowledge",
          "value": 23.39622641509434,
          "metrics": {
           "acc,none": 23.39622641509434
          },
          "children": [],
          "desc": "MMLU: clinical knowledge."
         },
         {
          "name": "mmlu_college_medicine",
          "value": 21.965317919075144,
          "metrics": {
           "acc,none": 21.965317919075144
          },
          "children": [],
          "desc": "MMLU: college-level medicine."
         },
         {
          "name": "mmlu_global_facts",
          "value": 19.0,
          "metrics": {
           "acc,none": 19.0
          },
          "children": [],
          "desc": "MMLU: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_human_aging",
          "value": 30.94170403587444,
          "metrics": {
           "acc,none": 30.94170403587444
          },
          "children": [],
          "desc": "MMLU: human aging."
         },
         {
          "name": "mmlu_management",
          "value": 18.446601941747574,
          "metrics": {
           "acc,none": 18.446601941747574
          },
          "children": [],
          "desc": "MMLU: management."
         },
         {
          "name": "mmlu_marketing",
          "value": 29.059829059829063,
          "metrics": {
           "acc,none": 29.059829059829063
          },
          "children": [],
          "desc": "MMLU: marketing."
         },
         {
          "name": "mmlu_medical_genetics",
          "value": 31.0,
          "metrics": {
           "acc,none": 31.0
          },
          "children": [],
          "desc": "MMLU: medical genetics."
         },
         {
          "name": "mmlu_miscellaneous",
          "value": 22.60536398467433,
          "metrics": {
           "acc,none": 22.60536398467433
          },
          "children": [],
          "desc": "MMLU: miscellaneous knowledge."
         },
         {
          "name": "mmlu_nutrition",
          "value": 22.875816993464053,
          "metrics": {
           "acc,none": 22.875816993464053
          },
          "children": [],
          "desc": "MMLU: nutrition."
         },
         {
          "name": "mmlu_professional_accounting",
          "value": 21.98581560283688,
          "metrics": {
           "acc,none": 21.98581560283688
          },
          "children": [],
          "desc": "MMLU: professional accounting."
         },
         {
          "name": "mmlu_professional_medicine",
          "value": 18.38235294117647,
          "metrics": {
           "acc,none": 18.38235294117647
          },
          "children": [],
          "desc": "MMLU: professional medicine."
         },
         {
          "name": "mmlu_virology",
          "value": 28.313253012048197,
          "metrics": {
           "acc,none": 28.313253012048197
          },
          "children": [],
          "desc": "MMLU: virology."
         }
        ],
        "desc": "MMLU 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_social_sciences",
        "value": 21.579460513487163,
        "metrics": {
         "acc,none": 21.579460513487163
        },
        "children": [
         {
          "name": "mmlu_econometrics",
          "value": 23.684210526315788,
          "metrics": {
           "acc,none": 23.684210526315788
          },
          "children": [],
          "desc": "MMLU: econometrics."
         },
         {
          "name": "mmlu_high_school_geography",
          "value": 18.181818181818183,
          "metrics": {
           "acc,none": 18.181818181818183
          },
          "children": [],
          "desc": "MMLU: high-school geography."
         },
         {
          "name": "mmlu_high_school_government_and_politics",
          "value": 18.134715025906736,
          "metrics": {
           "acc,none": 18.134715025906736
          },
          "children": [],
          "desc": "MMLU: high-school government and politics."
         },
         {
          "name": "mmlu_high_school_macroeconomics",
          "value": 20.256410256410255,
          "metrics": {
           "acc,none": 20.256410256410255
          },
          "children": [],
          "desc": "MMLU: high-school macroeconomics."
         },
         {
          "name": "mmlu_high_school_microeconomics",
          "value": 21.008403361344538,
          "metrics": {
           "acc,none": 21.008403361344538
          },
          "children": [],
          "desc": "MMLU: high-school microeconomics."
         },
         {
          "name": "mmlu_high_school_psychology",
          "value": 19.26605504587156,
          "metrics": {
           "acc,none": 19.26605504587156
          },
          "children": [],
          "desc": "MMLU: high-school psychology."
         },
         {
          "name": "mmlu_human_sexuality",
          "value": 25.954198473282442,
          "metrics": {
           "acc,none": 25.954198473282442
          },
          "children": [],
          "desc": "MMLU: human sexuality."
         },
         {
          "name": "mmlu_professional_psychology",
          "value": 25.163398692810457,
          "metrics": {
           "acc,none": 25.163398692810457
          },
          "children": [],
          "desc": "MMLU: professional psychology."
         },
         {
          "name": "mmlu_public_relations",
          "value": 21.818181818181817,
          "metrics": {
           "acc,none": 21.818181818181817
          },
          "children": [],
          "desc": "MMLU: public relations."
         },
         {
          "name": "mmlu_security_studies",
          "value": 18.367346938775512,
          "metrics": {
           "acc,none": 18.367346938775512
          },
          "children": [],
          "desc": "MMLU: security studies."
         },
         {
          "name": "mmlu_sociology",
          "value": 22.885572139303484,
          "metrics": {
           "acc,none": 22.885572139303484
          },
          "children": [],
          "desc": "MMLU: sociology."
         },
         {
          "name": "mmlu_us_foreign_policy",
          "value": 28.999999999999996,
          "metrics": {
           "acc,none": 28.999999999999996
          },
          "children": [],
          "desc": "MMLU: US foreign policy."
         }
        ],
        "desc": "MMLU social sciences category."
       },
       {
        "name": "mmlu_humanities",
        "value": 24.102019128586612,
        "metrics": {
         "acc,none": 24.102019128586612
        },
        "children": [
         {
          "name": "mmlu_formal_logic",
          "value": 26.190476190476193,
          "metrics": {
           "acc,none": 26.190476190476193
          },
          "children": [],
          "desc": "MMLU: formal logic."
         },
         {
          "name": "mmlu_high_school_european_history",
          "value": 20.0,
          "metrics": {
           "acc,none": 20.0
          },
          "children": [],
          "desc": "MMLU: high-school European history."
         },
         {
          "name": "mmlu_high_school_us_history",
          "value": 25.49019607843137,
          "metrics": {
           "acc,none": 25.49019607843137
          },
          "children": [],
          "desc": "MMLU: high-school US history."
         },
         {
          "name": "mmlu_high_school_world_history",
          "value": 27.42616033755274,
          "metrics": {
           "acc,none": 27.42616033755274
          },
          "children": [],
          "desc": "MMLU: high-school world history."
         },
         {
          "name": "mmlu_international_law",
          "value": 23.96694214876033,
          "metrics": {
           "acc,none": 23.96694214876033
          },
          "children": [],
          "desc": "MMLU: international law."
         },
         {
          "name": "mmlu_jurisprudence",
          "value": 26.851851851851855,
          "metrics": {
           "acc,none": 26.851851851851855
          },
          "children": [],
          "desc": "MMLU: jurisprudence."
         },
         {
          "name": "mmlu_logical_fallacies",
          "value": 20.858895705521473,
          "metrics": {
           "acc,none": 20.858895705521473
          },
          "children": [],
          "desc": "MMLU: logical fallacies."
         },
         {
          "name": "mmlu_moral_disputes",
          "value": 25.14450867052023,
          "metrics": {
           "acc,none": 25.14450867052023
          },
          "children": [],
          "desc": "MMLU: moral disputes."
         },
         {
          "name": "mmlu_moral_scenarios",
          "value": 23.575418994413408,
          "metrics": {
           "acc,none": 23.575418994413408
          },
          "children": [],
          "desc": "MMLU: moral scenarios."
         },
         {
          "name": "mmlu_philosophy",
          "value": 18.64951768488746,
          "metrics": {
           "acc,none": 18.64951768488746
          },
          "children": [],
          "desc": "MMLU: philosophy."
         },
         {
          "name": "mmlu_prehistory",
          "value": 22.22222222222222,
          "metrics": {
           "acc,none": 22.22222222222222
          },
          "children": [],
          "desc": "MMLU: prehistory."
         },
         {
          "name": "mmlu_professional_law",
          "value": 24.70664928292047,
          "metrics": {
           "acc,none": 24.70664928292047
          },
          "children": [],
          "desc": "MMLU: professional law."
         },
         {
          "name": "mmlu_world_religions",
          "value": 30.409356725146196,
          "metrics": {
           "acc,none": 30.409356725146196
          },
          "children": [],
          "desc": "MMLU: world religions."
         }
        ],
        "desc": "MMLU humanities category."
       }
      ],
      "desc": "MMLU: Massive Multitask Language Understanding \u2014 57 subjects, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 42.5119362475171,
      "metrics": {
       "acc,none": 42.5119362475171
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 52.012628255722184,
      "metrics": {
       "acc,none": 52.012628255722184
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 42.308,
      "metrics": {
       "judge_score": 42.308,
       "first_turn_judge_score": 42.179,
       "second_turn_judge_score": 42.43599999999999
      },
      "children": [
       {
        "name": "writing",
        "value": 45.0,
        "metrics": {
         "second_turn_judge_score": 45.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 50.0,
        "metrics": {
         "second_turn_judge_score": 50.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 40.0,
        "metrics": {
         "second_turn_judge_score": 40.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 28.999999999999996,
        "metrics": {
         "second_turn_judge_score": 28.999999999999996
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 44.444,
        "metrics": {
         "second_turn_judge_score": 44.444
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 32.222,
        "metrics": {
         "second_turn_judge_score": 32.222
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 49.00000000000001,
        "metrics": {
         "second_turn_judge_score": 49.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 49.00000000000001,
        "metrics": {
         "second_turn_judge_score": 49.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: humanities category."
       }
      ],
      "desc": "MT-Bench: multi-turn dialogue benchmark, LLM-judged on a 1-10 scale (shown as %)."
     }
    ],
    "ifeval": [
     {
      "name": "ifeval",
      "value": 24.880000000000003,
      "metrics": {
       "prompt_level_strict": 18.11,
       "inst_level_strict": 31.65,
       "prompt_level_loose": 20.89,
       "inst_level_loose": 34.53
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 18.11,
        "metrics": {
         "Prompt-level strict": 18.11
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 31.65,
        "metrics": {
         "Instruction-level strict": 31.65
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 20.89,
        "metrics": {
         "Prompt-level loose": 20.89
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 34.53,
        "metrics": {
         "Instruction-level loose": 34.53
        },
        "children": [],
        "desc": "IFEval: instruction-level loose accuracy."
       }
      ],
      "desc": "IFEval: instruction-following with verifiable constraints (e.g. 'write at least 100 words')."
     }
    ],
    "tools": [
     {
      "name": "bfcl_v3",
      "value": 26.76,
      "metrics": {
       "accuracy": 26.76
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 0.0,
        "metrics": {
         "accuracy": 0.0
        },
        "children": [
         {
          "name": "live_simple",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 0.0,
        "metrics": {
         "accuracy": 0.0
        },
        "children": [
         {
          "name": "simple",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 0.0,
        "metrics": {
         "accuracy": 0.0
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 98.42,
        "metrics": {
         "accuracy": 98.42
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 100.0,
          "metrics": {
           "accuracy": 100.0
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 100.0,
          "metrics": {
           "accuracy": 100.0
          },
          "children": [],
          "desc": "BFCL: live irrelevance detection."
         }
        ],
        "desc": "BFCL relevance detection: judging whether a tool call is relevant to the user query."
       }
      ],
      "desc": "BFCL v3 (Berkeley Function Calling Leaderboard): function/tool-calling accuracy."
     }
    ]
   }
  }
 ],
 "skipped": []
};
