window.REPORT_DATA = {
 "generated_at": "2026-12-17 22:00:37",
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
   "id": "unsloth__gemma-3-1b-it-GGUF__Q4_K_M",
   "name": "gemma-3-1b-it-GGUF",
   "generated_at": "2026-12-16T16:31:55",
   "groups": {
    "general": 46.08871410396885,
    "chat": 75.909,
    "ifeval": 59.195,
    "tools": 25.979999999999997
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 37.62798634812287,
      "metrics": {
       "acc,none": 36.604095563139936,
       "acc_norm,none": 37.62798634812287
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 43.059999999999995,
      "metrics": {
       "accuracy": 43.059999999999995
      },
      "children": [
       {
        "name": "main",
        "value": 43.059999999999995,
        "metrics": {
         "accuracy": 43.059999999999995
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 57.090221071499705,
      "metrics": {
       "acc,none": 43.01931886078471,
       "acc_norm,none": 57.090221071499705
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 40.26266416510319,
      "metrics": {
       "acc,none": 40.26266416510319
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 32.10148924434639,
        "metrics": {
         "acc,none": 32.10148924434639
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 26.96629213483146,
          "metrics": {
           "acc,none": 26.96629213483146
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 37.37373737373738,
          "metrics": {
           "acc,none": 37.37373737373738
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 36.17021276595745,
          "metrics": {
           "acc,none": 36.17021276595745
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 32.6530612244898,
          "metrics": {
           "acc,none": 32.6530612244898
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 41.333333333333336,
          "metrics": {
           "acc,none": 41.333333333333336
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 28.865979381443296,
          "metrics": {
           "acc,none": 28.865979381443296
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 23.232323232323232,
          "metrics": {
           "acc,none": 23.232323232323232
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 22.0,
          "metrics": {
           "acc,none": 22.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 53.608247422680414,
          "metrics": {
           "acc,none": 53.608247422680414
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 39.130434782608695,
          "metrics": {
           "acc,none": 39.130434782608695
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 44.89795918367347,
          "metrics": {
           "acc,none": 44.89795918367347
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 23.711340206185564,
          "metrics": {
           "acc,none": 23.711340206185564
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 44.21052631578947,
          "metrics": {
           "acc,none": 44.21052631578947
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 30.303030303030305,
          "metrics": {
           "acc,none": 30.303030303030305
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 32.0,
          "metrics": {
           "acc,none": 32.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 20.0,
          "metrics": {
           "acc,none": 20.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 25.773195876288657,
          "metrics": {
           "acc,none": 25.773195876288657
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 13.26530612244898,
          "metrics": {
           "acc,none": 13.26530612244898
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 38.20224719101123,
          "metrics": {
           "acc,none": 38.20224719101123
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 45.26678141135972,
        "metrics": {
         "acc,none": 45.26678141135972
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 45.88235294117647,
          "metrics": {
           "acc,none": 45.88235294117647
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 47.474747474747474,
          "metrics": {
           "acc,none": 47.474747474747474
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 36.7816091954023,
          "metrics": {
           "acc,none": 36.7816091954023
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 32.95454545454545,
          "metrics": {
           "acc,none": 32.95454545454545
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 49.42528735632184,
          "metrics": {
           "acc,none": 49.42528735632184
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 57.57575757575758,
          "metrics": {
           "acc,none": 57.57575757575758
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 68.75,
          "metrics": {
           "acc,none": 68.75
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 42.0,
          "metrics": {
           "acc,none": 42.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 53.333333333333336,
          "metrics": {
           "acc,none": 53.333333333333336
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 47.42268041237113,
          "metrics": {
           "acc,none": 47.42268041237113
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 31.521739130434785,
          "metrics": {
           "acc,none": 31.521739130434785
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 26.262626262626267,
          "metrics": {
           "acc,none": 26.262626262626267
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 51.162790697674424,
          "metrics": {
           "acc,none": 51.162790697674424
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 45.42284219703575,
        "metrics": {
         "acc,none": 45.42284219703575
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 19.587628865979383,
          "metrics": {
           "acc,none": 19.587628865979383
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 34.02061855670103,
          "metrics": {
           "acc,none": 34.02061855670103
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 40.816326530612244,
          "metrics": {
           "acc,none": 40.816326530612244
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 45.83333333333333,
          "metrics": {
           "acc,none": 45.83333333333333
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 44.44444444444444,
          "metrics": {
           "acc,none": 44.44444444444444
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 47.91666666666667,
          "metrics": {
           "acc,none": 47.91666666666667
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 52.74725274725275,
          "metrics": {
           "acc,none": 52.74725274725275
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 46.808510638297875,
          "metrics": {
           "acc,none": 46.808510638297875
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 56.12244897959183,
          "metrics": {
           "acc,none": 56.12244897959183
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 56.56565656565656,
          "metrics": {
           "acc,none": 56.56565656565656
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 42.79801324503311,
        "metrics": {
         "acc,none": 42.79801324503311
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 34.48275862068966,
          "metrics": {
           "acc,none": 34.48275862068966
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 45.05494505494506,
          "metrics": {
           "acc,none": 45.05494505494506
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 45.0,
          "metrics": {
           "acc,none": 45.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 42.42424242424242,
          "metrics": {
           "acc,none": 42.42424242424242
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 57.89473684210527,
          "metrics": {
           "acc,none": 57.89473684210527
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 50.505050505050505,
          "metrics": {
           "acc,none": 50.505050505050505
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 41.891891891891895,
          "metrics": {
           "acc,none": 41.891891891891895
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 48.95833333333333,
          "metrics": {
           "acc,none": 48.95833333333333
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 18.556701030927837,
          "metrics": {
           "acc,none": 18.556701030927837
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 41.57303370786517,
          "metrics": {
           "acc,none": 41.57303370786517
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 46.0,
          "metrics": {
           "acc,none": 46.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 25.609756097560975,
          "metrics": {
           "acc,none": 25.609756097560975
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 54.54545454545454,
          "metrics": {
           "acc,none": 54.54545454545454
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 39.61217073443069,
      "metrics": {
       "acc,none": 39.61217073443069
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 58.879242304656664,
      "metrics": {
       "acc,none": 58.879242304656664
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 75.909,
      "metrics": {
       "judge_score": 75.909,
       "first_turn_judge_score": 77.662,
       "second_turn_judge_score": 74.156
      },
      "children": [
       {
        "name": "writing",
        "value": 79.0,
        "metrics": {
         "second_turn_judge_score": 79.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 64.0,
        "metrics": {
         "second_turn_judge_score": 64.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 70.0,
        "metrics": {
         "second_turn_judge_score": 70.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 73.0,
        "metrics": {
         "second_turn_judge_score": 73.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 53.333000000000006,
        "metrics": {
         "second_turn_judge_score": 53.333000000000006
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 86.99999999999999,
        "metrics": {
         "second_turn_judge_score": 86.99999999999999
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
      "value": 59.195,
      "metrics": {
       "prompt_level_strict": 52.68000000000001,
       "inst_level_strict": 65.71000000000001,
       "prompt_level_loose": 57.67,
       "inst_level_loose": 70.14
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 52.68000000000001,
        "metrics": {
         "Prompt-level strict": 52.68000000000001
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 65.71000000000001,
        "metrics": {
         "Instruction-level strict": 65.71000000000001
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 57.67,
        "metrics": {
         "Prompt-level loose": 57.67
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 70.14,
        "metrics": {
         "Instruction-level loose": 70.14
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
      "value": 25.979999999999997,
      "metrics": {
       "accuracy": 25.979999999999997
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 6.81,
        "metrics": {
         "accuracy": 6.81
        },
        "children": [
         {
          "name": "live_simple",
          "value": 11.24,
          "metrics": {
           "accuracy": 11.24
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 5.89,
          "metrics": {
           "accuracy": 5.89
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 6.25,
          "metrics": {
           "accuracy": 6.25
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
        "value": 14.87,
        "metrics": {
         "accuracy": 14.87
        },
        "children": [
         {
          "name": "simple",
          "value": 32.5,
          "metrics": {
           "accuracy": 32.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 15.0,
          "metrics": {
           "accuracy": 15.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 2.0,
          "metrics": {
           "accuracy": 2.0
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
          "value": 14.000000000000002,
          "metrics": {
           "accuracy": 14.000000000000002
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
        "value": 78.28,
        "metrics": {
         "accuracy": 78.28
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 54.169999999999995,
          "metrics": {
           "accuracy": 54.169999999999995
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 50.0,
          "metrics": {
           "accuracy": 50.0
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 85.44,
          "metrics": {
           "accuracy": 85.44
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
   "id": "unsloth__gemma-3-270m-it-qat-GGUF__Q4_K_M",
   "name": "gemma-3-270m-it-qat-GGUF",
   "generated_at": "2026-12-16T18:38:49",
   "groups": {
    "general": 30.932040416696278,
    "chat": 44.550999999999995,
    "ifeval": 23.98,
    "tools": 30.070000000000004
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 27.303754266211605,
      "metrics": {
       "acc,none": 24.14675767918089,
       "acc_norm,none": 27.303754266211605
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 0.15,
      "metrics": {
       "accuracy": 0.15
      },
      "children": [
       {
        "name": "main",
        "value": 0.15,
        "metrics": {
         "accuracy": 0.15
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 38.19956184027086,
      "metrics": {
       "acc,none": 32.63294164509062,
       "acc_norm,none": 38.19956184027086
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 25.25328330206379,
      "metrics": {
       "acc,none": 25.25328330206379
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 24.379481522338665,
        "metrics": {
         "acc,none": 24.379481522338665
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 23.595505617977526,
          "metrics": {
           "acc,none": 23.595505617977526
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 40.4040404040404,
          "metrics": {
           "acc,none": 40.4040404040404
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 27.659574468085108,
          "metrics": {
           "acc,none": 27.659574468085108
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 23.46938775510204,
          "metrics": {
           "acc,none": 23.46938775510204
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 14.666666666666666,
          "metrics": {
           "acc,none": 14.666666666666666
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 31.958762886597935,
          "metrics": {
           "acc,none": 31.958762886597935
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 21.21212121212121,
          "metrics": {
           "acc,none": 21.21212121212121
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 13.0,
          "metrics": {
           "acc,none": 13.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 26.804123711340207,
          "metrics": {
           "acc,none": 26.804123711340207
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 30.434782608695656,
          "metrics": {
           "acc,none": 30.434782608695656
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 21.428571428571427,
          "metrics": {
           "acc,none": 21.428571428571427
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 22.68041237113402,
          "metrics": {
           "acc,none": 22.68041237113402
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 22.105263157894736,
          "metrics": {
           "acc,none": 22.105263157894736
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 23.232323232323232,
          "metrics": {
           "acc,none": 23.232323232323232
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 28.000000000000004,
          "metrics": {
           "acc,none": 28.000000000000004
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 24.0,
          "metrics": {
           "acc,none": 24.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 23.711340206185564,
          "metrics": {
           "acc,none": 23.711340206185564
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 16.3265306122449,
          "metrics": {
           "acc,none": 16.3265306122449
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 26.96629213483146,
          "metrics": {
           "acc,none": 26.96629213483146
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 24.268502581755595,
        "metrics": {
         "acc,none": 24.268502581755595
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 25.882352941176475,
          "metrics": {
           "acc,none": 25.882352941176475
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 20.2020202020202,
          "metrics": {
           "acc,none": 20.2020202020202
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 22.988505747126435,
          "metrics": {
           "acc,none": 22.988505747126435
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 17.045454545454543,
          "metrics": {
           "acc,none": 17.045454545454543
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 21.839080459770116,
          "metrics": {
           "acc,none": 21.839080459770116
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 21.21212121212121,
          "metrics": {
           "acc,none": 21.21212121212121
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 35.41666666666667,
          "metrics": {
           "acc,none": 35.41666666666667
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 27.0,
          "metrics": {
           "acc,none": 27.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 30.0,
          "metrics": {
           "acc,none": 30.0
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 29.896907216494846,
          "metrics": {
           "acc,none": 29.896907216494846
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 22.82608695652174,
          "metrics": {
           "acc,none": 22.82608695652174
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 18.181818181818183,
          "metrics": {
           "acc,none": 18.181818181818183
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 20.930232558139537,
          "metrics": {
           "acc,none": 20.930232558139537
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 22.842197035745425,
        "metrics": {
         "acc,none": 22.842197035745425
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 16.49484536082474,
          "metrics": {
           "acc,none": 16.49484536082474
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 24.0,
          "metrics": {
           "acc,none": 24.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 17.0,
          "metrics": {
           "acc,none": 17.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 23.711340206185564,
          "metrics": {
           "acc,none": 23.711340206185564
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 23.46938775510204,
          "metrics": {
           "acc,none": 23.46938775510204
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 29.166666666666668,
          "metrics": {
           "acc,none": 29.166666666666668
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 19.753086419753085,
          "metrics": {
           "acc,none": 19.753086419753085
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 30.208333333333332,
          "metrics": {
           "acc,none": 30.208333333333332
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 17.582417582417584,
          "metrics": {
           "acc,none": 17.582417582417584
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 25.53191489361702,
          "metrics": {
           "acc,none": 25.53191489361702
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 18.367346938775512,
          "metrics": {
           "acc,none": 18.367346938775512
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 28.28282828282828,
          "metrics": {
           "acc,none": 28.28282828282828
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 29.80132450331126,
        "metrics": {
         "acc,none": 29.80132450331126
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 17.24137931034483,
          "metrics": {
           "acc,none": 17.24137931034483
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 25.274725274725274,
          "metrics": {
           "acc,none": 25.274725274725274
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 32.0,
          "metrics": {
           "acc,none": 32.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 32.323232323232325,
          "metrics": {
           "acc,none": 32.323232323232325
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 43.15789473684211,
          "metrics": {
           "acc,none": 43.15789473684211
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 31.313131313131315,
          "metrics": {
           "acc,none": 31.313131313131315
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 25.675675675675674,
          "metrics": {
           "acc,none": 25.675675675675674
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 31.25,
          "metrics": {
           "acc,none": 31.25
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 30.927835051546392,
          "metrics": {
           "acc,none": 30.927835051546392
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 33.70786516853933,
          "metrics": {
           "acc,none": 33.70786516853933
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 25.0,
          "metrics": {
           "acc,none": 25.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 34.146341463414636,
          "metrics": {
           "acc,none": 34.146341463414636
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 24.242424242424242,
          "metrics": {
           "acc,none": 24.242424242424242
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 40.85770307584609,
      "metrics": {
       "acc,none": 40.85770307584609
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 53.82794001578532,
      "metrics": {
       "acc,none": 53.82794001578532
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 44.550999999999995,
      "metrics": {
       "judge_score": 44.550999999999995,
       "first_turn_judge_score": 44.87199999999999,
       "second_turn_judge_score": 44.230999999999995
      },
      "children": [
       {
        "name": "writing",
        "value": 50.0,
        "metrics": {
         "second_turn_judge_score": 50.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 40.0,
        "metrics": {
         "second_turn_judge_score": 40.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 49.00000000000001,
        "metrics": {
         "second_turn_judge_score": 49.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 28.889,
        "metrics": {
         "second_turn_judge_score": 28.889
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 34.0,
        "metrics": {
         "second_turn_judge_score": 34.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 38.889,
        "metrics": {
         "second_turn_judge_score": 38.889
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 48.0,
        "metrics": {
         "second_turn_judge_score": 48.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 63.0,
        "metrics": {
         "second_turn_judge_score": 63.0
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
      "value": 23.98,
      "metrics": {
       "prompt_level_strict": 17.740000000000002,
       "inst_level_strict": 30.220000000000002,
       "prompt_level_loose": 18.3,
       "inst_level_loose": 30.7
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 17.740000000000002,
        "metrics": {
         "Prompt-level strict": 17.740000000000002
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 30.220000000000002,
        "metrics": {
         "Instruction-level strict": 30.220000000000002
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 18.3,
        "metrics": {
         "Prompt-level loose": 18.3
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 30.7,
        "metrics": {
         "Instruction-level loose": 30.7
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
      "value": 30.070000000000004,
      "metrics": {
       "accuracy": 30.070000000000004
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
  },
  {
   "id": "unsloth__gemma-3-4b-it-qat-GGUF__Q4_K_M",
   "name": "gemma-3-4b-it-qat-GGUF",
   "generated_at": "2026-12-16T15:34:42",
   "groups": {
    "general": 64.78349421236696,
    "chat": 82.628,
    "ifeval": 77.16,
    "tools": 41.64
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 55.034129692832764,
      "metrics": {
       "acc,none": 51.27986348122867,
       "acc_norm,none": 55.034129692832764
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 80.89,
      "metrics": {
       "accuracy": 80.89
      },
      "children": [
       {
        "name": "main",
        "value": 80.89,
        "metrics": {
         "accuracy": 80.89
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 73.61083449512049,
      "metrics": {
       "acc,none": 55.467038438558056,
       "acc_norm,none": 73.61083449512049
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 60.431519699812384,
      "metrics": {
       "acc,none": 60.431519699812384
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 50.91009376723662,
        "metrics": {
         "acc,none": 50.91009376723662
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 38.20224719101123,
          "metrics": {
           "acc,none": 38.20224719101123
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 57.57575757575758,
          "metrics": {
           "acc,none": 57.57575757575758
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 65.95744680851064,
          "metrics": {
           "acc,none": 65.95744680851064
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 67.3469387755102,
          "metrics": {
           "acc,none": 67.3469387755102
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 45.33333333333333,
          "metrics": {
           "acc,none": 45.33333333333333
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 47.42268041237113,
          "metrics": {
           "acc,none": 47.42268041237113
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 36.36363636363637,
          "metrics": {
           "acc,none": 36.36363636363637
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 39.0,
          "metrics": {
           "acc,none": 39.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 65.97938144329896,
          "metrics": {
           "acc,none": 65.97938144329896
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 58.16326530612245,
          "metrics": {
           "acc,none": 58.16326530612245
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 41.23711340206185,
          "metrics": {
           "acc,none": 41.23711340206185
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 74.73684210526315,
          "metrics": {
           "acc,none": 74.73684210526315
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 51.515151515151516,
          "metrics": {
           "acc,none": 51.515151515151516
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 70.0,
          "metrics": {
           "acc,none": 70.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 39.0,
          "metrics": {
           "acc,none": 39.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 39.175257731958766,
          "metrics": {
           "acc,none": 39.175257731958766
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 38.775510204081634,
          "metrics": {
           "acc,none": 38.775510204081634
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 39.325842696629216,
          "metrics": {
           "acc,none": 39.325842696629216
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 64.45783132530121,
        "metrics": {
         "acc,none": 64.45783132530121
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 71.76470588235294,
          "metrics": {
           "acc,none": 71.76470588235294
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 67.67676767676768,
          "metrics": {
           "acc,none": 67.67676767676768
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 62.06896551724138,
          "metrics": {
           "acc,none": 62.06896551724138
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 31.818181818181817,
          "metrics": {
           "acc,none": 31.818181818181817
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 67.81609195402298,
          "metrics": {
           "acc,none": 67.81609195402298
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 71.71717171717171,
          "metrics": {
           "acc,none": 71.71717171717171
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 90.625,
          "metrics": {
           "acc,none": 90.625
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 63.0,
          "metrics": {
           "acc,none": 63.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 78.88888888888889,
          "metrics": {
           "acc,none": 78.88888888888889
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 69.0721649484536,
          "metrics": {
           "acc,none": 69.0721649484536
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 36.95652173913043,
          "metrics": {
           "acc,none": 36.95652173913043
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 52.52525252525253,
          "metrics": {
           "acc,none": 52.52525252525253
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 81.3953488372093,
          "metrics": {
           "acc,none": 81.3953488372093
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 67.82911944202267,
        "metrics": {
         "acc,none": 67.82911944202267
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 40.20618556701031,
          "metrics": {
           "acc,none": 40.20618556701031
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 70.0,
          "metrics": {
           "acc,none": 70.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 77.0,
          "metrics": {
           "acc,none": 77.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 58.76288659793815,
          "metrics": {
           "acc,none": 58.76288659793815
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 74.48979591836735,
          "metrics": {
           "acc,none": 74.48979591836735
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 73.95833333333334,
          "metrics": {
           "acc,none": 73.95833333333334
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 69.1358024691358,
          "metrics": {
           "acc,none": 69.1358024691358
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 58.333333333333336,
          "metrics": {
           "acc,none": 58.333333333333336
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 65.93406593406593,
          "metrics": {
           "acc,none": 65.93406593406593
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 63.829787234042556,
          "metrics": {
           "acc,none": 63.829787234042556
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 78.57142857142857,
          "metrics": {
           "acc,none": 78.57142857142857
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 82.82828282828282,
          "metrics": {
           "acc,none": 82.82828282828282
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 63.824503311258276,
        "metrics": {
         "acc,none": 63.824503311258276
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 34.48275862068966,
          "metrics": {
           "acc,none": 34.48275862068966
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 80.21978021978022,
          "metrics": {
           "acc,none": 80.21978021978022
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 77.0,
          "metrics": {
           "acc,none": 77.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 79.7979797979798,
          "metrics": {
           "acc,none": 79.7979797979798
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 78.94736842105263,
          "metrics": {
           "acc,none": 78.94736842105263
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 70.70707070707071,
          "metrics": {
           "acc,none": 70.70707070707071
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 81.08108108108108,
          "metrics": {
           "acc,none": 81.08108108108108
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 65.625,
          "metrics": {
           "acc,none": 65.625
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 20.618556701030926,
          "metrics": {
           "acc,none": 20.618556701030926
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 57.30337078651685,
          "metrics": {
           "acc,none": 57.30337078651685
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 66.0,
          "metrics": {
           "acc,none": 66.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 37.80487804878049,
          "metrics": {
           "acc,none": 37.80487804878049
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 76.76767676767676,
          "metrics": {
           "acc,none": 76.76767676767676
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 49.51585470924586,
      "metrics": {
       "acc,none": 49.51585470924586
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 69.21862667719022,
      "metrics": {
       "acc,none": 69.21862667719022
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 82.628,
      "metrics": {
       "judge_score": 82.628,
       "first_turn_judge_score": 83.59,
       "second_turn_judge_score": 81.667
      },
      "children": [
       {
        "name": "writing",
        "value": 82.0,
        "metrics": {
         "second_turn_judge_score": 82.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 83.0,
        "metrics": {
         "second_turn_judge_score": 83.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 76.0,
        "metrics": {
         "second_turn_judge_score": 76.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 86.0,
        "metrics": {
         "second_turn_judge_score": 86.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 70.0,
        "metrics": {
         "second_turn_judge_score": 70.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 86.99999999999999,
        "metrics": {
         "second_turn_judge_score": 86.99999999999999
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 86.99999999999999,
        "metrics": {
         "second_turn_judge_score": 86.99999999999999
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
      "value": 77.16,
      "metrics": {
       "prompt_level_strict": 73.33,
       "inst_level_strict": 80.99,
       "prompt_level_loose": 78.33,
       "inst_level_loose": 85.32
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 73.33,
        "metrics": {
         "Prompt-level strict": 73.33
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 80.99,
        "metrics": {
         "Instruction-level strict": 80.99
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 78.33,
        "metrics": {
         "Prompt-level loose": 78.33
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 85.32,
        "metrics": {
         "Instruction-level loose": 85.32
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
      "value": 41.64,
      "metrics": {
       "accuracy": 41.64
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 50.11,
        "metrics": {
         "accuracy": 50.11
        },
        "children": [
         {
          "name": "live_simple",
          "value": 48.449999999999996,
          "metrics": {
           "accuracy": 48.449999999999996
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 51.66,
          "metrics": {
           "accuracy": 51.66
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 31.25,
          "metrics": {
           "accuracy": 31.25
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 12.5,
          "metrics": {
           "accuracy": 12.5
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 33.650000000000006,
        "metrics": {
         "accuracy": 33.650000000000006
        },
        "children": [
         {
          "name": "simple",
          "value": 52.5,
          "metrics": {
           "accuracy": 52.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 35.5,
          "metrics": {
           "accuracy": 35.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 26.0,
          "metrics": {
           "accuracy": 26.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 11.5,
          "metrics": {
           "accuracy": 11.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 3.0,
          "metrics": {
           "accuracy": 3.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 56.00000000000001,
          "metrics": {
           "accuracy": 56.00000000000001
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 2.91,
        "metrics": {
         "accuracy": 2.91
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 2.73,
          "metrics": {
           "accuracy": 2.73
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 4.89,
          "metrics": {
           "accuracy": 4.89
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 1.6099999999999999,
          "metrics": {
           "accuracy": 1.6099999999999999
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 2.3800000000000003,
          "metrics": {
           "accuracy": 2.3800000000000003
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 64.21,
        "metrics": {
         "accuracy": 64.21
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 68.75,
          "metrics": {
           "accuracy": 68.75
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 72.22,
          "metrics": {
           "accuracy": 72.22
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 62.8,
          "metrics": {
           "accuracy": 62.8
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
   "id": "unsloth__gemma-4-E2B-it-qat-GGUF__UD-Q4_K_XL",
   "name": "gemma-4-E2B-it-qat-GGUF",
   "generated_at": "2026-12-17T20:58:09",
   "groups": {
    "general": 47.05335317784873,
    "chat": 84.61000000000001,
    "ifeval": 81.42,
    "tools": 65.71000000000001
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 24.658703071672356,
      "metrics": {
       "acc,none": 21.245733788395903,
       "acc_norm,none": 24.658703071672356
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 89.01,
      "metrics": {
       "accuracy": 89.01
      },
      "children": [
       {
        "name": "main",
        "value": 89.01,
        "metrics": {
         "accuracy": 89.01
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 33.59888468432583,
      "metrics": {
       "acc,none": 29.45628360884286,
       "acc_norm,none": 33.59888468432583
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 32.75797373358349,
      "metrics": {
       "acc,none": 32.75797373358349
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 28.84721456150028,
        "metrics": {
         "acc,none": 28.84721456150028
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 19.101123595505616,
          "metrics": {
           "acc,none": 19.101123595505616
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 26.262626262626267,
          "metrics": {
           "acc,none": 26.262626262626267
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 30.851063829787233,
          "metrics": {
           "acc,none": 30.851063829787233
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 28.57142857142857,
          "metrics": {
           "acc,none": 28.57142857142857
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 44.0,
          "metrics": {
           "acc,none": 44.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 29.896907216494846,
          "metrics": {
           "acc,none": 29.896907216494846
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 28.28282828282828,
          "metrics": {
           "acc,none": 28.28282828282828
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 32.0,
          "metrics": {
           "acc,none": 32.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 25.773195876288657,
          "metrics": {
           "acc,none": 25.773195876288657
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 20.652173913043477,
          "metrics": {
           "acc,none": 20.652173913043477
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 28.57142857142857,
          "metrics": {
           "acc,none": 28.57142857142857
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 31.958762886597935,
          "metrics": {
           "acc,none": 31.958762886597935
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 30.526315789473685,
          "metrics": {
           "acc,none": 30.526315789473685
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 32.323232323232325,
          "metrics": {
           "acc,none": 32.323232323232325
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 26.0,
          "metrics": {
           "acc,none": 26.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 27.0,
          "metrics": {
           "acc,none": 27.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 34.02061855670103,
          "metrics": {
           "acc,none": 34.02061855670103
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 25.510204081632654,
          "metrics": {
           "acc,none": 25.510204081632654
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 29.213483146067414,
          "metrics": {
           "acc,none": 29.213483146067414
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 32.44406196213425,
        "metrics": {
         "acc,none": 32.44406196213425
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 29.411764705882355,
          "metrics": {
           "acc,none": 29.411764705882355
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 37.37373737373738,
          "metrics": {
           "acc,none": 37.37373737373738
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 41.37931034482759,
          "metrics": {
           "acc,none": 41.37931034482759
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 23.863636363636363,
          "metrics": {
           "acc,none": 23.863636363636363
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 31.03448275862069,
          "metrics": {
           "acc,none": 31.03448275862069
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 36.36363636363637,
          "metrics": {
           "acc,none": 36.36363636363637
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 29.166666666666668,
          "metrics": {
           "acc,none": 29.166666666666668
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 38.0,
          "metrics": {
           "acc,none": 38.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 23.333333333333332,
          "metrics": {
           "acc,none": 23.333333333333332
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 42.2680412371134,
          "metrics": {
           "acc,none": 42.2680412371134
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 28.26086956521739,
          "metrics": {
           "acc,none": 28.26086956521739
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 29.292929292929294,
          "metrics": {
           "acc,none": 29.292929292929294
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 27.906976744186046,
          "metrics": {
           "acc,none": 27.906976744186046
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 35.65823888404533,
        "metrics": {
         "acc,none": 35.65823888404533
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 27.835051546391753,
          "metrics": {
           "acc,none": 27.835051546391753
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 24.0,
          "metrics": {
           "acc,none": 24.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 40.0,
          "metrics": {
           "acc,none": 40.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 35.051546391752574,
          "metrics": {
           "acc,none": 35.051546391752574
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 35.714285714285715,
          "metrics": {
           "acc,none": 35.714285714285715
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 35.41666666666667,
          "metrics": {
           "acc,none": 35.41666666666667
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 35.80246913580247,
          "metrics": {
           "acc,none": 35.80246913580247
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 36.45833333333333,
          "metrics": {
           "acc,none": 36.45833333333333
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 34.065934065934066,
          "metrics": {
           "acc,none": 34.065934065934066
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 41.48936170212766,
          "metrics": {
           "acc,none": 41.48936170212766
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 41.83673469387755,
          "metrics": {
           "acc,none": 41.83673469387755
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 40.4040404040404,
          "metrics": {
           "acc,none": 40.4040404040404
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 36.175496688741724,
        "metrics": {
         "acc,none": 36.175496688741724
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 34.48275862068966,
          "metrics": {
           "acc,none": 34.48275862068966
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 58.24175824175825,
          "metrics": {
           "acc,none": 58.24175824175825
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 55.00000000000001,
          "metrics": {
           "acc,none": 55.00000000000001
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 57.57575757575758,
          "metrics": {
           "acc,none": 57.57575757575758
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 37.89473684210527,
          "metrics": {
           "acc,none": 37.89473684210527
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 39.39393939393939,
          "metrics": {
           "acc,none": 39.39393939393939
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 20.27027027027027,
          "metrics": {
           "acc,none": 20.27027027027027
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 32.29166666666667,
          "metrics": {
           "acc,none": 32.29166666666667
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 23.711340206185564,
          "metrics": {
           "acc,none": 23.711340206185564
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 33.70786516853933,
          "metrics": {
           "acc,none": 33.70786516853933
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 28.000000000000004,
          "metrics": {
           "acc,none": 28.000000000000004
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 19.51219512195122,
          "metrics": {
           "acc,none": 19.51219512195122
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 24.242424242424242,
          "metrics": {
           "acc,none": 24.242424242424242
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 50.597635714843,
      "metrics": {
       "acc,none": 50.597635714843
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 51.69692186266772,
      "metrics": {
       "acc,none": 51.69692186266772
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 84.61000000000001,
      "metrics": {
       "judge_score": 84.61000000000001,
       "first_turn_judge_score": 84.80499999999999,
       "second_turn_judge_score": 84.416
      },
      "children": [
       {
        "name": "writing",
        "value": 82.0,
        "metrics": {
         "second_turn_judge_score": 82.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 84.444,
        "metrics": {
         "second_turn_judge_score": 84.444
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 78.75,
        "metrics": {
         "second_turn_judge_score": 78.75
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 86.0,
        "metrics": {
         "second_turn_judge_score": 86.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 89.0,
        "metrics": {
         "second_turn_judge_score": 89.0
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
      "value": 81.42,
      "metrics": {
       "prompt_level_strict": 78.19,
       "inst_level_strict": 84.65,
       "prompt_level_loose": 79.85,
       "inst_level_loose": 86.57000000000001
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 78.19,
        "metrics": {
         "Prompt-level strict": 78.19
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 84.65,
        "metrics": {
         "Instruction-level strict": 84.65
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 79.85,
        "metrics": {
         "Prompt-level loose": 79.85
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 86.57000000000001,
        "metrics": {
         "Instruction-level loose": 86.57000000000001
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
      "value": 65.71000000000001,
      "metrics": {
       "accuracy": 65.71000000000001
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 67.06,
        "metrics": {
         "accuracy": 67.06
        },
        "children": [
         {
          "name": "live_simple",
          "value": 74.03,
          "metrics": {
           "accuracy": 74.03
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 65.24,
          "metrics": {
           "accuracy": 65.24
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 75.0,
          "metrics": {
           "accuracy": 75.0
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 84.43,
        "metrics": {
         "accuracy": 84.43
        },
        "children": [
         {
          "name": "simple",
          "value": 92.5,
          "metrics": {
           "accuracy": 92.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 91.0,
          "metrics": {
           "accuracy": 91.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 85.5,
          "metrics": {
           "accuracy": 85.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 81.5,
          "metrics": {
           "accuracy": 81.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 57.99999999999999,
          "metrics": {
           "accuracy": 57.99999999999999
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 54.0,
          "metrics": {
           "accuracy": 54.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 6.0,
        "metrics": {
         "accuracy": 6.0
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 8.5,
          "metrics": {
           "accuracy": 8.5
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 1.0,
          "metrics": {
           "accuracy": 1.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 6.0,
          "metrics": {
           "accuracy": 6.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 8.5,
          "metrics": {
           "accuracy": 8.5
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 87.11,
        "metrics": {
         "accuracy": 87.11
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 82.5,
          "metrics": {
           "accuracy": 82.5
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 44.440000000000005,
          "metrics": {
           "accuracy": 44.440000000000005
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 89.23,
          "metrics": {
           "accuracy": 89.23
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
   "id": "unsloth__gemma-4-E4B-it-qat-GGUF__UD-Q4_K_XL",
   "name": "gemma-4-E4B-it-qat-GGUF",
   "generated_at": "2026-12-17T19:42:37",
   "groups": {
    "general": 49.012084964757,
    "chat": 83.59,
    "ifeval": 84.65,
    "tools": 66.79
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 25.341296928327644,
      "metrics": {
       "acc,none": 21.07508532423208,
       "acc_norm,none": 25.341296928327644
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 93.4,
      "metrics": {
       "accuracy": 93.4
      },
      "children": [
       {
        "name": "main",
        "value": 93.4,
        "metrics": {
         "accuracy": 93.4
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 35.261900019916354,
      "metrics": {
       "acc,none": 30.73093009360685,
       "acc_norm,none": 35.261900019916354
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 42.06378986866792,
      "metrics": {
       "acc,none": 42.06378986866792
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 37.120794263651405,
        "metrics": {
         "acc,none": 37.120794263651405
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 31.46067415730337,
          "metrics": {
           "acc,none": 31.46067415730337
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 34.34343434343434,
          "metrics": {
           "acc,none": 34.34343434343434
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 37.234042553191486,
          "metrics": {
           "acc,none": 37.234042553191486
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 45.91836734693878,
          "metrics": {
           "acc,none": 45.91836734693878
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 30.666666666666664,
          "metrics": {
           "acc,none": 30.666666666666664
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 36.08247422680412,
          "metrics": {
           "acc,none": 36.08247422680412
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 26.262626262626267,
          "metrics": {
           "acc,none": 26.262626262626267
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 26.0,
          "metrics": {
           "acc,none": 26.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 46.391752577319586,
          "metrics": {
           "acc,none": 46.391752577319586
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 39.130434782608695,
          "metrics": {
           "acc,none": 39.130434782608695
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 37.755102040816325,
          "metrics": {
           "acc,none": 37.755102040816325
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 37.11340206185567,
          "metrics": {
           "acc,none": 37.11340206185567
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 49.473684210526315,
          "metrics": {
           "acc,none": 49.473684210526315
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 28.28282828282828,
          "metrics": {
           "acc,none": 28.28282828282828
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 52.0,
          "metrics": {
           "acc,none": 52.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 28.000000000000004,
          "metrics": {
           "acc,none": 28.000000000000004
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 32.98969072164948,
          "metrics": {
           "acc,none": 32.98969072164948
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 42.857142857142854,
          "metrics": {
           "acc,none": 42.857142857142854
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 42.69662921348314,
          "metrics": {
           "acc,none": 42.69662921348314
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 41.049913941480206,
        "metrics": {
         "acc,none": 41.049913941480206
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 48.23529411764706,
          "metrics": {
           "acc,none": 48.23529411764706
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 41.41414141414141,
          "metrics": {
           "acc,none": 41.41414141414141
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 39.08045977011494,
          "metrics": {
           "acc,none": 39.08045977011494
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 26.136363636363637,
          "metrics": {
           "acc,none": 26.136363636363637
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 42.5287356321839,
          "metrics": {
           "acc,none": 42.5287356321839
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 37.37373737373738,
          "metrics": {
           "acc,none": 37.37373737373738
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 57.291666666666664,
          "metrics": {
           "acc,none": 57.291666666666664
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 49.0,
          "metrics": {
           "acc,none": 49.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 35.55555555555556,
          "metrics": {
           "acc,none": 35.55555555555556
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 55.670103092783506,
          "metrics": {
           "acc,none": 55.670103092783506
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 26.08695652173913,
          "metrics": {
           "acc,none": 26.08695652173913
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 30.303030303030305,
          "metrics": {
           "acc,none": 30.303030303030305
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 46.51162790697674,
          "metrics": {
           "acc,none": 46.51162790697674
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 43.33042720139495,
        "metrics": {
         "acc,none": 43.33042720139495
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 35.051546391752574,
          "metrics": {
           "acc,none": 35.051546391752574
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 42.0,
          "metrics": {
           "acc,none": 42.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 37.0,
          "metrics": {
           "acc,none": 37.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 32.98969072164948,
          "metrics": {
           "acc,none": 32.98969072164948
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 52.04081632653062,
          "metrics": {
           "acc,none": 52.04081632653062
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 40.625,
          "metrics": {
           "acc,none": 40.625
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 46.913580246913575,
          "metrics": {
           "acc,none": 46.913580246913575
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 42.70833333333333,
          "metrics": {
           "acc,none": 42.70833333333333
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 34.065934065934066,
          "metrics": {
           "acc,none": 34.065934065934066
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 45.744680851063826,
          "metrics": {
           "acc,none": 45.744680851063826
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 44.89795918367347,
          "metrics": {
           "acc,none": 44.89795918367347
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 65.65656565656566,
          "metrics": {
           "acc,none": 65.65656565656566
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 49.25496688741722,
        "metrics": {
         "acc,none": 49.25496688741722
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 40.229885057471265,
          "metrics": {
           "acc,none": 40.229885057471265
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 62.637362637362635,
          "metrics": {
           "acc,none": 62.637362637362635
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 60.0,
          "metrics": {
           "acc,none": 60.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 68.68686868686868,
          "metrics": {
           "acc,none": 68.68686868686868
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 66.3157894736842,
          "metrics": {
           "acc,none": 66.3157894736842
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 50.505050505050505,
          "metrics": {
           "acc,none": 50.505050505050505
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 43.24324324324324,
          "metrics": {
           "acc,none": 43.24324324324324
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 44.79166666666667,
          "metrics": {
           "acc,none": 44.79166666666667
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 20.618556701030926,
          "metrics": {
           "acc,none": 20.618556701030926
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 41.57303370786517,
          "metrics": {
           "acc,none": 41.57303370786517
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 47.0,
          "metrics": {
           "acc,none": 47.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 40.243902439024396,
          "metrics": {
           "acc,none": 40.243902439024396
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 50.505050505050505,
          "metrics": {
           "acc,none": 50.505050505050505
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 47.09786709159848,
      "metrics": {
       "acc,none": 47.09786709159848
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 50.90765588003157,
      "metrics": {
       "acc,none": 50.90765588003157
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 83.59,
      "metrics": {
       "judge_score": 83.59,
       "first_turn_judge_score": 84.615,
       "second_turn_judge_score": 82.564
      },
      "children": [
       {
        "name": "writing",
        "value": 81.0,
        "metrics": {
         "second_turn_judge_score": 81.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 88.00000000000001,
        "metrics": {
         "second_turn_judge_score": 88.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 83.33299999999998,
        "metrics": {
         "second_turn_judge_score": 83.33299999999998
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 82.0,
        "metrics": {
         "second_turn_judge_score": 82.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 74.444,
        "metrics": {
         "second_turn_judge_score": 74.444
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 83.0,
        "metrics": {
         "second_turn_judge_score": 83.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 88.00000000000001,
        "metrics": {
         "second_turn_judge_score": 88.00000000000001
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
      "value": 84.65,
      "metrics": {
       "prompt_level_strict": 81.89,
       "inst_level_strict": 87.41,
       "prompt_level_loose": 84.1,
       "inst_level_loose": 89.21
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 81.89,
        "metrics": {
         "Prompt-level strict": 81.89
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 87.41,
        "metrics": {
         "Instruction-level strict": 87.41
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 84.1,
        "metrics": {
         "Prompt-level loose": 84.1
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 89.21,
        "metrics": {
         "Instruction-level loose": 89.21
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
      "value": 66.79,
      "metrics": {
       "accuracy": 66.79
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 66.32000000000001,
        "metrics": {
         "accuracy": 66.32000000000001
        },
        "children": [
         {
          "name": "live_simple",
          "value": 73.26,
          "metrics": {
           "accuracy": 73.26
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 64.67,
          "metrics": {
           "accuracy": 64.67
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 68.75,
          "metrics": {
           "accuracy": 68.75
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 62.5,
          "metrics": {
           "accuracy": 62.5
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 86.17,
        "metrics": {
         "accuracy": 86.17
        },
        "children": [
         {
          "name": "simple",
          "value": 90.75,
          "metrics": {
           "accuracy": 90.75
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 91.5,
          "metrics": {
           "accuracy": 91.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 89.0,
          "metrics": {
           "accuracy": 89.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 84.5,
          "metrics": {
           "accuracy": 84.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 63.0,
          "metrics": {
           "accuracy": 63.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 70.0,
          "metrics": {
           "accuracy": 70.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 5.37,
        "metrics": {
         "accuracy": 5.37
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 6.5,
          "metrics": {
           "accuracy": 6.5
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 0.5,
          "metrics": {
           "accuracy": 0.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 5.5,
          "metrics": {
           "accuracy": 5.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 9.0,
          "metrics": {
           "accuracy": 9.0
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 90.88000000000001,
        "metrics": {
         "accuracy": 90.88000000000001
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 86.67,
          "metrics": {
           "accuracy": 86.67
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 44.440000000000005,
          "metrics": {
           "accuracy": 44.440000000000005
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 92.97,
          "metrics": {
           "accuracy": 92.97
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
   "id": "ibm-granite__granite-4.2-3b-GGUF__Q4_K_M",
   "name": "granite-4.2-3b-GGUF",
   "generated_at": "2026-12-17T08:07:52",
   "groups": {
    "general": 63.2261170206674,
    "chat": 81.687,
    "ifeval": 75.12,
    "tools": 59.519999999999996
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 46.160409556313994,
      "metrics": {
       "acc,none": 40.358361774744026,
       "acc_norm,none": 46.160409556313994
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 89.69,
      "metrics": {
       "accuracy": 89.69
      },
      "children": [
       {
        "name": "main",
        "value": 89.69,
        "metrics": {
         "accuracy": 89.69
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 67.97450707030472,
      "metrics": {
       "acc,none": 50.617406891057556,
       "acc_norm,none": 67.97450707030472
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 58.74296435272045,
      "metrics": {
       "acc,none": 58.74296435272045
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 51.79260893546608,
        "metrics": {
         "acc,none": 51.79260893546608
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 35.95505617977528,
          "metrics": {
           "acc,none": 35.95505617977528
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 52.52525252525253,
          "metrics": {
           "acc,none": 52.52525252525253
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 75.53191489361703,
          "metrics": {
           "acc,none": 75.53191489361703
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 61.224489795918366,
          "metrics": {
           "acc,none": 61.224489795918366
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 49.333333333333336,
          "metrics": {
           "acc,none": 49.333333333333336
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 45.36082474226804,
          "metrics": {
           "acc,none": 45.36082474226804
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 35.35353535353536,
          "metrics": {
           "acc,none": 35.35353535353536
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 40.0,
          "metrics": {
           "acc,none": 40.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 68.04123711340206,
          "metrics": {
           "acc,none": 68.04123711340206
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 53.2608695652174,
          "metrics": {
           "acc,none": 53.2608695652174
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 60.204081632653065,
          "metrics": {
           "acc,none": 60.204081632653065
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 43.29896907216495,
          "metrics": {
           "acc,none": 43.29896907216495
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 66.3157894736842,
          "metrics": {
           "acc,none": 66.3157894736842
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 56.56565656565656,
          "metrics": {
           "acc,none": 56.56565656565656
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 64.0,
          "metrics": {
           "acc,none": 64.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 37.0,
          "metrics": {
           "acc,none": 37.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 49.48453608247423,
          "metrics": {
           "acc,none": 49.48453608247423
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 53.06122448979592,
          "metrics": {
           "acc,none": 53.06122448979592
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 35.95505617977528,
          "metrics": {
           "acc,none": 35.95505617977528
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 63.25301204819277,
        "metrics": {
         "acc,none": 63.25301204819277
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 63.52941176470588,
          "metrics": {
           "acc,none": 63.52941176470588
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 58.58585858585859,
          "metrics": {
           "acc,none": 58.58585858585859
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 59.77011494252874,
          "metrics": {
           "acc,none": 59.77011494252874
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 36.36363636363637,
          "metrics": {
           "acc,none": 36.36363636363637
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 67.81609195402298,
          "metrics": {
           "acc,none": 67.81609195402298
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 70.70707070707071,
          "metrics": {
           "acc,none": 70.70707070707071
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 81.25,
          "metrics": {
           "acc,none": 81.25
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 55.00000000000001,
          "metrics": {
           "acc,none": 55.00000000000001
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 78.88888888888889,
          "metrics": {
           "acc,none": 78.88888888888889
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 64.94845360824742,
          "metrics": {
           "acc,none": 64.94845360824742
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 48.91304347826087,
          "metrics": {
           "acc,none": 48.91304347826087
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 64.64646464646465,
          "metrics": {
           "acc,none": 64.64646464646465
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 79.06976744186046,
          "metrics": {
           "acc,none": 79.06976744186046
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 64.51612903225806,
        "metrics": {
         "acc,none": 64.51612903225806
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 44.329896907216494,
          "metrics": {
           "acc,none": 44.329896907216494
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 70.0,
          "metrics": {
           "acc,none": 70.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 68.0,
          "metrics": {
           "acc,none": 68.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 52.57731958762887,
          "metrics": {
           "acc,none": 52.57731958762887
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 66.3265306122449,
          "metrics": {
           "acc,none": 66.3265306122449
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 81.25,
          "metrics": {
           "acc,none": 81.25
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 65.4320987654321,
          "metrics": {
           "acc,none": 65.4320987654321
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 53.125,
          "metrics": {
           "acc,none": 53.125
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 67.03296703296702,
          "metrics": {
           "acc,none": 67.03296703296702
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 57.446808510638306,
          "metrics": {
           "acc,none": 57.446808510638306
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 73.46938775510205,
          "metrics": {
           "acc,none": 73.46938775510205
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 74.74747474747475,
          "metrics": {
           "acc,none": 74.74747474747475
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 59.35430463576159,
        "metrics": {
         "acc,none": 59.35430463576159
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 48.275862068965516,
          "metrics": {
           "acc,none": 48.275862068965516
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 67.03296703296702,
          "metrics": {
           "acc,none": 67.03296703296702
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 62.0,
          "metrics": {
           "acc,none": 62.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 69.6969696969697,
          "metrics": {
           "acc,none": 69.6969696969697
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 66.3157894736842,
          "metrics": {
           "acc,none": 66.3157894736842
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 63.63636363636363,
          "metrics": {
           "acc,none": 63.63636363636363
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 81.08108108108108,
          "metrics": {
           "acc,none": 81.08108108108108
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 59.375,
          "metrics": {
           "acc,none": 59.375
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 19.587628865979383,
          "metrics": {
           "acc,none": 19.587628865979383
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 64.04494382022472,
          "metrics": {
           "acc,none": 64.04494382022472
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 67.0,
          "metrics": {
           "acc,none": 67.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 32.926829268292686,
          "metrics": {
           "acc,none": 32.926829268292686
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 70.70707070707071,
          "metrics": {
           "acc,none": 70.70707070707071
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 51.59545097891935,
      "metrics": {
       "acc,none": 51.59545097891935
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 65.19337016574586,
      "metrics": {
       "acc,none": 65.19337016574586
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 81.687,
      "metrics": {
       "judge_score": 81.687,
       "first_turn_judge_score": 83.375,
       "second_turn_judge_score": 80.0
      },
      "children": [
       {
        "name": "writing",
        "value": 83.0,
        "metrics": {
         "second_turn_judge_score": 83.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 71.0,
        "metrics": {
         "second_turn_judge_score": 71.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 81.0,
        "metrics": {
         "second_turn_judge_score": 81.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 76.0,
        "metrics": {
         "second_turn_judge_score": 76.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 70.0,
        "metrics": {
         "second_turn_judge_score": 70.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 86.99999999999999,
        "metrics": {
         "second_turn_judge_score": 86.99999999999999
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 88.00000000000001,
        "metrics": {
         "second_turn_judge_score": 88.00000000000001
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
      "value": 75.12,
      "metrics": {
       "prompt_level_strict": 70.98,
       "inst_level_strict": 79.25999999999999,
       "prompt_level_loose": 76.16000000000001,
       "inst_level_loose": 83.33
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 70.98,
        "metrics": {
         "Prompt-level strict": 70.98
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 79.25999999999999,
        "metrics": {
         "Instruction-level strict": 79.25999999999999
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 76.16000000000001,
        "metrics": {
         "Prompt-level loose": 76.16000000000001
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 83.33,
        "metrics": {
         "Instruction-level loose": 83.33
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
      "value": 59.519999999999996,
      "metrics": {
       "accuracy": 59.519999999999996
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 60.99,
        "metrics": {
         "accuracy": 60.99
        },
        "children": [
         {
          "name": "live_simple",
          "value": 61.24000000000001,
          "metrics": {
           "accuracy": 61.24000000000001
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 62.11,
          "metrics": {
           "accuracy": 62.11
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 25.0,
          "metrics": {
           "accuracy": 25.0
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 33.33,
          "metrics": {
           "accuracy": 33.33
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 64.78,
        "metrics": {
         "accuracy": 64.78
        },
        "children": [
         {
          "name": "simple",
          "value": 89.0,
          "metrics": {
           "accuracy": 89.0
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 84.0,
          "metrics": {
           "accuracy": 84.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 38.5,
          "metrics": {
           "accuracy": 38.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 44.0,
          "metrics": {
           "accuracy": 44.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 36.0,
          "metrics": {
           "accuracy": 36.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 40.0,
          "metrics": {
           "accuracy": 40.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 3.63,
        "metrics": {
         "accuracy": 3.63
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 4.5,
          "metrics": {
           "accuracy": 4.5
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 1.0,
          "metrics": {
           "accuracy": 1.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 4.5,
          "metrics": {
           "accuracy": 4.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 4.52,
          "metrics": {
           "accuracy": 4.52
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 91.66,
        "metrics": {
         "accuracy": 91.66
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 92.08,
          "metrics": {
           "accuracy": 92.08
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 50.0,
          "metrics": {
           "accuracy": 50.0
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 92.4,
          "metrics": {
           "accuracy": 92.4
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
   "id": "ibm-granite__granite-4.2-8b-GGUF__Q4_K_M",
   "name": "granite-4.2-8b-GGUF",
   "generated_at": "2026-12-17T11:53:16",
   "groups": {
    "general": 68.72137619310878,
    "chat": 81.62499999999999,
    "ifeval": 81.50500000000001,
    "tools": 54.910000000000004
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 52.73037542662116,
      "metrics": {
       "acc,none": 48.72013651877133,
       "acc_norm,none": 52.73037542662116
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 93.03,
      "metrics": {
       "accuracy": 93.03
      },
      "children": [
       {
        "name": "main",
        "value": 93.03,
        "metrics": {
         "accuracy": 93.03
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 73.80999800836486,
      "metrics": {
       "acc,none": 55.646285600477995,
       "acc_norm,none": 73.80999800836486
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 68.55534709193246,
      "metrics": {
       "acc,none": 68.55534709193246
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 61.279646993932715,
        "metrics": {
         "acc,none": 61.279646993932715
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 43.82022471910113,
          "metrics": {
           "acc,none": 43.82022471910113
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 64.64646464646465,
          "metrics": {
           "acc,none": 64.64646464646465
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 81.91489361702128,
          "metrics": {
           "acc,none": 81.91489361702128
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 77.55102040816327,
          "metrics": {
           "acc,none": 77.55102040816327
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 57.333333333333336,
          "metrics": {
           "acc,none": 57.333333333333336
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 58.76288659793815,
          "metrics": {
           "acc,none": 58.76288659793815
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 39.39393939393939,
          "metrics": {
           "acc,none": 39.39393939393939
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 44.0,
          "metrics": {
           "acc,none": 44.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 74.22680412371135,
          "metrics": {
           "acc,none": 74.22680412371135
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 71.73913043478261,
          "metrics": {
           "acc,none": 71.73913043478261
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 64.28571428571429,
          "metrics": {
           "acc,none": 64.28571428571429
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 55.670103092783506,
          "metrics": {
           "acc,none": 55.670103092783506
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 81.05263157894737,
          "metrics": {
           "acc,none": 81.05263157894737
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 61.61616161616161,
          "metrics": {
           "acc,none": 61.61616161616161
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 78.0,
          "metrics": {
           "acc,none": 78.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 41.0,
          "metrics": {
           "acc,none": 41.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 52.57731958762887,
          "metrics": {
           "acc,none": 52.57731958762887
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 62.244897959183675,
          "metrics": {
           "acc,none": 62.244897959183675
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 53.93258426966292,
          "metrics": {
           "acc,none": 53.93258426966292
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 70.22375215146299,
        "metrics": {
         "acc,none": 70.22375215146299
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 76.47058823529412,
          "metrics": {
           "acc,none": 76.47058823529412
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 62.62626262626263,
          "metrics": {
           "acc,none": 62.62626262626263
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 70.11494252873564,
          "metrics": {
           "acc,none": 70.11494252873564
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 38.63636363636363,
          "metrics": {
           "acc,none": 38.63636363636363
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 75.86206896551724,
          "metrics": {
           "acc,none": 75.86206896551724
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 84.84848484848484,
          "metrics": {
           "acc,none": 84.84848484848484
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 92.70833333333334,
          "metrics": {
           "acc,none": 92.70833333333334
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 69.0,
          "metrics": {
           "acc,none": 69.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 85.55555555555556,
          "metrics": {
           "acc,none": 85.55555555555556
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 72.16494845360825,
          "metrics": {
           "acc,none": 72.16494845360825
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 62.62626262626263,
          "metrics": {
           "acc,none": 62.62626262626263
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 72.09302325581395,
          "metrics": {
           "acc,none": 72.09302325581395
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 74.45510026155188,
        "metrics": {
         "acc,none": 74.45510026155188
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 52.57731958762887,
          "metrics": {
           "acc,none": 52.57731958762887
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 71.0,
          "metrics": {
           "acc,none": 71.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 85.0,
          "metrics": {
           "acc,none": 85.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 70.10309278350515,
          "metrics": {
           "acc,none": 70.10309278350515
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 80.61224489795919,
          "metrics": {
           "acc,none": 80.61224489795919
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 90.625,
          "metrics": {
           "acc,none": 90.625
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 76.5432098765432,
          "metrics": {
           "acc,none": 76.5432098765432
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 70.83333333333334,
          "metrics": {
           "acc,none": 70.83333333333334
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 69.23076923076923,
          "metrics": {
           "acc,none": 69.23076923076923
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 63.829787234042556,
          "metrics": {
           "acc,none": 63.829787234042556
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 82.6530612244898,
          "metrics": {
           "acc,none": 82.6530612244898
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 79.7979797979798,
          "metrics": {
           "acc,none": 79.7979797979798
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 72.26821192052981,
        "metrics": {
         "acc,none": 72.26821192052981
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 54.02298850574713,
          "metrics": {
           "acc,none": 54.02298850574713
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 78.02197802197803,
          "metrics": {
           "acc,none": 78.02197802197803
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 86.0,
          "metrics": {
           "acc,none": 86.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 87.87878787878788,
          "metrics": {
           "acc,none": 87.87878787878788
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 76.84210526315789,
          "metrics": {
           "acc,none": 76.84210526315789
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 72.72727272727273,
          "metrics": {
           "acc,none": 72.72727272727273
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 93.24324324324324,
          "metrics": {
           "acc,none": 93.24324324324324
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 73.95833333333334,
          "metrics": {
           "acc,none": 73.95833333333334
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 48.45360824742268,
          "metrics": {
           "acc,none": 48.45360824742268
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 70.78651685393258,
          "metrics": {
           "acc,none": 70.78651685393258
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 74.0,
          "metrics": {
           "acc,none": 74.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 40.243902439024396,
          "metrics": {
           "acc,none": 40.243902439024396
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 80.8080808080808,
          "metrics": {
           "acc,none": 80.8080808080808
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 54.35249716843512,
      "metrics": {
       "acc,none": 54.35249716843512
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 69.85003946329913,
      "metrics": {
       "acc,none": 69.85003946329913
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 81.62499999999999,
      "metrics": {
       "judge_score": 81.62499999999999,
       "first_turn_judge_score": 82.625,
       "second_turn_judge_score": 80.625
      },
      "children": [
       {
        "name": "writing",
        "value": 83.0,
        "metrics": {
         "second_turn_judge_score": 83.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 67.0,
        "metrics": {
         "second_turn_judge_score": 67.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 74.0,
        "metrics": {
         "second_turn_judge_score": 74.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 88.00000000000001,
        "metrics": {
         "second_turn_judge_score": 88.00000000000001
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
      "value": 81.50500000000001,
      "metrics": {
       "prompt_level_strict": 78.0,
       "inst_level_strict": 85.00999999999999,
       "prompt_level_loose": 81.69999999999999,
       "inst_level_loose": 87.77000000000001
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 78.0,
        "metrics": {
         "Prompt-level strict": 78.0
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 85.00999999999999,
        "metrics": {
         "Instruction-level strict": 85.00999999999999
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 81.69999999999999,
        "metrics": {
         "Prompt-level loose": 81.69999999999999
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 87.77000000000001,
        "metrics": {
         "Instruction-level loose": 87.77000000000001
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
      "value": 54.910000000000004,
      "metrics": {
       "accuracy": 54.910000000000004
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 72.84,
        "metrics": {
         "accuracy": 72.84
        },
        "children": [
         {
          "name": "live_simple",
          "value": 79.46,
          "metrics": {
           "accuracy": 79.46
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 73.98,
          "metrics": {
           "accuracy": 73.98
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
        "value": 56.35,
        "metrics": {
         "accuracy": 56.35
        },
        "children": [
         {
          "name": "simple",
          "value": 94.5,
          "metrics": {
           "accuracy": 94.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 92.5,
          "metrics": {
           "accuracy": 92.5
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
          "value": 56.00000000000001,
          "metrics": {
           "accuracy": 56.00000000000001
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 57.99999999999999,
          "metrics": {
           "accuracy": 57.99999999999999
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 7.539999999999999,
        "metrics": {
         "accuracy": 7.539999999999999
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 9.0,
          "metrics": {
           "accuracy": 9.0
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 6.5,
          "metrics": {
           "accuracy": 6.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 7.5,
          "metrics": {
           "accuracy": 7.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 7.140000000000001,
          "metrics": {
           "accuracy": 7.140000000000001
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 65.27,
        "metrics": {
         "accuracy": 65.27
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 69.58,
          "metrics": {
           "accuracy": 69.58
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 72.22,
          "metrics": {
           "accuracy": 72.22
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 63.949999999999996,
          "metrics": {
           "accuracy": 63.949999999999996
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
   "id": "LiquidAI__LFM2.5-1.2B-Instruct-GGUF__Q4_K_M",
   "name": "LFM2.5-1.2B-Instruct-GGUF",
   "generated_at": "2026-12-15T11:29:28",
   "groups": {
    "general": 54.154159530953386,
    "chat": 76.688,
    "ifeval": 85.92500000000001,
    "tools": 57.68
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 42.06484641638225,
      "metrics": {
       "acc,none": 36.86006825938566,
       "acc_norm,none": 42.06484641638225
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 67.85,
      "metrics": {
       "accuracy": 67.85
      },
      "children": [
       {
        "name": "main",
        "value": 67.85,
        "metrics": {
         "accuracy": 67.85
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 61.342362079267076,
      "metrics": {
       "acc,none": 45.986855208125874,
       "acc_norm,none": 61.342362079267076
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 49.28705440900563,
      "metrics": {
       "acc,none": 49.28705440900563
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 42.250413678985105,
        "metrics": {
         "acc,none": 42.250413678985105
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 30.337078651685395,
          "metrics": {
           "acc,none": 30.337078651685395
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 37.37373737373738,
          "metrics": {
           "acc,none": 37.37373737373738
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 57.446808510638306,
          "metrics": {
           "acc,none": 57.446808510638306
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 57.14285714285714,
          "metrics": {
           "acc,none": 57.14285714285714
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 46.666666666666664,
          "metrics": {
           "acc,none": 46.666666666666664
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 40.20618556701031,
          "metrics": {
           "acc,none": 40.20618556701031
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 29.292929292929294,
          "metrics": {
           "acc,none": 29.292929292929294
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 36.0,
          "metrics": {
           "acc,none": 36.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 54.63917525773196,
          "metrics": {
           "acc,none": 54.63917525773196
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 42.391304347826086,
          "metrics": {
           "acc,none": 42.391304347826086
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 46.93877551020408,
          "metrics": {
           "acc,none": 46.93877551020408
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 38.144329896907216,
          "metrics": {
           "acc,none": 38.144329896907216
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 54.736842105263165,
          "metrics": {
           "acc,none": 54.736842105263165
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 49.494949494949495,
          "metrics": {
           "acc,none": 49.494949494949495
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 37.0,
          "metrics": {
           "acc,none": 37.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 27.0,
          "metrics": {
           "acc,none": 27.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 27.835051546391753,
          "metrics": {
           "acc,none": 27.835051546391753
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 51.02040816326531,
          "metrics": {
           "acc,none": 51.02040816326531
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 40.44943820224719,
          "metrics": {
           "acc,none": 40.44943820224719
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 53.27022375215146,
        "metrics": {
         "acc,none": 53.27022375215146
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 49.411764705882355,
          "metrics": {
           "acc,none": 49.411764705882355
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 60.60606060606061,
          "metrics": {
           "acc,none": 60.60606060606061
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 48.275862068965516,
          "metrics": {
           "acc,none": 48.275862068965516
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 27.27272727272727,
          "metrics": {
           "acc,none": 27.27272727272727
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 48.275862068965516,
          "metrics": {
           "acc,none": 48.275862068965516
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 61.61616161616161,
          "metrics": {
           "acc,none": 61.61616161616161
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 67.70833333333334,
          "metrics": {
           "acc,none": 67.70833333333334
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 62.0,
          "metrics": {
           "acc,none": 62.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 62.22222222222222,
          "metrics": {
           "acc,none": 62.22222222222222
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 60.824742268041234,
          "metrics": {
           "acc,none": 60.824742268041234
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 34.78260869565217,
          "metrics": {
           "acc,none": 34.78260869565217
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 46.464646464646464,
          "metrics": {
           "acc,none": 46.464646464646464
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 65.11627906976744,
          "metrics": {
           "acc,none": 65.11627906976744
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 54.14123801220575,
        "metrics": {
         "acc,none": 54.14123801220575
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 28.865979381443296,
          "metrics": {
           "acc,none": 28.865979381443296
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 59.0,
          "metrics": {
           "acc,none": 59.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 61.0,
          "metrics": {
           "acc,none": 61.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 48.45360824742268,
          "metrics": {
           "acc,none": 48.45360824742268
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 55.10204081632652,
          "metrics": {
           "acc,none": 55.10204081632652
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 67.70833333333334,
          "metrics": {
           "acc,none": 67.70833333333334
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 53.086419753086425,
          "metrics": {
           "acc,none": 53.086419753086425
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 39.58333333333333,
          "metrics": {
           "acc,none": 39.58333333333333
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 53.84615384615385,
          "metrics": {
           "acc,none": 53.84615384615385
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 51.06382978723404,
          "metrics": {
           "acc,none": 51.06382978723404
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 61.224489795918366,
          "metrics": {
           "acc,none": 61.224489795918366
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 69.6969696969697,
          "metrics": {
           "acc,none": 69.6969696969697
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 51.40728476821192,
        "metrics": {
         "acc,none": 51.40728476821192
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 33.33333333333333,
          "metrics": {
           "acc,none": 33.33333333333333
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 52.74725274725275,
          "metrics": {
           "acc,none": 52.74725274725275
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 45.0,
          "metrics": {
           "acc,none": 45.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 52.52525252525253,
          "metrics": {
           "acc,none": 52.52525252525253
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 65.26315789473685,
          "metrics": {
           "acc,none": 65.26315789473685
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 53.535353535353536,
          "metrics": {
           "acc,none": 53.535353535353536
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 66.21621621621621,
          "metrics": {
           "acc,none": 66.21621621621621
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 47.91666666666667,
          "metrics": {
           "acc,none": 47.91666666666667
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 36.08247422680412,
          "metrics": {
           "acc,none": 36.08247422680412
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 56.17977528089888,
          "metrics": {
           "acc,none": 56.17977528089888
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 60.0,
          "metrics": {
           "acc,none": 60.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 35.36585365853659,
          "metrics": {
           "acc,none": 35.36585365853659
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 63.63636363636363,
          "metrics": {
           "acc,none": 63.63636363636363
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 46.29071795904486,
      "metrics": {
       "acc,none": 46.29071795904486
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 58.08997632202052,
      "metrics": {
       "acc,none": 58.08997632202052
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 76.688,
      "metrics": {
       "judge_score": 76.688,
       "first_turn_judge_score": 78.125,
       "second_turn_judge_score": 75.25
      },
      "children": [
       {
        "name": "writing",
        "value": 78.0,
        "metrics": {
         "second_turn_judge_score": 78.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 65.99999999999999,
        "metrics": {
         "second_turn_judge_score": 65.99999999999999
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 73.0,
        "metrics": {
         "second_turn_judge_score": 73.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 75.0,
        "metrics": {
         "second_turn_judge_score": 75.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 64.0,
        "metrics": {
         "second_turn_judge_score": 64.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 79.0,
        "metrics": {
         "second_turn_judge_score": 79.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 86.99999999999999,
        "metrics": {
         "second_turn_judge_score": 86.99999999999999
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
      "value": 85.92500000000001,
      "metrics": {
       "prompt_level_strict": 83.36,
       "inst_level_strict": 88.49000000000001,
       "prompt_level_loose": 84.66,
       "inst_level_loose": 89.45
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 83.36,
        "metrics": {
         "Prompt-level strict": 83.36
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 88.49000000000001,
        "metrics": {
         "Instruction-level strict": 88.49000000000001
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 84.66,
        "metrics": {
         "Prompt-level loose": 84.66
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 89.45,
        "metrics": {
         "Instruction-level loose": 89.45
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
      "value": 57.68,
      "metrics": {
       "accuracy": 57.68
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 61.29,
        "metrics": {
         "accuracy": 61.29
        },
        "children": [
         {
          "name": "live_simple",
          "value": 56.2,
          "metrics": {
           "accuracy": 56.2
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 63.339999999999996,
          "metrics": {
           "accuracy": 63.339999999999996
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 50.0,
          "metrics": {
           "accuracy": 50.0
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 33.33,
          "metrics": {
           "accuracy": 33.33
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 70.0,
        "metrics": {
         "accuracy": 70.0
        },
        "children": [
         {
          "name": "simple",
          "value": 87.5,
          "metrics": {
           "accuracy": 87.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 88.5,
          "metrics": {
           "accuracy": 88.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 62.5,
          "metrics": {
           "accuracy": 62.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 40.5,
          "metrics": {
           "accuracy": 40.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 49.0,
          "metrics": {
           "accuracy": 49.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 46.0,
          "metrics": {
           "accuracy": 46.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 1.38,
        "metrics": {
         "accuracy": 1.38
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 1.5,
          "metrics": {
           "accuracy": 1.5
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 0.5,
          "metrics": {
           "accuracy": 0.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 2.0,
          "metrics": {
           "accuracy": 2.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 1.51,
          "metrics": {
           "accuracy": 1.51
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 80.44,
        "metrics": {
         "accuracy": 80.44
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 92.08,
          "metrics": {
           "accuracy": 92.08
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 72.22,
          "metrics": {
           "accuracy": 72.22
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 77.44,
          "metrics": {
           "accuracy": 77.44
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
   "id": "LiquidAI__LFM2.5-2.6B-GGUF__Q4_K_M",
   "name": "LFM2.5-2.6B-GGUF",
   "generated_at": "2026-12-15T16:09:18",
   "groups": {
    "general": 53.979963426522396,
    "chat": 56.282,
    "ifeval": 87.83999999999999,
    "tools": 68.05
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 40.44368600682594,
      "metrics": {
       "acc,none": 36.774744027303754,
       "acc_norm,none": 40.44368600682594
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 86.96000000000001,
      "metrics": {
       "accuracy": 86.96000000000001
      },
      "children": [
       {
        "name": "main",
        "value": 86.96000000000001,
        "metrics": {
         "accuracy": 86.96000000000001
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 56.99063931487751,
      "metrics": {
       "acc,none": 44.07488548097989,
       "acc_norm,none": 56.99063931487751
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 24.015009380863038,
      "metrics": {
       "acc,none": 24.015009380863038
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 23.44180915609487,
        "metrics": {
         "acc,none": 23.44180915609487
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 22.47191011235955,
          "metrics": {
           "acc,none": 22.47191011235955
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 23.232323232323232,
          "metrics": {
           "acc,none": 23.232323232323232
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 27.659574468085108,
          "metrics": {
           "acc,none": 27.659574468085108
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 21.428571428571427,
          "metrics": {
           "acc,none": 21.428571428571427
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 21.333333333333336,
          "metrics": {
           "acc,none": 21.333333333333336
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 29.896907216494846,
          "metrics": {
           "acc,none": 29.896907216494846
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 20.2020202020202,
          "metrics": {
           "acc,none": 20.2020202020202
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 22.0,
          "metrics": {
           "acc,none": 22.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 30.927835051546392,
          "metrics": {
           "acc,none": 30.927835051546392
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 32.608695652173914,
          "metrics": {
           "acc,none": 32.608695652173914
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 23.46938775510204,
          "metrics": {
           "acc,none": 23.46938775510204
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 20.618556701030926,
          "metrics": {
           "acc,none": 20.618556701030926
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 21.052631578947366,
          "metrics": {
           "acc,none": 21.052631578947366
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 13.131313131313133,
          "metrics": {
           "acc,none": 13.131313131313133
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 27.0,
          "metrics": {
           "acc,none": 27.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 21.0,
          "metrics": {
           "acc,none": 21.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 22.68041237113402,
          "metrics": {
           "acc,none": 22.68041237113402
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 14.285714285714285,
          "metrics": {
           "acc,none": 14.285714285714285
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 31.46067415730337,
          "metrics": {
           "acc,none": 31.46067415730337
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 25.38726333907057,
        "metrics": {
         "acc,none": 25.38726333907057
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 31.76470588235294,
          "metrics": {
           "acc,none": 31.76470588235294
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 26.262626262626267,
          "metrics": {
           "acc,none": 26.262626262626267
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 19.54022988505747,
          "metrics": {
           "acc,none": 19.54022988505747
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 19.318181818181817,
          "metrics": {
           "acc,none": 19.318181818181817
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 28.735632183908045,
          "metrics": {
           "acc,none": 28.735632183908045
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 20.2020202020202,
          "metrics": {
           "acc,none": 20.2020202020202
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 34.375,
          "metrics": {
           "acc,none": 34.375
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 30.0,
          "metrics": {
           "acc,none": 30.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 27.77777777777778,
          "metrics": {
           "acc,none": 27.77777777777778
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 22.68041237113402,
          "metrics": {
           "acc,none": 22.68041237113402
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 19.565217391304348,
          "metrics": {
           "acc,none": 19.565217391304348
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 18.181818181818183,
          "metrics": {
           "acc,none": 18.181818181818183
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 39.53488372093023,
          "metrics": {
           "acc,none": 39.53488372093023
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 24.237140366172625,
        "metrics": {
         "acc,none": 24.237140366172625
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 21.649484536082475,
          "metrics": {
           "acc,none": 21.649484536082475
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 20.0,
          "metrics": {
           "acc,none": 20.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 19.0,
          "metrics": {
           "acc,none": 19.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 17.525773195876287,
          "metrics": {
           "acc,none": 17.525773195876287
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 22.448979591836736,
          "metrics": {
           "acc,none": 22.448979591836736
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 26.041666666666668,
          "metrics": {
           "acc,none": 26.041666666666668
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 27.160493827160494,
          "metrics": {
           "acc,none": 27.160493827160494
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 20.833333333333336,
          "metrics": {
           "acc,none": 20.833333333333336
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 21.978021978021978,
          "metrics": {
           "acc,none": 21.978021978021978
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 22.340425531914892,
          "metrics": {
           "acc,none": 22.340425531914892
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 38.775510204081634,
          "metrics": {
           "acc,none": 38.775510204081634
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 33.33333333333333,
          "metrics": {
           "acc,none": 33.33333333333333
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 23.344370860927153,
        "metrics": {
         "acc,none": 23.344370860927153
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 26.436781609195403,
          "metrics": {
           "acc,none": 26.436781609195403
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 17.582417582417584,
          "metrics": {
           "acc,none": 17.582417582417584
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 23.0,
          "metrics": {
           "acc,none": 23.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 21.21212121212121,
          "metrics": {
           "acc,none": 21.21212121212121
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 25.263157894736842,
          "metrics": {
           "acc,none": 25.263157894736842
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 26.262626262626267,
          "metrics": {
           "acc,none": 26.262626262626267
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 17.56756756756757,
          "metrics": {
           "acc,none": 17.56756756756757
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 20.833333333333336,
          "metrics": {
           "acc,none": 20.833333333333336
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 19.587628865979383,
          "metrics": {
           "acc,none": 19.587628865979383
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 19.101123595505616,
          "metrics": {
           "acc,none": 19.101123595505616
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 25.0,
          "metrics": {
           "acc,none": 25.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 28.04878048780488,
          "metrics": {
           "acc,none": 28.04878048780488
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 32.323232323232325,
          "metrics": {
           "acc,none": 32.323232323232325
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 55.56515777448422,
      "metrics": {
       "acc,none": 55.56515777448422
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 59.905288082083665,
      "metrics": {
       "acc,none": 59.905288082083665
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 56.282,
      "metrics": {
       "judge_score": 56.282,
       "first_turn_judge_score": 54.872,
       "second_turn_judge_score": 57.692
      },
      "children": [
       {
        "name": "writing",
        "value": 63.0,
        "metrics": {
         "second_turn_judge_score": 63.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 65.0,
        "metrics": {
         "second_turn_judge_score": 65.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 54.0,
        "metrics": {
         "second_turn_judge_score": 54.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 62.0,
        "metrics": {
         "second_turn_judge_score": 62.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 55.00000000000001,
        "metrics": {
         "second_turn_judge_score": 55.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 53.75,
        "metrics": {
         "second_turn_judge_score": 53.75
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 48.0,
        "metrics": {
         "second_turn_judge_score": 48.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 60.0,
        "metrics": {
         "second_turn_judge_score": 60.0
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
      "value": 87.83999999999999,
      "metrics": {
       "prompt_level_strict": 87.42999999999999,
       "inst_level_strict": 88.25,
       "prompt_level_loose": 88.53999999999999,
       "inst_level_loose": 88.97
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 87.42999999999999,
        "metrics": {
         "Prompt-level strict": 87.42999999999999
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 88.25,
        "metrics": {
         "Instruction-level strict": 88.25
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 88.53999999999999,
        "metrics": {
         "Prompt-level loose": 88.53999999999999
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 88.97,
        "metrics": {
         "Instruction-level loose": 88.97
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
      "value": 68.05,
      "metrics": {
       "accuracy": 68.05
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 74.46000000000001,
        "metrics": {
         "accuracy": 74.46000000000001
        },
        "children": [
         {
          "name": "live_simple",
          "value": 76.74,
          "metrics": {
           "accuracy": 76.74
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 74.07000000000001,
          "metrics": {
           "accuracy": 74.07000000000001
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 81.25,
          "metrics": {
           "accuracy": 81.25
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 62.5,
          "metrics": {
           "accuracy": 62.5
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 84.61,
        "metrics": {
         "accuracy": 84.61
        },
        "children": [
         {
          "name": "simple",
          "value": 92.25,
          "metrics": {
           "accuracy": 92.25
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 90.5,
          "metrics": {
           "accuracy": 90.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 88.5,
          "metrics": {
           "accuracy": 88.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 83.0,
          "metrics": {
           "accuracy": 83.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 53.0,
          "metrics": {
           "accuracy": 53.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 54.0,
          "metrics": {
           "accuracy": 54.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 27.37,
        "metrics": {
         "accuracy": 27.37
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 28.000000000000004,
          "metrics": {
           "accuracy": 28.000000000000004
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 28.999999999999996,
          "metrics": {
           "accuracy": 28.999999999999996
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 28.000000000000004,
          "metrics": {
           "accuracy": 28.000000000000004
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 24.5,
          "metrics": {
           "accuracy": 24.5
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 72.28,
        "metrics": {
         "accuracy": 72.28
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 69.17,
          "metrics": {
           "accuracy": 69.17
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 83.33,
          "metrics": {
           "accuracy": 83.33
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 72.89999999999999,
          "metrics": {
           "accuracy": 72.89999999999999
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
   "id": "LiquidAI__LFM2.5-230M-GGUF__Q4_K_M",
   "name": "LFM2.5-230M-GGUF",
   "generated_at": "2026-12-15T09:55:41",
   "groups": {
    "general": 36.85809131468893,
    "chat": 64.103,
    "ifeval": 68.17999999999999,
    "tools": 41.23
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 31.655290102389078,
      "metrics": {
       "acc,none": 29.522184300341298,
       "acc_norm,none": 31.655290102389078
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 16.76,
      "metrics": {
       "accuracy": 16.76
      },
      "children": [
       {
        "name": "main",
        "value": 16.76,
        "metrics": {
         "accuracy": 16.76
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 40.081657040430194,
      "metrics": {
       "acc,none": 33.658633738299145,
       "acc_norm,none": 40.081657040430194
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 39.73733583489681,
      "metrics": {
       "acc,none": 39.73733583489681
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 34.63872035300607,
        "metrics": {
         "acc,none": 34.63872035300607
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 25.842696629213485,
          "metrics": {
           "acc,none": 25.842696629213485
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 40.4040404040404,
          "metrics": {
           "acc,none": 40.4040404040404
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 44.680851063829785,
          "metrics": {
           "acc,none": 44.680851063829785
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 43.87755102040816,
          "metrics": {
           "acc,none": 43.87755102040816
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 37.333333333333336,
          "metrics": {
           "acc,none": 37.333333333333336
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 35.051546391752574,
          "metrics": {
           "acc,none": 35.051546391752574
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 33.33333333333333,
          "metrics": {
           "acc,none": 33.33333333333333
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 26.0,
          "metrics": {
           "acc,none": 26.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 46.391752577319586,
          "metrics": {
           "acc,none": 46.391752577319586
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 30.434782608695656,
          "metrics": {
           "acc,none": 30.434782608695656
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 36.734693877551024,
          "metrics": {
           "acc,none": 36.734693877551024
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 23.711340206185564,
          "metrics": {
           "acc,none": 23.711340206185564
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 52.63157894736842,
          "metrics": {
           "acc,none": 52.63157894736842
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 37.37373737373738,
          "metrics": {
           "acc,none": 37.37373737373738
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 38.0,
          "metrics": {
           "acc,none": 38.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 16.0,
          "metrics": {
           "acc,none": 16.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 34.02061855670103,
          "metrics": {
           "acc,none": 34.02061855670103
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 33.6734693877551,
          "metrics": {
           "acc,none": 33.6734693877551
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 22.47191011235955,
          "metrics": {
           "acc,none": 22.47191011235955
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 41.65232358003442,
        "metrics": {
         "acc,none": 41.65232358003442
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 40.0,
          "metrics": {
           "acc,none": 40.0
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 51.515151515151516,
          "metrics": {
           "acc,none": 51.515151515151516
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 44.827586206896555,
          "metrics": {
           "acc,none": 44.827586206896555
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 17.045454545454543,
          "metrics": {
           "acc,none": 17.045454545454543
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 32.18390804597701,
          "metrics": {
           "acc,none": 32.18390804597701
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 50.505050505050505,
          "metrics": {
           "acc,none": 50.505050505050505
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 57.291666666666664,
          "metrics": {
           "acc,none": 57.291666666666664
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 42.0,
          "metrics": {
           "acc,none": 42.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 41.11111111111111,
          "metrics": {
           "acc,none": 41.11111111111111
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 53.608247422680414,
          "metrics": {
           "acc,none": 53.608247422680414
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 26.08695652173913,
          "metrics": {
           "acc,none": 26.08695652173913
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 34.34343434343434,
          "metrics": {
           "acc,none": 34.34343434343434
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 53.48837209302325,
          "metrics": {
           "acc,none": 53.48837209302325
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 43.766346992153444,
        "metrics": {
         "acc,none": 43.766346992153444
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 24.742268041237114,
          "metrics": {
           "acc,none": 24.742268041237114
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 39.0,
          "metrics": {
           "acc,none": 39.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 46.0,
          "metrics": {
           "acc,none": 46.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 42.2680412371134,
          "metrics": {
           "acc,none": 42.2680412371134
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 45.91836734693878,
          "metrics": {
           "acc,none": 45.91836734693878
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 52.083333333333336,
          "metrics": {
           "acc,none": 52.083333333333336
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 49.382716049382715,
          "metrics": {
           "acc,none": 49.382716049382715
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 41.66666666666667,
          "metrics": {
           "acc,none": 41.66666666666667
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 35.16483516483517,
          "metrics": {
           "acc,none": 35.16483516483517
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 36.17021276595745,
          "metrics": {
           "acc,none": 36.17021276595745
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 55.10204081632652,
          "metrics": {
           "acc,none": 55.10204081632652
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 57.57575757575758,
          "metrics": {
           "acc,none": 57.57575757575758
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 41.72185430463576,
        "metrics": {
         "acc,none": 41.72185430463576
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 25.287356321839084,
          "metrics": {
           "acc,none": 25.287356321839084
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 42.857142857142854,
          "metrics": {
           "acc,none": 42.857142857142854
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 44.0,
          "metrics": {
           "acc,none": 44.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 53.535353535353536,
          "metrics": {
           "acc,none": 53.535353535353536
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 61.05263157894737,
          "metrics": {
           "acc,none": 61.05263157894737
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 49.494949494949495,
          "metrics": {
           "acc,none": 49.494949494949495
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 55.4054054054054,
          "metrics": {
           "acc,none": 55.4054054054054
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 32.29166666666667,
          "metrics": {
           "acc,none": 32.29166666666667
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 20.618556701030926,
          "metrics": {
           "acc,none": 20.618556701030926
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 41.57303370786517,
          "metrics": {
           "acc,none": 41.57303370786517
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 44.0,
          "metrics": {
           "acc,none": 44.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 25.609756097560975,
          "metrics": {
           "acc,none": 25.609756097560975
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 45.45454545454545,
          "metrics": {
           "acc,none": 45.45454545454545
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 40.03344407379554,
      "metrics": {
       "acc,none": 40.03344407379554
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 52.88082083662194,
      "metrics": {
       "acc,none": 52.88082083662194
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 64.103,
      "metrics": {
       "judge_score": 64.103,
       "first_turn_judge_score": 63.71800000000001,
       "second_turn_judge_score": 64.487
      },
      "children": [
       {
        "name": "writing",
        "value": 72.0,
        "metrics": {
         "second_turn_judge_score": 72.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 63.0,
        "metrics": {
         "second_turn_judge_score": 63.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 60.0,
        "metrics": {
         "second_turn_judge_score": 60.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 52.222,
        "metrics": {
         "second_turn_judge_score": 52.222
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 59.00000000000001,
        "metrics": {
         "second_turn_judge_score": 59.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 52.222,
        "metrics": {
         "second_turn_judge_score": 52.222
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 73.0,
        "metrics": {
         "second_turn_judge_score": 73.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 82.0,
        "metrics": {
         "second_turn_judge_score": 82.0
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
      "value": 68.17999999999999,
      "metrics": {
       "prompt_level_strict": 63.22,
       "inst_level_strict": 73.14,
       "prompt_level_loose": 65.99000000000001,
       "inst_level_loose": 75.53999999999999
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 63.22,
        "metrics": {
         "Prompt-level strict": 63.22
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 73.14,
        "metrics": {
         "Instruction-level strict": 73.14
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 65.99000000000001,
        "metrics": {
         "Prompt-level loose": 65.99000000000001
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 75.53999999999999,
        "metrics": {
         "Instruction-level loose": 75.53999999999999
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
      "value": 41.23,
      "metrics": {
       "accuracy": 41.23
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 31.16,
        "metrics": {
         "accuracy": 31.16
        },
        "children": [
         {
          "name": "live_simple",
          "value": 29.07,
          "metrics": {
           "accuracy": 29.07
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 32.1,
          "metrics": {
           "accuracy": 32.1
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 12.5,
          "metrics": {
           "accuracy": 12.5
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 25.0,
          "metrics": {
           "accuracy": 25.0
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 30.43,
        "metrics": {
         "accuracy": 30.43
        },
        "children": [
         {
          "name": "simple",
          "value": 39.25,
          "metrics": {
           "accuracy": 39.25
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 34.5,
          "metrics": {
           "accuracy": 34.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 20.0,
          "metrics": {
           "accuracy": 20.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 23.0,
          "metrics": {
           "accuracy": 23.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 22.0,
          "metrics": {
           "accuracy": 22.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 32.0,
          "metrics": {
           "accuracy": 32.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 1.1199999999999999,
        "metrics": {
         "accuracy": 1.1199999999999999
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 2.0,
          "metrics": {
           "accuracy": 2.0
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 0.5,
          "metrics": {
           "accuracy": 0.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 1.0,
          "metrics": {
           "accuracy": 1.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 1.0,
          "metrics": {
           "accuracy": 1.0
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 92.2,
        "metrics": {
         "accuracy": 92.2
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 96.25,
          "metrics": {
           "accuracy": 96.25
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
          "value": 92.17999999999999,
          "metrics": {
           "accuracy": 92.17999999999999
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
   "id": "LiquidAI__LFM2.5-350M-GGUF__Q4_K_M",
   "name": "LFM2.5-350M-GGUF",
   "generated_at": "2026-12-15T10:27:56",
   "groups": {
    "general": 37.0973673719079,
    "chat": 65.64099999999999,
    "ifeval": 74.69,
    "tools": 52.239999999999995
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 32.93515358361775,
      "metrics": {
       "acc,none": 31.058020477815703,
       "acc_norm,none": 32.93515358361775
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 10.69,
      "metrics": {
       "accuracy": 10.69
      },
      "children": [
       {
        "name": "main",
        "value": 10.69,
        "metrics": {
         "accuracy": 10.69
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 42.421828321051585,
      "metrics": {
       "acc,none": 35.72993427604063,
       "acc_norm,none": 42.421828321051585
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 42.08255159474671,
      "metrics": {
       "acc,none": 42.08255159474671
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 35.686707115278544,
        "metrics": {
         "acc,none": 35.686707115278544
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 23.595505617977526,
          "metrics": {
           "acc,none": 23.595505617977526
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 38.38383838383838,
          "metrics": {
           "acc,none": 38.38383838383838
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 41.48936170212766,
          "metrics": {
           "acc,none": 41.48936170212766
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 38.775510204081634,
          "metrics": {
           "acc,none": 38.775510204081634
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 38.666666666666664,
          "metrics": {
           "acc,none": 38.666666666666664
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 39.175257731958766,
          "metrics": {
           "acc,none": 39.175257731958766
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 32.323232323232325,
          "metrics": {
           "acc,none": 32.323232323232325
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 26.0,
          "metrics": {
           "acc,none": 26.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 47.42268041237113,
          "metrics": {
           "acc,none": 47.42268041237113
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 33.69565217391305,
          "metrics": {
           "acc,none": 33.69565217391305
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 40.816326530612244,
          "metrics": {
           "acc,none": 40.816326530612244
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 31.958762886597935,
          "metrics": {
           "acc,none": 31.958762886597935
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 46.31578947368421,
          "metrics": {
           "acc,none": 46.31578947368421
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 38.38383838383838,
          "metrics": {
           "acc,none": 38.38383838383838
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 39.0,
          "metrics": {
           "acc,none": 39.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 31.0,
          "metrics": {
           "acc,none": 31.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 25.773195876288657,
          "metrics": {
           "acc,none": 25.773195876288657
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 33.6734693877551,
          "metrics": {
           "acc,none": 33.6734693877551
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 31.46067415730337,
          "metrics": {
           "acc,none": 31.46067415730337
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 44.836488812392425,
        "metrics": {
         "acc,none": 44.836488812392425
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 34.11764705882353,
          "metrics": {
           "acc,none": 34.11764705882353
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 47.474747474747474,
          "metrics": {
           "acc,none": 47.474747474747474
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 45.97701149425287,
          "metrics": {
           "acc,none": 45.97701149425287
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 25.0,
          "metrics": {
           "acc,none": 25.0
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 41.37931034482759,
          "metrics": {
           "acc,none": 41.37931034482759
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 57.57575757575758,
          "metrics": {
           "acc,none": 57.57575757575758
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 68.75,
          "metrics": {
           "acc,none": 68.75
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 51.0,
          "metrics": {
           "acc,none": 51.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 43.333333333333336,
          "metrics": {
           "acc,none": 43.333333333333336
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 50.51546391752577,
          "metrics": {
           "acc,none": 50.51546391752577
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 36.95652173913043,
          "metrics": {
           "acc,none": 36.95652173913043
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 28.28282828282828,
          "metrics": {
           "acc,none": 28.28282828282828
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 53.48837209302325,
          "metrics": {
           "acc,none": 53.48837209302325
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 45.94594594594595,
        "metrics": {
         "acc,none": 45.94594594594595
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 28.865979381443296,
          "metrics": {
           "acc,none": 28.865979381443296
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 48.0,
          "metrics": {
           "acc,none": 48.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 42.0,
          "metrics": {
           "acc,none": 42.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 42.2680412371134,
          "metrics": {
           "acc,none": 42.2680412371134
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 41.83673469387755,
          "metrics": {
           "acc,none": 41.83673469387755
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 54.166666666666664,
          "metrics": {
           "acc,none": 54.166666666666664
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 49.382716049382715,
          "metrics": {
           "acc,none": 49.382716049382715
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 42.70833333333333,
          "metrics": {
           "acc,none": 42.70833333333333
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 48.35164835164835,
          "metrics": {
           "acc,none": 48.35164835164835
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 37.234042553191486,
          "metrics": {
           "acc,none": 37.234042553191486
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 56.12244897959183,
          "metrics": {
           "acc,none": 56.12244897959183
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 60.60606060606061,
          "metrics": {
           "acc,none": 60.60606060606061
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 45.36423841059602,
        "metrics": {
         "acc,none": 45.36423841059602
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 29.88505747126437,
          "metrics": {
           "acc,none": 29.88505747126437
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 38.46153846153847,
          "metrics": {
           "acc,none": 38.46153846153847
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 34.0,
          "metrics": {
           "acc,none": 34.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 49.494949494949495,
          "metrics": {
           "acc,none": 49.494949494949495
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 70.52631578947368,
          "metrics": {
           "acc,none": 70.52631578947368
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 51.515151515151516,
          "metrics": {
           "acc,none": 51.515151515151516
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 59.45945945945946,
          "metrics": {
           "acc,none": 59.45945945945946
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 47.91666666666667,
          "metrics": {
           "acc,none": 47.91666666666667
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 30.927835051546392,
          "metrics": {
           "acc,none": 30.927835051546392
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 48.31460674157304,
          "metrics": {
           "acc,none": 48.31460674157304
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 43.0,
          "metrics": {
           "acc,none": 43.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 34.146341463414636,
          "metrics": {
           "acc,none": 34.146341463414636
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 52.52525252525253,
          "metrics": {
           "acc,none": 52.52525252525253
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 39.52175834055544,
      "metrics": {
       "acc,none": 39.52175834055544
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 54.93291239147593,
      "metrics": {
       "acc,none": 54.93291239147593
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 65.64099999999999,
      "metrics": {
       "judge_score": 65.64099999999999,
       "first_turn_judge_score": 66.154,
       "second_turn_judge_score": 65.12800000000001
      },
      "children": [
       {
        "name": "writing",
        "value": 72.0,
        "metrics": {
         "second_turn_judge_score": 72.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 74.0,
        "metrics": {
         "second_turn_judge_score": 74.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 54.0,
        "metrics": {
         "second_turn_judge_score": 54.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 61.111000000000004,
        "metrics": {
         "second_turn_judge_score": 61.111000000000004
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 54.0,
        "metrics": {
         "second_turn_judge_score": 54.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 50.0,
        "metrics": {
         "second_turn_judge_score": 50.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 74.0,
        "metrics": {
         "second_turn_judge_score": 74.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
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
      "value": 74.69,
      "metrics": {
       "prompt_level_strict": 70.24000000000001,
       "inst_level_strict": 79.14,
       "prompt_level_loose": 73.2,
       "inst_level_loose": 81.53
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 70.24000000000001,
        "metrics": {
         "Prompt-level strict": 70.24000000000001
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 79.14,
        "metrics": {
         "Instruction-level strict": 79.14
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 73.2,
        "metrics": {
         "Prompt-level loose": 73.2
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 81.53,
        "metrics": {
         "Instruction-level loose": 81.53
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
      "value": 52.239999999999995,
      "metrics": {
       "accuracy": 52.239999999999995
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 49.66,
        "metrics": {
         "accuracy": 49.66
        },
        "children": [
         {
          "name": "live_simple",
          "value": 52.71,
          "metrics": {
           "accuracy": 52.71
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 49.19,
          "metrics": {
           "accuracy": 49.19
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 43.75,
          "metrics": {
           "accuracy": 43.75
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 41.67,
          "metrics": {
           "accuracy": 41.67
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 67.47999999999999,
        "metrics": {
         "accuracy": 67.47999999999999
        },
        "children": [
         {
          "name": "simple",
          "value": 82.75,
          "metrics": {
           "accuracy": 82.75
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 77.0,
          "metrics": {
           "accuracy": 77.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 55.00000000000001,
          "metrics": {
           "accuracy": 55.00000000000001
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 50.5,
          "metrics": {
           "accuracy": 50.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 54.0,
          "metrics": {
           "accuracy": 54.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 52.0,
          "metrics": {
           "accuracy": 52.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 0.37,
        "metrics": {
         "accuracy": 0.37
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 0.5,
          "metrics": {
           "accuracy": 0.5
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
          "value": 0.5,
          "metrics": {
           "accuracy": 0.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 0.5,
          "metrics": {
           "accuracy": 0.5
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 76.32,
        "metrics": {
         "accuracy": 76.32
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 69.17,
          "metrics": {
           "accuracy": 69.17
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 78.46,
          "metrics": {
           "accuracy": 78.46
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
   "id": "LiquidAI__LFM2.5-8B-A1B-GGUF__Q4_K_M",
   "name": "LFM2.5-8B-A1B-GGUF",
   "generated_at": "2026-12-16T00:18:29",
   "groups": {
    "general": 46.98086005109698,
    "chat": 71.646,
    "ifeval": 86.77,
    "tools": 70.27
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 22.781569965870307,
      "metrics": {
       "acc,none": 20.989761092150168,
       "acc_norm,none": 22.781569965870307
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 87.19,
      "metrics": {
       "accuracy": 87.19
      },
      "children": [
       {
        "name": "main",
        "value": 87.19,
        "metrics": {
         "accuracy": 87.19
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 40.87831109340769,
      "metrics": {
       "acc,none": 34.21629157538339,
       "acc_norm,none": 40.87831109340769
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 33.37711069418386,
      "metrics": {
       "acc,none": 33.37711069418386
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 32.21180364037507,
        "metrics": {
         "acc,none": 32.21180364037507
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 28.08988764044944,
          "metrics": {
           "acc,none": 28.08988764044944
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 29.292929292929294,
          "metrics": {
           "acc,none": 29.292929292929294
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 40.42553191489361,
          "metrics": {
           "acc,none": 40.42553191489361
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 33.6734693877551,
          "metrics": {
           "acc,none": 33.6734693877551
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 37.333333333333336,
          "metrics": {
           "acc,none": 37.333333333333336
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 31.958762886597935,
          "metrics": {
           "acc,none": 31.958762886597935
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 27.27272727272727,
          "metrics": {
           "acc,none": 27.27272727272727
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 39.0,
          "metrics": {
           "acc,none": 39.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 36.08247422680412,
          "metrics": {
           "acc,none": 36.08247422680412
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 22.82608695652174,
          "metrics": {
           "acc,none": 22.82608695652174
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 27.55102040816326,
          "metrics": {
           "acc,none": 27.55102040816326
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 29.896907216494846,
          "metrics": {
           "acc,none": 29.896907216494846
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 40.0,
          "metrics": {
           "acc,none": 40.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 39.39393939393939,
          "metrics": {
           "acc,none": 39.39393939393939
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 24.0,
          "metrics": {
           "acc,none": 24.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 23.0,
          "metrics": {
           "acc,none": 23.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 34.02061855670103,
          "metrics": {
           "acc,none": 34.02061855670103
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 45.91836734693878,
          "metrics": {
           "acc,none": 45.91836734693878
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 22.47191011235955,
          "metrics": {
           "acc,none": 22.47191011235955
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 32.70223752151463,
        "metrics": {
         "acc,none": 32.70223752151463
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 35.294117647058826,
          "metrics": {
           "acc,none": 35.294117647058826
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 33.33333333333333,
          "metrics": {
           "acc,none": 33.33333333333333
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 39.08045977011494,
          "metrics": {
           "acc,none": 39.08045977011494
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 26.136363636363637,
          "metrics": {
           "acc,none": 26.136363636363637
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 21.839080459770116,
          "metrics": {
           "acc,none": 21.839080459770116
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 34.34343434343434,
          "metrics": {
           "acc,none": 34.34343434343434
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 34.375,
          "metrics": {
           "acc,none": 34.375
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 34.0,
          "metrics": {
           "acc,none": 34.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 32.22222222222222,
          "metrics": {
           "acc,none": 32.22222222222222
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 32.98969072164948,
          "metrics": {
           "acc,none": 32.98969072164948
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 20.652173913043477,
          "metrics": {
           "acc,none": 20.652173913043477
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 47.474747474747474,
          "metrics": {
           "acc,none": 47.474747474747474
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 30.23255813953488,
          "metrics": {
           "acc,none": 30.23255813953488
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 33.74019180470793,
        "metrics": {
         "acc,none": 33.74019180470793
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 28.865979381443296,
          "metrics": {
           "acc,none": 28.865979381443296
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 40.0,
          "metrics": {
           "acc,none": 40.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 36.0,
          "metrics": {
           "acc,none": 36.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 32.98969072164948,
          "metrics": {
           "acc,none": 32.98969072164948
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 28.57142857142857,
          "metrics": {
           "acc,none": 28.57142857142857
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 40.625,
          "metrics": {
           "acc,none": 40.625
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 32.098765432098766,
          "metrics": {
           "acc,none": 32.098765432098766
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 27.083333333333332,
          "metrics": {
           "acc,none": 27.083333333333332
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 23.076923076923077,
          "metrics": {
           "acc,none": 23.076923076923077
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 37.234042553191486,
          "metrics": {
           "acc,none": 37.234042553191486
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 41.83673469387755,
          "metrics": {
           "acc,none": 41.83673469387755
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 35.35353535353536,
          "metrics": {
           "acc,none": 35.35353535353536
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 35.430463576158935,
        "metrics": {
         "acc,none": 35.430463576158935
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 27.586206896551722,
          "metrics": {
           "acc,none": 27.586206896551722
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 48.35164835164835,
          "metrics": {
           "acc,none": 48.35164835164835
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 47.0,
          "metrics": {
           "acc,none": 47.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 43.43434343434344,
          "metrics": {
           "acc,none": 43.43434343434344
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 25.263157894736842,
          "metrics": {
           "acc,none": 25.263157894736842
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 35.35353535353536,
          "metrics": {
           "acc,none": 35.35353535353536
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 37.83783783783784,
          "metrics": {
           "acc,none": 37.83783783783784
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 35.41666666666667,
          "metrics": {
           "acc,none": 35.41666666666667
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 27.835051546391753,
          "metrics": {
           "acc,none": 27.835051546391753
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 33.70786516853933,
          "metrics": {
           "acc,none": 33.70786516853933
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 33.0,
          "metrics": {
           "acc,none": 33.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 36.58536585365854,
          "metrics": {
           "acc,none": 36.58536585365854
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 29.292929292929294,
          "metrics": {
           "acc,none": 29.292929292929294
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 46.35587968177038,
      "metrics": {
       "acc,none": 46.35587968177038
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 51.302288871349646,
      "metrics": {
       "acc,none": 51.302288871349646
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 71.646,
      "metrics": {
       "judge_score": 71.646,
       "first_turn_judge_score": 69.494,
       "second_turn_judge_score": 73.797
      },
      "children": [
       {
        "name": "writing",
        "value": 79.0,
        "metrics": {
         "second_turn_judge_score": 79.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 81.0,
        "metrics": {
         "second_turn_judge_score": 81.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 70.0,
        "metrics": {
         "second_turn_judge_score": 70.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 78.889,
        "metrics": {
         "second_turn_judge_score": 78.889
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 61.0,
        "metrics": {
         "second_turn_judge_score": 61.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 69.0,
        "metrics": {
         "second_turn_judge_score": 69.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 73.0,
        "metrics": {
         "second_turn_judge_score": 73.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 79.0,
        "metrics": {
         "second_turn_judge_score": 79.0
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
      "value": 86.77,
      "metrics": {
       "prompt_level_strict": 85.77,
       "inst_level_strict": 87.77000000000001,
       "prompt_level_loose": 86.50999999999999,
       "inst_level_loose": 88.25
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 85.77,
        "metrics": {
         "Prompt-level strict": 85.77
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 87.77000000000001,
        "metrics": {
         "Instruction-level strict": 87.77000000000001
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 86.50999999999999,
        "metrics": {
         "Prompt-level loose": 86.50999999999999
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 88.25,
        "metrics": {
         "Instruction-level loose": 88.25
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
      "value": 70.27,
      "metrics": {
       "accuracy": 70.27
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 75.13,
        "metrics": {
         "accuracy": 75.13
        },
        "children": [
         {
          "name": "live_simple",
          "value": 76.36,
          "metrics": {
           "accuracy": 76.36
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 74.92999999999999,
          "metrics": {
           "accuracy": 74.92999999999999
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 68.75,
          "metrics": {
           "accuracy": 68.75
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 75.0,
          "metrics": {
           "accuracy": 75.0
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 83.04,
        "metrics": {
         "accuracy": 83.04
        },
        "children": [
         {
          "name": "simple",
          "value": 91.5,
          "metrics": {
           "accuracy": 91.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 91.5,
          "metrics": {
           "accuracy": 91.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 82.0,
          "metrics": {
           "accuracy": 82.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 84.0,
          "metrics": {
           "accuracy": 84.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 54.0,
          "metrics": {
           "accuracy": 54.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 40.0,
          "metrics": {
           "accuracy": 40.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 21.59,
        "metrics": {
         "accuracy": 21.59
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 24.5,
          "metrics": {
           "accuracy": 24.5
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 26.5,
          "metrics": {
           "accuracy": 26.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 21.0,
          "metrics": {
           "accuracy": 21.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 14.06,
          "metrics": {
           "accuracy": 14.06
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 85.44,
        "metrics": {
         "accuracy": 85.44
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 89.17,
          "metrics": {
           "accuracy": 89.17
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 84.81,
          "metrics": {
           "accuracy": 84.81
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
   "id": "LiquidAI__LFM3-1.7B-GGUF__Q4_K_M",
   "name": "LFM3-1.7B-GGUF",
   "generated_at": "2026-12-16T03:21:57",
   "groups": {
    "general": 54.43185556703168,
    "chat": 81.218,
    "ifeval": 77.22,
    "tools": 62.07
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 23.976109215017065,
      "metrics": {
       "acc,none": 21.928327645051194,
       "acc_norm,none": 23.976109215017065
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 87.87,
      "metrics": {
       "accuracy": 87.87
      },
      "children": [
       {
        "name": "main",
        "value": 87.87,
        "metrics": {
         "accuracy": 87.87
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 52.87791276638119,
      "metrics": {
       "acc,none": 40.56960764787891,
       "acc_norm,none": 52.87791276638119
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 53.95872420262664,
      "metrics": {
       "acc,none": 53.95872420262664
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 46.88361831218974,
        "metrics": {
         "acc,none": 46.88361831218974
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 42.69662921348314,
          "metrics": {
           "acc,none": 42.69662921348314
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 46.464646464646464,
          "metrics": {
           "acc,none": 46.464646464646464
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 55.319148936170215,
          "metrics": {
           "acc,none": 55.319148936170215
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 62.244897959183675,
          "metrics": {
           "acc,none": 62.244897959183675
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 46.666666666666664,
          "metrics": {
           "acc,none": 46.666666666666664
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 43.29896907216495,
          "metrics": {
           "acc,none": 43.29896907216495
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 43.43434343434344,
          "metrics": {
           "acc,none": 43.43434343434344
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 31.0,
          "metrics": {
           "acc,none": 31.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 63.91752577319587,
          "metrics": {
           "acc,none": 63.91752577319587
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 46.73913043478261,
          "metrics": {
           "acc,none": 46.73913043478261
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 55.10204081632652,
          "metrics": {
           "acc,none": 55.10204081632652
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 39.175257731958766,
          "metrics": {
           "acc,none": 39.175257731958766
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 65.26315789473685,
          "metrics": {
           "acc,none": 65.26315789473685
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 44.44444444444444,
          "metrics": {
           "acc,none": 44.44444444444444
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 51.0,
          "metrics": {
           "acc,none": 51.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 31.0,
          "metrics": {
           "acc,none": 31.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 39.175257731958766,
          "metrics": {
           "acc,none": 39.175257731958766
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 41.83673469387755,
          "metrics": {
           "acc,none": 41.83673469387755
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 42.69662921348314,
          "metrics": {
           "acc,none": 42.69662921348314
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 58.519793459552496,
        "metrics": {
         "acc,none": 58.519793459552496
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 61.1764705882353,
          "metrics": {
           "acc,none": 61.1764705882353
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 55.55555555555556,
          "metrics": {
           "acc,none": 55.55555555555556
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 51.724137931034484,
          "metrics": {
           "acc,none": 51.724137931034484
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 34.090909090909086,
          "metrics": {
           "acc,none": 34.090909090909086
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 56.32183908045977,
          "metrics": {
           "acc,none": 56.32183908045977
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 58.58585858585859,
          "metrics": {
           "acc,none": 58.58585858585859
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 78.125,
          "metrics": {
           "acc,none": 78.125
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 69.0,
          "metrics": {
           "acc,none": 69.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 64.44444444444444,
          "metrics": {
           "acc,none": 64.44444444444444
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 71.1340206185567,
          "metrics": {
           "acc,none": 71.1340206185567
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 41.30434782608695,
          "metrics": {
           "acc,none": 41.30434782608695
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 50.505050505050505,
          "metrics": {
           "acc,none": 50.505050505050505
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 74.4186046511628,
          "metrics": {
           "acc,none": 74.4186046511628
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 55.97210113339146,
        "metrics": {
         "acc,none": 55.97210113339146
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 31.958762886597935,
          "metrics": {
           "acc,none": 31.958762886597935
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 57.99999999999999,
          "metrics": {
           "acc,none": 57.99999999999999
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 56.00000000000001,
          "metrics": {
           "acc,none": 56.00000000000001
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 55.670103092783506,
          "metrics": {
           "acc,none": 55.670103092783506
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 60.204081632653065,
          "metrics": {
           "acc,none": 60.204081632653065
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 62.5,
          "metrics": {
           "acc,none": 62.5
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 56.79012345679012,
          "metrics": {
           "acc,none": 56.79012345679012
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 44.79166666666667,
          "metrics": {
           "acc,none": 44.79166666666667
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 50.54945054945055,
          "metrics": {
           "acc,none": 50.54945054945055
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 59.57446808510638,
          "metrics": {
           "acc,none": 59.57446808510638
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 66.3265306122449,
          "metrics": {
           "acc,none": 66.3265306122449
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 68.68686868686868,
          "metrics": {
           "acc,none": 68.68686868686868
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 58.27814569536424,
        "metrics": {
         "acc,none": 58.27814569536424
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 44.827586206896555,
          "metrics": {
           "acc,none": 44.827586206896555
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 73.62637362637363,
          "metrics": {
           "acc,none": 73.62637362637363
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 63.0,
          "metrics": {
           "acc,none": 63.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 67.67676767676768,
          "metrics": {
           "acc,none": 67.67676767676768
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 72.63157894736842,
          "metrics": {
           "acc,none": 72.63157894736842
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 62.62626262626263,
          "metrics": {
           "acc,none": 62.62626262626263
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 66.21621621621621,
          "metrics": {
           "acc,none": 66.21621621621621
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 61.458333333333336,
          "metrics": {
           "acc,none": 61.458333333333336
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 30.927835051546392,
          "metrics": {
           "acc,none": 30.927835051546392
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 60.67415730337079,
          "metrics": {
           "acc,none": 60.67415730337079
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 59.0,
          "metrics": {
           "acc,none": 59.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 31.70731707317073,
          "metrics": {
           "acc,none": 31.70731707317073
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 60.60606060606061,
          "metrics": {
           "acc,none": 60.60606060606061
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 52.501915237107575,
      "metrics": {
       "acc,none": 52.501915237107575
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 55.406471981057614,
      "metrics": {
       "acc,none": 55.406471981057614
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 81.218,
      "metrics": {
       "judge_score": 81.218,
       "first_turn_judge_score": 82.564,
       "second_turn_judge_score": 79.872
      },
      "children": [
       {
        "name": "writing",
        "value": 81.0,
        "metrics": {
         "second_turn_judge_score": 81.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 83.0,
        "metrics": {
         "second_turn_judge_score": 83.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 64.0,
        "metrics": {
         "second_turn_judge_score": 64.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 82.22200000000001,
        "metrics": {
         "second_turn_judge_score": 82.22200000000001
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 78.0,
        "metrics": {
         "second_turn_judge_score": 78.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 77.778,
        "metrics": {
         "second_turn_judge_score": 77.778
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 89.0,
        "metrics": {
         "second_turn_judge_score": 89.0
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
      "value": 77.22,
      "metrics": {
       "prompt_level_strict": 73.38,
       "inst_level_strict": 81.06,
       "prompt_level_loose": 79.11,
       "inst_level_loose": 85.13
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 73.38,
        "metrics": {
         "Prompt-level strict": 73.38
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 81.06,
        "metrics": {
         "Instruction-level strict": 81.06
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 79.11,
        "metrics": {
         "Prompt-level loose": 79.11
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 85.13,
        "metrics": {
         "Instruction-level loose": 85.13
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
      "value": 62.07,
      "metrics": {
       "accuracy": 62.07
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 74.53999999999999,
        "metrics": {
         "accuracy": 74.53999999999999
        },
        "children": [
         {
          "name": "live_simple",
          "value": 74.42,
          "metrics": {
           "accuracy": 74.42
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 75.12,
          "metrics": {
           "accuracy": 75.12
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 75.0,
          "metrics": {
           "accuracy": 75.0
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 50.0,
          "metrics": {
           "accuracy": 50.0
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 84.61,
        "metrics": {
         "accuracy": 84.61
        },
        "children": [
         {
          "name": "simple",
          "value": 92.75,
          "metrics": {
           "accuracy": 92.75
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 93.0,
          "metrics": {
           "accuracy": 93.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 81.5,
          "metrics": {
           "accuracy": 81.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 80.0,
          "metrics": {
           "accuracy": 80.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 59.0,
          "metrics": {
           "accuracy": 59.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 68.0,
          "metrics": {
           "accuracy": 68.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 12.97,
        "metrics": {
         "accuracy": 12.97
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 14.499999999999998,
          "metrics": {
           "accuracy": 14.499999999999998
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 10.0,
          "metrics": {
           "accuracy": 10.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 12.5,
          "metrics": {
           "accuracy": 12.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 14.95,
          "metrics": {
           "accuracy": 14.95
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 58.77,
        "metrics": {
         "accuracy": 58.77
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 56.25,
          "metrics": {
           "accuracy": 56.25
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 83.33,
          "metrics": {
           "accuracy": 83.33
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 58.96,
          "metrics": {
           "accuracy": 58.96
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
   "id": "openbmb__MiniCPM5-1B-GGUF__Q4_K_M",
   "name": "MiniCPM5-1B-GGUF",
   "generated_at": "2026-12-17T04:52:06",
   "groups": {
    "general": 46.21031773307468,
    "chat": 74.10300000000001,
    "ifeval": 67.17,
    "tools": 54.06999999999999
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 33.27645051194539,
      "metrics": {
       "acc,none": 32.508532423208194,
       "acc_norm,none": 33.27645051194539
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 42.15,
      "metrics": {
       "accuracy": 42.15
      },
      "children": [
       {
        "name": "main",
        "value": 42.15,
        "metrics": {
         "accuracy": 42.15
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 46.863174666401115,
      "metrics": {
       "acc,none": 37.213702449711214,
       "acc_norm,none": 46.863174666401115
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 53.65853658536586,
      "metrics": {
       "acc,none": 53.65853658536586
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 45.50468836183122,
        "metrics": {
         "acc,none": 45.50468836183122
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 29.213483146067414,
          "metrics": {
           "acc,none": 29.213483146067414
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 51.515151515151516,
          "metrics": {
           "acc,none": 51.515151515151516
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 58.51063829787234,
          "metrics": {
           "acc,none": 58.51063829787234
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 56.12244897959183,
          "metrics": {
           "acc,none": 56.12244897959183
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 52.0,
          "metrics": {
           "acc,none": 52.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 45.36082474226804,
          "metrics": {
           "acc,none": 45.36082474226804
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 42.42424242424242,
          "metrics": {
           "acc,none": 42.42424242424242
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 31.0,
          "metrics": {
           "acc,none": 31.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 58.76288659793815,
          "metrics": {
           "acc,none": 58.76288659793815
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 35.869565217391305,
          "metrics": {
           "acc,none": 35.869565217391305
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 51.02040816326531,
          "metrics": {
           "acc,none": 51.02040816326531
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 43.29896907216495,
          "metrics": {
           "acc,none": 43.29896907216495
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 58.94736842105262,
          "metrics": {
           "acc,none": 58.94736842105262
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 48.484848484848484,
          "metrics": {
           "acc,none": 48.484848484848484
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 51.0,
          "metrics": {
           "acc,none": 51.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 41.0,
          "metrics": {
           "acc,none": 41.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 37.11340206185567,
          "metrics": {
           "acc,none": 37.11340206185567
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 41.83673469387755,
          "metrics": {
           "acc,none": 41.83673469387755
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 30.337078651685395,
          "metrics": {
           "acc,none": 30.337078651685395
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 58.0895008605852,
        "metrics": {
         "acc,none": 58.0895008605852
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 47.05882352941176,
          "metrics": {
           "acc,none": 47.05882352941176
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 60.60606060606061,
          "metrics": {
           "acc,none": 60.60606060606061
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 55.172413793103445,
          "metrics": {
           "acc,none": 55.172413793103445
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 31.818181818181817,
          "metrics": {
           "acc,none": 31.818181818181817
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 51.724137931034484,
          "metrics": {
           "acc,none": 51.724137931034484
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 74.74747474747475,
          "metrics": {
           "acc,none": 74.74747474747475
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 76.04166666666666,
          "metrics": {
           "acc,none": 76.04166666666666
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 64.0,
          "metrics": {
           "acc,none": 64.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 68.88888888888889,
          "metrics": {
           "acc,none": 68.88888888888889
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 60.824742268041234,
          "metrics": {
           "acc,none": 60.824742268041234
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 44.565217391304344,
          "metrics": {
           "acc,none": 44.565217391304344
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 52.52525252525253,
          "metrics": {
           "acc,none": 52.52525252525253
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 67.44186046511628,
          "metrics": {
           "acc,none": 67.44186046511628
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 57.454228421970356,
        "metrics": {
         "acc,none": 57.454228421970356
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 30.927835051546392,
          "metrics": {
           "acc,none": 30.927835051546392
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 56.00000000000001,
          "metrics": {
           "acc,none": 56.00000000000001
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 64.0,
          "metrics": {
           "acc,none": 64.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 51.546391752577314,
          "metrics": {
           "acc,none": 51.546391752577314
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 61.224489795918366,
          "metrics": {
           "acc,none": 61.224489795918366
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 65.625,
          "metrics": {
           "acc,none": 65.625
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 61.72839506172839,
          "metrics": {
           "acc,none": 61.72839506172839
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 57.14285714285714,
          "metrics": {
           "acc,none": 57.14285714285714
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 58.51063829787234,
          "metrics": {
           "acc,none": 58.51063829787234
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 64.28571428571429,
          "metrics": {
           "acc,none": 64.28571428571429
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 68.68686868686868,
          "metrics": {
           "acc,none": 68.68686868686868
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 58.02980132450332,
        "metrics": {
         "acc,none": 58.02980132450332
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 33.33333333333333,
          "metrics": {
           "acc,none": 33.33333333333333
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 67.03296703296702,
          "metrics": {
           "acc,none": 67.03296703296702
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 63.0,
          "metrics": {
           "acc,none": 63.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 72.72727272727273,
          "metrics": {
           "acc,none": 72.72727272727273
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 76.84210526315789,
          "metrics": {
           "acc,none": 76.84210526315789
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 66.66666666666666,
          "metrics": {
           "acc,none": 66.66666666666666
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 71.62162162162163,
          "metrics": {
           "acc,none": 71.62162162162163
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 51.041666666666664,
          "metrics": {
           "acc,none": 51.041666666666664
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 19.587628865979383,
          "metrics": {
           "acc,none": 19.587628865979383
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 57.30337078651685,
          "metrics": {
           "acc,none": 57.30337078651685
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 65.0,
          "metrics": {
           "acc,none": 65.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 36.58536585365854,
          "metrics": {
           "acc,none": 36.58536585365854
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 70.70707070707071,
          "metrics": {
           "acc,none": 70.70707070707071
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 45.118006671042,
      "metrics": {
       "acc,none": 45.118006671042
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 56.19573796369376,
      "metrics": {
       "acc,none": 56.19573796369376
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 74.10300000000001,
      "metrics": {
       "judge_score": 74.10300000000001,
       "first_turn_judge_score": 75.128,
       "second_turn_judge_score": 73.077
      },
      "children": [
       {
        "name": "writing",
        "value": 74.0,
        "metrics": {
         "second_turn_judge_score": 74.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 65.99999999999999,
        "metrics": {
         "second_turn_judge_score": 65.99999999999999
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 73.0,
        "metrics": {
         "second_turn_judge_score": 73.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 75.556,
        "metrics": {
         "second_turn_judge_score": 75.556
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 69.0,
        "metrics": {
         "second_turn_judge_score": 69.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 73.333,
        "metrics": {
         "second_turn_judge_score": 73.333
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 73.0,
        "metrics": {
         "second_turn_judge_score": 73.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 81.0,
        "metrics": {
         "second_turn_judge_score": 81.0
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
      "value": 67.17,
      "metrics": {
       "prompt_level_strict": 61.919999999999995,
       "inst_level_strict": 72.42,
       "prompt_level_loose": 65.62,
       "inst_level_loose": 75.42
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 61.919999999999995,
        "metrics": {
         "Prompt-level strict": 61.919999999999995
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 72.42,
        "metrics": {
         "Instruction-level strict": 72.42
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 65.62,
        "metrics": {
         "Prompt-level loose": 65.62
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 75.42,
        "metrics": {
         "Instruction-level loose": 75.42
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
      "value": 54.06999999999999,
      "metrics": {
       "accuracy": 54.06999999999999
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 52.33,
        "metrics": {
         "accuracy": 52.33
        },
        "children": [
         {
          "name": "live_simple",
          "value": 51.94,
          "metrics": {
           "accuracy": 51.94
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 53.37,
          "metrics": {
           "accuracy": 53.37
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 25.0,
          "metrics": {
           "accuracy": 25.0
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 29.17,
          "metrics": {
           "accuracy": 29.17
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 71.57,
        "metrics": {
         "accuracy": 71.57
        },
        "children": [
         {
          "name": "simple",
          "value": 83.0,
          "metrics": {
           "accuracy": 83.0
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 82.0,
          "metrics": {
           "accuracy": 82.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 68.5,
          "metrics": {
           "accuracy": 68.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 66.5,
          "metrics": {
           "accuracy": 66.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 36.0,
          "metrics": {
           "accuracy": 36.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 42.0,
          "metrics": {
           "accuracy": 42.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 1.54,
        "metrics": {
         "accuracy": 1.54
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 1.5,
          "metrics": {
           "accuracy": 1.5
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 1.5,
          "metrics": {
           "accuracy": 1.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 2.0,
          "metrics": {
           "accuracy": 2.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 1.13,
          "metrics": {
           "accuracy": 1.13
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 74.3,
        "metrics": {
         "accuracy": 74.3
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 80.0,
          "metrics": {
           "accuracy": 80.0
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 77.78,
          "metrics": {
           "accuracy": 77.78
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 72.68,
          "metrics": {
           "accuracy": 72.68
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
   "id": "openbmb__MiniCPM5-2B-GGUF__Q4_K_M",
   "name": "MiniCPM5-2B-GGUF",
   "generated_at": "2026-12-17T06:16:44",
   "groups": {
    "general": 59.0122018318881,
    "chat": 78.33300000000001,
    "ifeval": 87.76,
    "tools": 60.660000000000004
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 43.25938566552901,
      "metrics": {
       "acc,none": 41.04095563139932,
       "acc_norm,none": 43.25938566552901
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 86.81,
      "metrics": {
       "accuracy": 86.81
      },
      "children": [
       {
        "name": "main",
        "value": 86.81,
        "metrics": {
         "accuracy": 86.81
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 56.69189404501095,
      "metrics": {
       "acc,none": 43.63672575184226,
       "acc_norm,none": 56.69189404501095
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 58.19887429643528,
      "metrics": {
       "acc,none": 58.19887429643528
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 50.35852178709321,
        "metrics": {
         "acc,none": 50.35852178709321
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 35.95505617977528,
          "metrics": {
           "acc,none": 35.95505617977528
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 55.55555555555556,
          "metrics": {
           "acc,none": 55.55555555555556
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 62.76595744680851,
          "metrics": {
           "acc,none": 62.76595744680851
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 64.28571428571429,
          "metrics": {
           "acc,none": 64.28571428571429
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 46.666666666666664,
          "metrics": {
           "acc,none": 46.666666666666664
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 40.20618556701031,
          "metrics": {
           "acc,none": 40.20618556701031
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 40.4040404040404,
          "metrics": {
           "acc,none": 40.4040404040404
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 38.0,
          "metrics": {
           "acc,none": 38.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 61.855670103092784,
          "metrics": {
           "acc,none": 61.855670103092784
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 52.17391304347826,
          "metrics": {
           "acc,none": 52.17391304347826
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 58.16326530612245,
          "metrics": {
           "acc,none": 58.16326530612245
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 43.29896907216495,
          "metrics": {
           "acc,none": 43.29896907216495
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 73.68421052631578,
          "metrics": {
           "acc,none": 73.68421052631578
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 47.474747474747474,
          "metrics": {
           "acc,none": 47.474747474747474
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 67.0,
          "metrics": {
           "acc,none": 67.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 41.0,
          "metrics": {
           "acc,none": 41.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 44.329896907216494,
          "metrics": {
           "acc,none": 44.329896907216494
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 44.89795918367347,
          "metrics": {
           "acc,none": 44.89795918367347
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 37.07865168539326,
          "metrics": {
           "acc,none": 37.07865168539326
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 62.22030981067126,
        "metrics": {
         "acc,none": 62.22030981067126
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 52.94117647058824,
          "metrics": {
           "acc,none": 52.94117647058824
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 64.64646464646465,
          "metrics": {
           "acc,none": 64.64646464646465
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 65.51724137931035,
          "metrics": {
           "acc,none": 65.51724137931035
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 34.090909090909086,
          "metrics": {
           "acc,none": 34.090909090909086
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 54.02298850574713,
          "metrics": {
           "acc,none": 54.02298850574713
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 67.67676767676768,
          "metrics": {
           "acc,none": 67.67676767676768
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 88.54166666666666,
          "metrics": {
           "acc,none": 88.54166666666666
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 67.0,
          "metrics": {
           "acc,none": 67.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 65.55555555555556,
          "metrics": {
           "acc,none": 65.55555555555556
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 69.0721649484536,
          "metrics": {
           "acc,none": 69.0721649484536
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 45.65217391304348,
          "metrics": {
           "acc,none": 45.65217391304348
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 62.62626262626263,
          "metrics": {
           "acc,none": 62.62626262626263
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 72.09302325581395,
          "metrics": {
           "acc,none": 72.09302325581395
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 61.46469049694856,
        "metrics": {
         "acc,none": 61.46469049694856
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 35.051546391752574,
          "metrics": {
           "acc,none": 35.051546391752574
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 67.0,
          "metrics": {
           "acc,none": 67.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 66.0,
          "metrics": {
           "acc,none": 66.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 48.45360824742268,
          "metrics": {
           "acc,none": 48.45360824742268
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 70.40816326530613,
          "metrics": {
           "acc,none": 70.40816326530613
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 80.20833333333334,
          "metrics": {
           "acc,none": 80.20833333333334
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 76.5432098765432,
          "metrics": {
           "acc,none": 76.5432098765432
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 54.166666666666664,
          "metrics": {
           "acc,none": 54.166666666666664
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 54.94505494505495,
          "metrics": {
           "acc,none": 54.94505494505495
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 52.12765957446809,
          "metrics": {
           "acc,none": 52.12765957446809
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 61.224489795918366,
          "metrics": {
           "acc,none": 61.224489795918366
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 72.72727272727273,
          "metrics": {
           "acc,none": 72.72727272727273
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 62.996688741721854,
        "metrics": {
         "acc,none": 62.996688741721854
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 37.93103448275862,
          "metrics": {
           "acc,none": 37.93103448275862
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 74.72527472527473,
          "metrics": {
           "acc,none": 74.72527472527473
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 75.0,
          "metrics": {
           "acc,none": 75.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 76.76767676767676,
          "metrics": {
           "acc,none": 76.76767676767676
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 67.36842105263158,
          "metrics": {
           "acc,none": 67.36842105263158
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 68.68686868686868,
          "metrics": {
           "acc,none": 68.68686868686868
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 83.78378378378379,
          "metrics": {
           "acc,none": 83.78378378378379
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 64.58333333333334,
          "metrics": {
           "acc,none": 64.58333333333334
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 19.587628865979383,
          "metrics": {
           "acc,none": 19.587628865979383
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 65.1685393258427,
          "metrics": {
           "acc,none": 65.1685393258427
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 72.0,
          "metrics": {
           "acc,none": 72.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 35.36585365853659,
          "metrics": {
           "acc,none": 35.36585365853659
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 75.75757575757575,
          "metrics": {
           "acc,none": 75.75757575757575
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 50.94415406406922,
      "metrics": {
       "acc,none": 50.94415406406922
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 58.16890292028414,
      "metrics": {
       "acc,none": 58.16890292028414
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 78.33300000000001,
      "metrics": {
       "judge_score": 78.33300000000001,
       "first_turn_judge_score": 80.769,
       "second_turn_judge_score": 75.89699999999999
      },
      "children": [
       {
        "name": "writing",
        "value": 63.0,
        "metrics": {
         "second_turn_judge_score": 63.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 74.0,
        "metrics": {
         "second_turn_judge_score": 74.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 81.0,
        "metrics": {
         "second_turn_judge_score": 81.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 81.0,
        "metrics": {
         "second_turn_judge_score": 81.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 68.889,
        "metrics": {
         "second_turn_judge_score": 68.889
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 78.0,
        "metrics": {
         "second_turn_judge_score": 78.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 81.111,
        "metrics": {
         "second_turn_judge_score": 81.111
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
      "value": 87.76,
      "metrics": {
       "prompt_level_strict": 85.95,
       "inst_level_strict": 89.57000000000001,
       "prompt_level_loose": 87.62,
       "inst_level_loose": 91.36999999999999
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 85.95,
        "metrics": {
         "Prompt-level strict": 85.95
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 89.57000000000001,
        "metrics": {
         "Instruction-level strict": 89.57000000000001
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 87.62,
        "metrics": {
         "Prompt-level loose": 87.62
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 91.36999999999999,
        "metrics": {
         "Instruction-level loose": 91.36999999999999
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
      "value": 60.660000000000004,
      "metrics": {
       "accuracy": 60.660000000000004
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 62.53999999999999,
        "metrics": {
         "accuracy": 62.53999999999999
        },
        "children": [
         {
          "name": "live_simple",
          "value": 63.18,
          "metrics": {
           "accuracy": 63.18
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 62.580000000000005,
          "metrics": {
           "accuracy": 62.580000000000005
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 43.75,
          "metrics": {
           "accuracy": 43.75
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 76.09,
        "metrics": {
         "accuracy": 76.09
        },
        "children": [
         {
          "name": "simple",
          "value": 86.5,
          "metrics": {
           "accuracy": 86.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 76.0,
          "metrics": {
           "accuracy": 76.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 71.0,
          "metrics": {
           "accuracy": 71.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 75.5,
          "metrics": {
           "accuracy": 75.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 55.00000000000001,
          "metrics": {
           "accuracy": 55.00000000000001
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 57.99999999999999,
          "metrics": {
           "accuracy": 57.99999999999999
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 4.130000000000001,
        "metrics": {
         "accuracy": 4.130000000000001
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 3.5000000000000004,
          "metrics": {
           "accuracy": 3.5000000000000004
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 3.5000000000000004,
          "metrics": {
           "accuracy": 3.5000000000000004
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 5.0,
          "metrics": {
           "accuracy": 5.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 4.5,
          "metrics": {
           "accuracy": 4.5
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 82.55,
        "metrics": {
         "accuracy": 82.55
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 87.92,
          "metrics": {
           "accuracy": 87.92
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 50.0,
          "metrics": {
           "accuracy": 50.0
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 81.75,
          "metrics": {
           "accuracy": 81.75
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
   "id": "unsloth__Ministral-3-3B-Instruct-2512-GGUF__Q4_K_M",
   "name": "Ministral-3-3B-Instruct-2512-GGUF",
   "generated_at": "2026-12-17T14:03:34",
   "groups": {
    "general": 68.2467873623609,
    "chat": 83.355,
    "ifeval": 58.525000000000006,
    "tools": 62.17
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 60.40955631399317,
      "metrics": {
       "acc,none": 58.36177474402731,
       "acc_norm,none": 60.40955631399317
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 89.53999999999999,
      "metrics": {
       "accuracy": 89.53999999999999
      },
      "children": [
       {
        "name": "main",
        "value": 89.53999999999999,
        "metrics": {
         "accuracy": 89.53999999999999
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 72.14698267277436,
      "metrics": {
       "acc,none": 53.266281617207724,
       "acc_norm,none": 72.14698267277436
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 70.54409005628519,
      "metrics": {
       "acc,none": 70.54409005628519
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 62.43794815223387,
        "metrics": {
         "acc,none": 62.43794815223387
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 43.82022471910113,
          "metrics": {
           "acc,none": 43.82022471910113
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 68.68686868686868,
          "metrics": {
           "acc,none": 68.68686868686868
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 81.91489361702128,
          "metrics": {
           "acc,none": 81.91489361702128
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 81.63265306122449,
          "metrics": {
           "acc,none": 81.63265306122449
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 64.0,
          "metrics": {
           "acc,none": 64.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 62.88659793814433,
          "metrics": {
           "acc,none": 62.88659793814433
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 41.41414141414141,
          "metrics": {
           "acc,none": 41.41414141414141
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 47.0,
          "metrics": {
           "acc,none": 47.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 76.28865979381443,
          "metrics": {
           "acc,none": 76.28865979381443
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 69.56521739130434,
          "metrics": {
           "acc,none": 69.56521739130434
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 66.3265306122449,
          "metrics": {
           "acc,none": 66.3265306122449
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 51.546391752577314,
          "metrics": {
           "acc,none": 51.546391752577314
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 90.52631578947368,
          "metrics": {
           "acc,none": 90.52631578947368
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 62.62626262626263,
          "metrics": {
           "acc,none": 62.62626262626263
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 71.0,
          "metrics": {
           "acc,none": 71.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 42.0,
          "metrics": {
           "acc,none": 42.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 51.546391752577314,
          "metrics": {
           "acc,none": 51.546391752577314
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 64.28571428571429,
          "metrics": {
           "acc,none": 64.28571428571429
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 49.43820224719101,
          "metrics": {
           "acc,none": 49.43820224719101
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 72.9776247848537,
        "metrics": {
         "acc,none": 72.9776247848537
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 77.64705882352942,
          "metrics": {
           "acc,none": 77.64705882352942
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 69.6969696969697,
          "metrics": {
           "acc,none": 69.6969696969697
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 70.11494252873564,
          "metrics": {
           "acc,none": 70.11494252873564
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 44.31818181818182,
          "metrics": {
           "acc,none": 44.31818181818182
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 75.86206896551724,
          "metrics": {
           "acc,none": 75.86206896551724
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 85.85858585858585,
          "metrics": {
           "acc,none": 85.85858585858585
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 91.66666666666666,
          "metrics": {
           "acc,none": 91.66666666666666
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 82.0,
          "metrics": {
           "acc,none": 82.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 81.11111111111111,
          "metrics": {
           "acc,none": 81.11111111111111
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 74.22680412371135,
          "metrics": {
           "acc,none": 74.22680412371135
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 66.66666666666666,
          "metrics": {
           "acc,none": 66.66666666666666
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 81.3953488372093,
          "metrics": {
           "acc,none": 81.3953488372093
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 78.90148212728857,
        "metrics": {
         "acc,none": 78.90148212728857
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 56.70103092783505,
          "metrics": {
           "acc,none": 56.70103092783505
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 85.0,
          "metrics": {
           "acc,none": 85.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 87.0,
          "metrics": {
           "acc,none": 87.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 65.97938144329896,
          "metrics": {
           "acc,none": 65.97938144329896
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 83.6734693877551,
          "metrics": {
           "acc,none": 83.6734693877551
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 91.66666666666666,
          "metrics": {
           "acc,none": 91.66666666666666
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 80.24691358024691,
          "metrics": {
           "acc,none": 80.24691358024691
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 79.16666666666666,
          "metrics": {
           "acc,none": 79.16666666666666
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 73.62637362637363,
          "metrics": {
           "acc,none": 73.62637362637363
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 72.3404255319149,
          "metrics": {
           "acc,none": 72.3404255319149
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 84.6938775510204,
          "metrics": {
           "acc,none": 84.6938775510204
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 85.85858585858585,
          "metrics": {
           "acc,none": 85.85858585858585
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 72.43377483443709,
        "metrics": {
         "acc,none": 72.43377483443709
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 49.42528735632184,
          "metrics": {
           "acc,none": 49.42528735632184
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 81.31868131868131,
          "metrics": {
           "acc,none": 81.31868131868131
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 84.0,
          "metrics": {
           "acc,none": 84.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 82.82828282828282,
          "metrics": {
           "acc,none": 82.82828282828282
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 78.94736842105263,
          "metrics": {
           "acc,none": 78.94736842105263
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 80.8080808080808,
          "metrics": {
           "acc,none": 80.8080808080808
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 90.54054054054053,
          "metrics": {
           "acc,none": 90.54054054054053
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 76.04166666666666,
          "metrics": {
           "acc,none": 76.04166666666666
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 27.835051546391753,
          "metrics": {
           "acc,none": 27.835051546391753
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 77.52808988764045,
          "metrics": {
           "acc,none": 77.52808988764045
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 79.0,
          "metrics": {
           "acc,none": 79.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 47.5609756097561,
          "metrics": {
           "acc,none": 47.5609756097561
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 83.83838383838383,
          "metrics": {
           "acc,none": 83.83838383838383
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 50.778532384467155,
      "metrics": {
       "acc,none": 50.778532384467155
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 66.06156274664562,
      "metrics": {
       "acc,none": 66.06156274664562
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 83.355,
      "metrics": {
       "judge_score": 83.355,
       "first_turn_judge_score": 84.60499999999999,
       "second_turn_judge_score": 82.10499999999999
      },
      "children": [
       {
        "name": "writing",
        "value": 78.0,
        "metrics": {
         "second_turn_judge_score": 78.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 83.0,
        "metrics": {
         "second_turn_judge_score": 83.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 78.0,
        "metrics": {
         "second_turn_judge_score": 78.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 82.22200000000001,
        "metrics": {
         "second_turn_judge_score": 82.22200000000001
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 82.5,
        "metrics": {
         "second_turn_judge_score": 82.5
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 77.778,
        "metrics": {
         "second_turn_judge_score": 77.778
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 86.0,
        "metrics": {
         "second_turn_judge_score": 86.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 89.0,
        "metrics": {
         "second_turn_judge_score": 89.0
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
      "value": 58.525000000000006,
      "metrics": {
       "prompt_level_strict": 51.94,
       "inst_level_strict": 65.11,
       "prompt_level_loose": 60.07,
       "inst_level_loose": 71.7
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 51.94,
        "metrics": {
         "Prompt-level strict": 51.94
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 65.11,
        "metrics": {
         "Instruction-level strict": 65.11
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 60.07,
        "metrics": {
         "Prompt-level loose": 60.07
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 71.7,
        "metrics": {
         "Instruction-level loose": 71.7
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
      "value": 62.17,
      "metrics": {
       "accuracy": 62.17
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 64.62,
        "metrics": {
         "accuracy": 64.62
        },
        "children": [
         {
          "name": "live_simple",
          "value": 62.019999999999996,
          "metrics": {
           "accuracy": 62.019999999999996
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 65.53,
          "metrics": {
           "accuracy": 65.53
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 62.5,
          "metrics": {
           "accuracy": 62.5
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 54.169999999999995,
          "metrics": {
           "accuracy": 54.169999999999995
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 75.13,
        "metrics": {
         "accuracy": 75.13
        },
        "children": [
         {
          "name": "simple",
          "value": 86.0,
          "metrics": {
           "accuracy": 86.0
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 84.5,
          "metrics": {
           "accuracy": 84.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 79.5,
          "metrics": {
           "accuracy": 79.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 71.5,
          "metrics": {
           "accuracy": 71.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 33.0,
          "metrics": {
           "accuracy": 33.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 32.0,
          "metrics": {
           "accuracy": 32.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 2.71,
        "metrics": {
         "accuracy": 2.71
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 3.39,
          "metrics": {
           "accuracy": 3.39
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 0.59,
          "metrics": {
           "accuracy": 0.59
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 3.3300000000000005,
          "metrics": {
           "accuracy": 3.3300000000000005
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 3.4299999999999997,
          "metrics": {
           "accuracy": 3.4299999999999997
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 82.85,
        "metrics": {
         "accuracy": 82.85
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 83.75,
          "metrics": {
           "accuracy": 83.75
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 82.94,
          "metrics": {
           "accuracy": 82.94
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
   "id": "unsloth__Ministral-3-8B-Instruct-2512-GGUF__Q4_K_M",
   "name": "Ministral-3-8B-Instruct-2512-GGUF",
   "generated_at": "2026-12-17T18:25:58",
   "groups": {
    "general": 74.35858285252456,
    "chat": 84.177,
    "ifeval": 66.52499999999999,
    "tools": 66.08000000000001
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 64.50511945392492,
      "metrics": {
       "acc,none": 62.883959044368595,
       "acc_norm,none": 64.50511945392492
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 94.31,
      "metrics": {
       "accuracy": 94.31
      },
      "children": [
       {
        "name": "main",
        "value": 94.31,
        "metrics": {
         "accuracy": 94.31
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 78.14180442143,
      "metrics": {
       "acc,none": 58.115913164708225,
       "acc_norm,none": 78.14180442143
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 77.76735459662288,
      "metrics": {
       "acc,none": 77.76735459662288
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 71.42857142857143,
        "metrics": {
         "acc,none": 71.42857142857143
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 53.93258426966292,
          "metrics": {
           "acc,none": 53.93258426966292
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 80.8080808080808,
          "metrics": {
           "acc,none": 80.8080808080808
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 90.42553191489363,
          "metrics": {
           "acc,none": 90.42553191489363
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 87.75510204081633,
          "metrics": {
           "acc,none": 87.75510204081633
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 68.0,
          "metrics": {
           "acc,none": 68.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 65.97938144329896,
          "metrics": {
           "acc,none": 65.97938144329896
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 49.494949494949495,
          "metrics": {
           "acc,none": 49.494949494949495
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 60.0,
          "metrics": {
           "acc,none": 60.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 85.56701030927834,
          "metrics": {
           "acc,none": 85.56701030927834
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 82.6086956521739,
          "metrics": {
           "acc,none": 82.6086956521739
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 69.38775510204081,
          "metrics": {
           "acc,none": 69.38775510204081
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 68.04123711340206,
          "metrics": {
           "acc,none": 68.04123711340206
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 92.63157894736842,
          "metrics": {
           "acc,none": 92.63157894736842
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 71.71717171717171,
          "metrics": {
           "acc,none": 71.71717171717171
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 80.0,
          "metrics": {
           "acc,none": 80.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 46.0,
          "metrics": {
           "acc,none": 46.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 63.91752577319587,
          "metrics": {
           "acc,none": 63.91752577319587
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 78.57142857142857,
          "metrics": {
           "acc,none": 78.57142857142857
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 61.79775280898876,
          "metrics": {
           "acc,none": 61.79775280898876
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 81.41135972461274,
        "metrics": {
         "acc,none": 81.41135972461274
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 91.76470588235294,
          "metrics": {
           "acc,none": 91.76470588235294
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 76.76767676767676,
          "metrics": {
           "acc,none": 76.76767676767676
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 78.16091954022988,
          "metrics": {
           "acc,none": 78.16091954022988
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 57.95454545454546,
          "metrics": {
           "acc,none": 57.95454545454546
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 81.60919540229885,
          "metrics": {
           "acc,none": 81.60919540229885
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 90.9090909090909,
          "metrics": {
           "acc,none": 90.9090909090909
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 96.875,
          "metrics": {
           "acc,none": 96.875
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 88.0,
          "metrics": {
           "acc,none": 88.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 88.88888888888889,
          "metrics": {
           "acc,none": 88.88888888888889
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 78.35051546391753,
          "metrics": {
           "acc,none": 78.35051546391753
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 57.608695652173914,
          "metrics": {
           "acc,none": 57.608695652173914
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 84.84848484848484,
          "metrics": {
           "acc,none": 84.84848484848484
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 88.37209302325581,
          "metrics": {
           "acc,none": 88.37209302325581
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 84.1325196163906,
        "metrics": {
         "acc,none": 84.1325196163906
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 68.04123711340206,
          "metrics": {
           "acc,none": 68.04123711340206
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 82.0,
          "metrics": {
           "acc,none": 82.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 92.0,
          "metrics": {
           "acc,none": 92.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 76.28865979381443,
          "metrics": {
           "acc,none": 76.28865979381443
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 88.77551020408163,
          "metrics": {
           "acc,none": 88.77551020408163
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 94.79166666666666,
          "metrics": {
           "acc,none": 94.79166666666666
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 87.65432098765432,
          "metrics": {
           "acc,none": 87.65432098765432
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 81.25,
          "metrics": {
           "acc,none": 81.25
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 81.31868131868131,
          "metrics": {
           "acc,none": 81.31868131868131
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 75.53191489361703,
          "metrics": {
           "acc,none": 75.53191489361703
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 89.79591836734694,
          "metrics": {
           "acc,none": 89.79591836734694
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 91.91919191919192,
          "metrics": {
           "acc,none": 91.91919191919192
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 77.73178807947019,
        "metrics": {
         "acc,none": 77.73178807947019
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 57.47126436781609,
          "metrics": {
           "acc,none": 57.47126436781609
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 83.51648351648352,
          "metrics": {
           "acc,none": 83.51648351648352
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 91.0,
          "metrics": {
           "acc,none": 91.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 88.88888888888889,
          "metrics": {
           "acc,none": 88.88888888888889
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 87.36842105263159,
          "metrics": {
           "acc,none": 87.36842105263159
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 81.81818181818183,
          "metrics": {
           "acc,none": 81.81818181818183
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 93.24324324324324,
          "metrics": {
           "acc,none": 93.24324324324324
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 87.5,
          "metrics": {
           "acc,none": 87.5
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 37.11340206185567,
          "metrics": {
           "acc,none": 37.11340206185567
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 78.65168539325843,
          "metrics": {
           "acc,none": 78.65168539325843
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 80.0,
          "metrics": {
           "acc,none": 80.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 54.87804878048781,
          "metrics": {
           "acc,none": 54.87804878048781
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 86.86868686868688,
          "metrics": {
           "acc,none": 86.86868686868688
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 58.4990418475895,
      "metrics": {
       "acc,none": 58.4990418475895
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 72.92817679558011,
      "metrics": {
       "acc,none": 72.92817679558011
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 84.177,
      "metrics": {
       "judge_score": 84.177,
       "first_turn_judge_score": 84.93700000000001,
       "second_turn_judge_score": 83.41799999999999
      },
      "children": [
       {
        "name": "writing",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 83.0,
        "metrics": {
         "second_turn_judge_score": 83.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 86.0,
        "metrics": {
         "second_turn_judge_score": 86.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 89.0,
        "metrics": {
         "second_turn_judge_score": 89.0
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
      "value": 66.52499999999999,
      "metrics": {
       "prompt_level_strict": 60.629999999999995,
       "inst_level_strict": 72.42,
       "prompt_level_loose": 67.65,
       "inst_level_loose": 77.7
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 60.629999999999995,
        "metrics": {
         "Prompt-level strict": 60.629999999999995
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 72.42,
        "metrics": {
         "Instruction-level strict": 72.42
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 67.65,
        "metrics": {
         "Prompt-level loose": 67.65
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 77.7,
        "metrics": {
         "Instruction-level loose": 77.7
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
      "value": 66.08000000000001,
      "metrics": {
       "accuracy": 66.08000000000001
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 63.800000000000004,
        "metrics": {
         "accuracy": 63.800000000000004
        },
        "children": [
         {
          "name": "live_simple",
          "value": 62.019999999999996,
          "metrics": {
           "accuracy": 62.019999999999996
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 64.48,
          "metrics": {
           "accuracy": 64.48
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 43.75,
          "metrics": {
           "accuracy": 43.75
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 79.13,
        "metrics": {
         "accuracy": 79.13
        },
        "children": [
         {
          "name": "simple",
          "value": 88.5,
          "metrics": {
           "accuracy": 88.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 88.5,
          "metrics": {
           "accuracy": 88.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 85.0,
          "metrics": {
           "accuracy": 85.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 79.0,
          "metrics": {
           "accuracy": 79.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 32.0,
          "metrics": {
           "accuracy": 32.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 38.0,
          "metrics": {
           "accuracy": 38.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 13.780000000000001,
        "metrics": {
         "accuracy": 13.780000000000001
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 17.34,
          "metrics": {
           "accuracy": 17.34
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 8.82,
          "metrics": {
           "accuracy": 8.82
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 13.22,
          "metrics": {
           "accuracy": 13.22
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 15.82,
          "metrics": {
           "accuracy": 15.82
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 86.63,
        "metrics": {
         "accuracy": 86.63
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 88.33,
          "metrics": {
           "accuracy": 88.33
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 86.58,
          "metrics": {
           "accuracy": 86.58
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
   "id": "Nanbeige__Nanbeige4.3-3B-GGUF__Q4_K_M",
   "name": "Nanbeige4.3-3B-GGUF",
   "generated_at": "2026-12-16T22:52:18",
   "groups": {
    "general": 57.95951674133556,
    "chat": 87.273,
    "ifeval": 62.6,
    "tools": 66.09
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 47.44027303754266,
      "metrics": {
       "acc,none": 44.53924914675768,
       "acc_norm,none": 47.44027303754266
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 86.58,
      "metrics": {
       "accuracy": 86.58
      },
      "children": [
       {
        "name": "main",
        "value": 86.58,
        "metrics": {
         "accuracy": 86.58
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 58.524198366859196,
      "metrics": {
       "acc,none": 44.383588926508665,
       "acc_norm,none": 58.524198366859196
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 43.151969981238274,
      "metrics": {
       "acc,none": 43.151969981238274
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 39.823496966354114,
        "metrics": {
         "acc,none": 39.823496966354114
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 24.719101123595504,
          "metrics": {
           "acc,none": 24.719101123595504
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 50.505050505050505,
          "metrics": {
           "acc,none": 50.505050505050505
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 56.38297872340425,
          "metrics": {
           "acc,none": 56.38297872340425
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 30.612244897959183,
          "metrics": {
           "acc,none": 30.612244897959183
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 28.000000000000004,
          "metrics": {
           "acc,none": 28.000000000000004
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 48.45360824742268,
          "metrics": {
           "acc,none": 48.45360824742268
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 29.292929292929294,
          "metrics": {
           "acc,none": 29.292929292929294
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 43.0,
          "metrics": {
           "acc,none": 43.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 61.855670103092784,
          "metrics": {
           "acc,none": 61.855670103092784
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 46.73913043478261,
          "metrics": {
           "acc,none": 46.73913043478261
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 40.816326530612244,
          "metrics": {
           "acc,none": 40.816326530612244
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 41.23711340206185,
          "metrics": {
           "acc,none": 41.23711340206185
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 37.89473684210527,
          "metrics": {
           "acc,none": 37.89473684210527
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 33.33333333333333,
          "metrics": {
           "acc,none": 33.33333333333333
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 40.0,
          "metrics": {
           "acc,none": 40.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 35.0,
          "metrics": {
           "acc,none": 35.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 27.835051546391753,
          "metrics": {
           "acc,none": 27.835051546391753
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 44.89795918367347,
          "metrics": {
           "acc,none": 44.89795918367347
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 32.58426966292135,
          "metrics": {
           "acc,none": 32.58426966292135
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 48.53700516351119,
        "metrics": {
         "acc,none": 48.53700516351119
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 51.76470588235295,
          "metrics": {
           "acc,none": 51.76470588235295
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 55.55555555555556,
          "metrics": {
           "acc,none": 55.55555555555556
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 47.12643678160919,
          "metrics": {
           "acc,none": 47.12643678160919
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 26.136363636363637,
          "metrics": {
           "acc,none": 26.136363636363637
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 43.67816091954023,
          "metrics": {
           "acc,none": 43.67816091954023
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 67.67676767676768,
          "metrics": {
           "acc,none": 67.67676767676768
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 69.79166666666666,
          "metrics": {
           "acc,none": 69.79166666666666
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 42.0,
          "metrics": {
           "acc,none": 42.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 67.77777777777779,
          "metrics": {
           "acc,none": 67.77777777777779
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 41.23711340206185,
          "metrics": {
           "acc,none": 41.23711340206185
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 34.78260869565217,
          "metrics": {
           "acc,none": 34.78260869565217
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 35.35353535353536,
          "metrics": {
           "acc,none": 35.35353535353536
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 44.18604651162791,
          "metrics": {
           "acc,none": 44.18604651162791
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 44.89973844812554,
        "metrics": {
         "acc,none": 44.89973844812554
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 35.051546391752574,
          "metrics": {
           "acc,none": 35.051546391752574
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 28.999999999999996,
          "metrics": {
           "acc,none": 28.999999999999996
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 46.0,
          "metrics": {
           "acc,none": 46.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 40.20618556701031,
          "metrics": {
           "acc,none": 40.20618556701031
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 53.06122448979592,
          "metrics": {
           "acc,none": 53.06122448979592
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 45.83333333333333,
          "metrics": {
           "acc,none": 45.83333333333333
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 40.74074074074074,
          "metrics": {
           "acc,none": 40.74074074074074
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 35.41666666666667,
          "metrics": {
           "acc,none": 35.41666666666667
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 54.94505494505495,
          "metrics": {
           "acc,none": 54.94505494505495
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 47.87234042553192,
          "metrics": {
           "acc,none": 47.87234042553192
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 54.08163265306123,
          "metrics": {
           "acc,none": 54.08163265306123
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 56.56565656565656,
          "metrics": {
           "acc,none": 56.56565656565656
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 41.30794701986755,
        "metrics": {
         "acc,none": 41.30794701986755
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 33.33333333333333,
          "metrics": {
           "acc,none": 33.33333333333333
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 52.74725274725275,
          "metrics": {
           "acc,none": 52.74725274725275
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 38.0,
          "metrics": {
           "acc,none": 38.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 46.464646464646464,
          "metrics": {
           "acc,none": 46.464646464646464
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 47.368421052631575,
          "metrics": {
           "acc,none": 47.368421052631575
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 36.36363636363637,
          "metrics": {
           "acc,none": 36.36363636363637
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 37.83783783783784,
          "metrics": {
           "acc,none": 37.83783783783784
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 37.5,
          "metrics": {
           "acc,none": 37.5
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 42.2680412371134,
          "metrics": {
           "acc,none": 42.2680412371134
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 37.07865168539326,
          "metrics": {
           "acc,none": 37.07865168539326
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 39.0,
          "metrics": {
           "acc,none": 39.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 36.58536585365854,
          "metrics": {
           "acc,none": 36.58536585365854
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 50.505050505050505,
          "metrics": {
           "acc,none": 50.505050505050505
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 54.04960933861636,
      "metrics": {
       "acc,none": 54.04960933861636
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 58.011049723756905,
      "metrics": {
       "acc,none": 58.011049723756905
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 87.273,
      "metrics": {
       "judge_score": 87.273,
       "first_turn_judge_score": 86.753,
       "second_turn_judge_score": 87.79199999999999
      },
      "children": [
       {
        "name": "writing",
        "value": 86.0,
        "metrics": {
         "second_turn_judge_score": 86.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 89.0,
        "metrics": {
         "second_turn_judge_score": 89.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 90.0,
        "metrics": {
         "second_turn_judge_score": 90.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 86.0,
        "metrics": {
         "second_turn_judge_score": 86.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 86.667,
        "metrics": {
         "second_turn_judge_score": 86.667
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 89.0,
        "metrics": {
         "second_turn_judge_score": 89.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 90.0,
        "metrics": {
         "second_turn_judge_score": 90.0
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
      "value": 62.6,
      "metrics": {
       "prompt_level_strict": 56.379999999999995,
       "inst_level_strict": 68.82000000000001,
       "prompt_level_loose": 64.33,
       "inst_level_loose": 74.82
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 56.379999999999995,
        "metrics": {
         "Prompt-level strict": 56.379999999999995
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 68.82000000000001,
        "metrics": {
         "Instruction-level strict": 68.82000000000001
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 64.33,
        "metrics": {
         "Prompt-level loose": 64.33
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 74.82,
        "metrics": {
         "Instruction-level loose": 74.82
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
      "value": 66.09,
      "metrics": {
       "accuracy": 66.09
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 68.84,
        "metrics": {
         "accuracy": 68.84
        },
        "children": [
         {
          "name": "live_simple",
          "value": 67.44,
          "metrics": {
           "accuracy": 67.44
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 69.23,
          "metrics": {
           "accuracy": 69.23
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 68.75,
          "metrics": {
           "accuracy": 68.75
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 80.78,
        "metrics": {
         "accuracy": 80.78
        },
        "children": [
         {
          "name": "simple",
          "value": 89.75,
          "metrics": {
           "accuracy": 89.75
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 89.5,
          "metrics": {
           "accuracy": 89.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 82.0,
          "metrics": {
           "accuracy": 82.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 76.0,
          "metrics": {
           "accuracy": 76.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 50.0,
          "metrics": {
           "accuracy": 50.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 50.0,
          "metrics": {
           "accuracy": 50.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 29.049999999999997,
        "metrics": {
         "accuracy": 29.049999999999997
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 36.0,
          "metrics": {
           "accuracy": 36.0
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 24.0,
          "metrics": {
           "accuracy": 24.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 30.5,
          "metrics": {
           "accuracy": 30.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 25.15,
          "metrics": {
           "accuracy": 25.15
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 73.07000000000001,
        "metrics": {
         "accuracy": 73.07000000000001
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 67.5,
          "metrics": {
           "accuracy": 67.5
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 74.72,
          "metrics": {
           "accuracy": 74.72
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
   "id": "unsloth__Qwen3.5-0.8B-GGUF__Q4_K_M",
   "name": "Qwen3.5-0.8B-GGUF",
   "generated_at": "2026-12-15T11:57:27",
   "groups": {
    "general": 47.66191350921689,
    "chat": 71.346,
    "ifeval": 57.63,
    "tools": 44.87
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 36.604095563139936,
      "metrics": {
       "acc,none": 32.33788395904437,
       "acc_norm,none": 36.604095563139936
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "hellaswag",
      "value": 49.203345947022505,
      "metrics": {
       "acc,none": 38.508265285799645,
       "acc_norm,none": 49.203345947022505
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 51.89493433395872,
      "metrics": {
       "acc,none": 51.89493433395872
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 45.22890237175952,
        "metrics": {
         "acc,none": 45.22890237175952
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 28.08988764044944,
          "metrics": {
           "acc,none": 28.08988764044944
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 48.484848484848484,
          "metrics": {
           "acc,none": 48.484848484848484
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 54.08163265306123,
          "metrics": {
           "acc,none": 54.08163265306123
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 50.66666666666667,
          "metrics": {
           "acc,none": 50.66666666666667
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 42.2680412371134,
          "metrics": {
           "acc,none": 42.2680412371134
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 34.34343434343434,
          "metrics": {
           "acc,none": 34.34343434343434
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 36.0,
          "metrics": {
           "acc,none": 36.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 69.0721649484536,
          "metrics": {
           "acc,none": 69.0721649484536
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 45.65217391304348,
          "metrics": {
           "acc,none": 45.65217391304348
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 52.04081632653062,
          "metrics": {
           "acc,none": 52.04081632653062
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 32.98969072164948,
          "metrics": {
           "acc,none": 32.98969072164948
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 66.3157894736842,
          "metrics": {
           "acc,none": 66.3157894736842
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 50.505050505050505,
          "metrics": {
           "acc,none": 50.505050505050505
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 52.0,
          "metrics": {
           "acc,none": 52.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 33.0,
          "metrics": {
           "acc,none": 33.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 39.175257731958766,
          "metrics": {
           "acc,none": 39.175257731958766
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 32.6530612244898,
          "metrics": {
           "acc,none": 32.6530612244898
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 42.69662921348314,
          "metrics": {
           "acc,none": 42.69662921348314
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 55.33562822719449,
        "metrics": {
         "acc,none": 55.33562822719449
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 58.82352941176471,
          "metrics": {
           "acc,none": 58.82352941176471
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 57.57575757575758,
          "metrics": {
           "acc,none": 57.57575757575758
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 56.32183908045977,
          "metrics": {
           "acc,none": 56.32183908045977
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 26.136363636363637,
          "metrics": {
           "acc,none": 26.136363636363637
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 55.172413793103445,
          "metrics": {
           "acc,none": 55.172413793103445
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 70.70707070707071,
          "metrics": {
           "acc,none": 70.70707070707071
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 81.25,
          "metrics": {
           "acc,none": 81.25
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 55.00000000000001,
          "metrics": {
           "acc,none": 55.00000000000001
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 60.0,
          "metrics": {
           "acc,none": 60.0
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 64.94845360824742,
          "metrics": {
           "acc,none": 64.94845360824742
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 35.869565217391305,
          "metrics": {
           "acc,none": 35.869565217391305
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 38.38383838383838,
          "metrics": {
           "acc,none": 38.38383838383838
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 58.139534883720934,
          "metrics": {
           "acc,none": 58.139534883720934
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 56.23365300784655,
        "metrics": {
         "acc,none": 56.23365300784655
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 28.865979381443296,
          "metrics": {
           "acc,none": 28.865979381443296
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 56.00000000000001,
          "metrics": {
           "acc,none": 56.00000000000001
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 48.45360824742268,
          "metrics": {
           "acc,none": 48.45360824742268
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 60.204081632653065,
          "metrics": {
           "acc,none": 60.204081632653065
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 64.58333333333334,
          "metrics": {
           "acc,none": 64.58333333333334
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 64.19753086419753,
          "metrics": {
           "acc,none": 64.19753086419753
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 46.875,
          "metrics": {
           "acc,none": 46.875
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 58.24175824175825,
          "metrics": {
           "acc,none": 58.24175824175825
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 60.63829787234043,
          "metrics": {
           "acc,none": 60.63829787234043
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 70.40816326530613,
          "metrics": {
           "acc,none": 70.40816326530613
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 67.67676767676768,
          "metrics": {
           "acc,none": 67.67676767676768
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 54.47019867549668,
        "metrics": {
         "acc,none": 54.47019867549668
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 41.37931034482759,
          "metrics": {
           "acc,none": 41.37931034482759
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 64.83516483516483,
          "metrics": {
           "acc,none": 64.83516483516483
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 53.0,
          "metrics": {
           "acc,none": 53.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 56.56565656565656,
          "metrics": {
           "acc,none": 56.56565656565656
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 73.68421052631578,
          "metrics": {
           "acc,none": 73.68421052631578
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 61.61616161616161,
          "metrics": {
           "acc,none": 61.61616161616161
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 62.16216216216216,
          "metrics": {
           "acc,none": 62.16216216216216
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 65.625,
          "metrics": {
           "acc,none": 65.625
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 19.587628865979383,
          "metrics": {
           "acc,none": 19.587628865979383
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 55.0561797752809,
          "metrics": {
           "acc,none": 55.0561797752809
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 54.0,
          "metrics": {
           "acc,none": 54.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 30.48780487804878,
          "metrics": {
           "acc,none": 30.48780487804878
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 67.67676767676768,
          "metrics": {
           "acc,none": 67.67676767676768
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 42.990774969524416,
      "metrics": {
       "acc,none": 42.990774969524416
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 57.616416732438836,
      "metrics": {
       "acc,none": 57.616416732438836
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 71.346,
      "metrics": {
       "judge_score": 71.346,
       "first_turn_judge_score": 69.872,
       "second_turn_judge_score": 72.82
      },
      "children": [
       {
        "name": "writing",
        "value": 68.0,
        "metrics": {
         "second_turn_judge_score": 68.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 64.0,
        "metrics": {
         "second_turn_judge_score": 64.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 78.0,
        "metrics": {
         "second_turn_judge_score": 78.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 63.333000000000006,
        "metrics": {
         "second_turn_judge_score": 63.333000000000006
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 75.0,
        "metrics": {
         "second_turn_judge_score": 75.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 68.889,
        "metrics": {
         "second_turn_judge_score": 68.889
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 83.0,
        "metrics": {
         "second_turn_judge_score": 83.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 81.0,
        "metrics": {
         "second_turn_judge_score": 81.0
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
      "value": 57.63,
      "metrics": {
       "prompt_level_strict": 52.31,
       "inst_level_strict": 62.949999999999996,
       "prompt_level_loose": 55.64,
       "inst_level_loose": 66.07
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 52.31,
        "metrics": {
         "Prompt-level strict": 52.31
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 62.949999999999996,
        "metrics": {
         "Instruction-level strict": 62.949999999999996
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 55.64,
        "metrics": {
         "Prompt-level loose": 55.64
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 66.07,
        "metrics": {
         "Instruction-level loose": 66.07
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
      "value": 44.87,
      "metrics": {
       "accuracy": 44.87
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 46.85,
        "metrics": {
         "accuracy": 46.85
        },
        "children": [
         {
          "name": "live_simple",
          "value": 46.51,
          "metrics": {
           "accuracy": 46.51
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 47.099999999999994,
          "metrics": {
           "accuracy": 47.099999999999994
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 50.0,
          "metrics": {
           "accuracy": 50.0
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
        "value": 31.480000000000004,
        "metrics": {
         "accuracy": 31.480000000000004
        },
        "children": [
         {
          "name": "simple",
          "value": 44.0,
          "metrics": {
           "accuracy": 44.0
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 43.0,
          "metrics": {
           "accuracy": 43.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 18.5,
          "metrics": {
           "accuracy": 18.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 17.0,
          "metrics": {
           "accuracy": 17.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 19.0,
          "metrics": {
           "accuracy": 19.0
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
        "value": 3.8699999999999997,
        "metrics": {
         "accuracy": 3.8699999999999997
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
          "value": 1.0,
          "metrics": {
           "accuracy": 1.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 5.0,
          "metrics": {
           "accuracy": 5.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 3.9800000000000004,
          "metrics": {
           "accuracy": 3.9800000000000004
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 83.95,
        "metrics": {
         "accuracy": 83.95
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 95.83,
          "metrics": {
           "accuracy": 95.83
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 33.33,
          "metrics": {
           "accuracy": 33.33
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 81.75,
          "metrics": {
           "accuracy": 81.75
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
   "id": "unsloth__Qwen3.5-2B-GGUF__Q4_K_M",
   "name": "Qwen3.5-2B-GGUF",
   "generated_at": "2026-12-15T09:50:23",
   "groups": {
    "general": 57.51807395845003,
    "chat": 80.0,
    "ifeval": 70.675,
    "tools": 55.83
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 39.846416382252556,
      "metrics": {
       "acc,none": 37.71331058020478,
       "acc_norm,none": 39.846416382252556
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 74.22,
      "metrics": {
       "accuracy": 74.22
      },
      "children": [
       {
        "name": "main",
        "value": 74.22,
        "metrics": {
         "accuracy": 74.22
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 61.96972714598685,
      "metrics": {
       "acc,none": 46.09639514041028,
       "acc_norm,none": 61.96972714598685
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 62.77673545966229,
      "metrics": {
       "acc,none": 62.77673545966229
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 55.5984555984556,
        "metrics": {
         "acc,none": 55.5984555984556
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 35.95505617977528,
          "metrics": {
           "acc,none": 35.95505617977528
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 58.58585858585859,
          "metrics": {
           "acc,none": 58.58585858585859
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 64.8936170212766,
          "metrics": {
           "acc,none": 64.8936170212766
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 69.38775510204081,
          "metrics": {
           "acc,none": 69.38775510204081
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 60.0,
          "metrics": {
           "acc,none": 60.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 42.2680412371134,
          "metrics": {
           "acc,none": 42.2680412371134
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 39.39393939393939,
          "metrics": {
           "acc,none": 39.39393939393939
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 47.0,
          "metrics": {
           "acc,none": 47.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 76.28865979381443,
          "metrics": {
           "acc,none": 76.28865979381443
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 65.21739130434783,
          "metrics": {
           "acc,none": 65.21739130434783
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 65.3061224489796,
          "metrics": {
           "acc,none": 65.3061224489796
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 47.42268041237113,
          "metrics": {
           "acc,none": 47.42268041237113
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 81.05263157894737,
          "metrics": {
           "acc,none": 81.05263157894737
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 61.61616161616161,
          "metrics": {
           "acc,none": 61.61616161616161
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 65.0,
          "metrics": {
           "acc,none": 65.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 43.0,
          "metrics": {
           "acc,none": 43.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 43.29896907216495,
          "metrics": {
           "acc,none": 43.29896907216495
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 46.93877551020408,
          "metrics": {
           "acc,none": 46.93877551020408
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 43.82022471910113,
          "metrics": {
           "acc,none": 43.82022471910113
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 65.66265060240963,
        "metrics": {
         "acc,none": 65.66265060240963
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 72.94117647058823,
          "metrics": {
           "acc,none": 72.94117647058823
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 58.58585858585859,
          "metrics": {
           "acc,none": 58.58585858585859
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 67.81609195402298,
          "metrics": {
           "acc,none": 67.81609195402298
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 29.545454545454547,
          "metrics": {
           "acc,none": 29.545454545454547
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 71.26436781609196,
          "metrics": {
           "acc,none": 71.26436781609196
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 74.74747474747475,
          "metrics": {
           "acc,none": 74.74747474747475
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 89.58333333333334,
          "metrics": {
           "acc,none": 89.58333333333334
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 72.0,
          "metrics": {
           "acc,none": 72.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 68.88888888888889,
          "metrics": {
           "acc,none": 68.88888888888889
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 67.0103092783505,
          "metrics": {
           "acc,none": 67.0103092783505
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 46.73913043478261,
          "metrics": {
           "acc,none": 46.73913043478261
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 61.61616161616161,
          "metrics": {
           "acc,none": 61.61616161616161
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 76.74418604651163,
          "metrics": {
           "acc,none": 76.74418604651163
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 67.82911944202267,
        "metrics": {
         "acc,none": 67.82911944202267
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 45.36082474226804,
          "metrics": {
           "acc,none": 45.36082474226804
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 73.0,
          "metrics": {
           "acc,none": 73.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 72.0,
          "metrics": {
           "acc,none": 72.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 57.73195876288659,
          "metrics": {
           "acc,none": 57.73195876288659
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 66.3265306122449,
          "metrics": {
           "acc,none": 66.3265306122449
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 85.41666666666666,
          "metrics": {
           "acc,none": 85.41666666666666
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 71.60493827160494,
          "metrics": {
           "acc,none": 71.60493827160494
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 64.58333333333334,
          "metrics": {
           "acc,none": 64.58333333333334
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 63.73626373626373,
          "metrics": {
           "acc,none": 63.73626373626373
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 60.63829787234043,
          "metrics": {
           "acc,none": 60.63829787234043
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 76.53061224489795,
          "metrics": {
           "acc,none": 76.53061224489795
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 76.76767676767676,
          "metrics": {
           "acc,none": 76.76767676767676
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 65.97682119205298,
        "metrics": {
         "acc,none": 65.97682119205298
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 49.42528735632184,
          "metrics": {
           "acc,none": 49.42528735632184
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 81.31868131868131,
          "metrics": {
           "acc,none": 81.31868131868131
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 71.0,
          "metrics": {
           "acc,none": 71.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 83.83838383838383,
          "metrics": {
           "acc,none": 83.83838383838383
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 77.89473684210526,
          "metrics": {
           "acc,none": 77.89473684210526
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 75.75757575757575,
          "metrics": {
           "acc,none": 75.75757575757575
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 71.62162162162163,
          "metrics": {
           "acc,none": 71.62162162162163
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 72.91666666666666,
          "metrics": {
           "acc,none": 72.91666666666666
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 24.742268041237114,
          "metrics": {
           "acc,none": 24.742268041237114
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 65.1685393258427,
          "metrics": {
           "acc,none": 65.1685393258427
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 62.0,
          "metrics": {
           "acc,none": 62.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 37.80487804878049,
          "metrics": {
           "acc,none": 37.80487804878049
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 79.7979797979798,
          "metrics": {
           "acc,none": 79.7979797979798
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 43.86462553627917,
      "metrics": {
       "acc,none": 43.86462553627917
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 62.430939226519335,
      "metrics": {
       "acc,none": 62.430939226519335
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 80.0,
      "metrics": {
       "judge_score": 80.0,
       "first_turn_judge_score": 80.385,
       "second_turn_judge_score": 79.61500000000001
      },
      "children": [
       {
        "name": "writing",
        "value": 73.0,
        "metrics": {
         "second_turn_judge_score": 73.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 79.0,
        "metrics": {
         "second_turn_judge_score": 79.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 83.33299999999998,
        "metrics": {
         "second_turn_judge_score": 83.33299999999998
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 62.222,
        "metrics": {
         "second_turn_judge_score": 62.222
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 86.0,
        "metrics": {
         "second_turn_judge_score": 86.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 88.00000000000001,
        "metrics": {
         "second_turn_judge_score": 88.00000000000001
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
      "value": 70.675,
      "metrics": {
       "prompt_level_strict": 66.17,
       "inst_level_strict": 75.18,
       "prompt_level_loose": 71.16,
       "inst_level_loose": 79.14
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 66.17,
        "metrics": {
         "Prompt-level strict": 66.17
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 75.18,
        "metrics": {
         "Instruction-level strict": 75.18
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 71.16,
        "metrics": {
         "Prompt-level loose": 71.16
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 79.14,
        "metrics": {
         "Instruction-level loose": 79.14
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
      "value": 55.83,
      "metrics": {
       "accuracy": 55.83
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 64.55,
        "metrics": {
         "accuracy": 64.55
        },
        "children": [
         {
          "name": "live_simple",
          "value": 65.89,
          "metrics": {
           "accuracy": 65.89
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 64.58,
          "metrics": {
           "accuracy": 64.58
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 68.75,
          "metrics": {
           "accuracy": 68.75
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 45.83,
          "metrics": {
           "accuracy": 45.83
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 52.09,
        "metrics": {
         "accuracy": 52.09
        },
        "children": [
         {
          "name": "simple",
          "value": 61.25000000000001,
          "metrics": {
           "accuracy": 61.25000000000001
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 69.5,
          "metrics": {
           "accuracy": 69.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 38.0,
          "metrics": {
           "accuracy": 38.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 59.0,
          "metrics": {
           "accuracy": 59.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 10.0,
          "metrics": {
           "accuracy": 10.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 22.0,
          "metrics": {
           "accuracy": 22.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 10.33,
        "metrics": {
         "accuracy": 10.33
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 14.499999999999998,
          "metrics": {
           "accuracy": 14.499999999999998
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 3.5000000000000004,
          "metrics": {
           "accuracy": 3.5000000000000004
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 9.5,
          "metrics": {
           "accuracy": 9.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 13.919999999999998,
          "metrics": {
           "accuracy": 13.919999999999998
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 80.97,
        "metrics": {
         "accuracy": 80.97
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 85.83,
          "metrics": {
           "accuracy": 85.83
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 55.559999999999995,
          "metrics": {
           "accuracy": 55.559999999999995
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 80.16,
          "metrics": {
           "accuracy": 80.16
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
   "id": "unsloth__Qwen3.5-4B-GGUF__Q4_K_M",
   "name": "Qwen3.5-4B-GGUF",
   "generated_at": "2026-12-15T13:31:19",
   "groups": {
    "general": 69.56421712848606,
    "chat": 83.91,
    "ifeval": 83.98,
    "tools": 67.86999999999999
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 53.242320819112635,
      "metrics": {
       "acc,none": 51.27986348122867,
       "acc_norm,none": 53.242320819112635
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 93.71000000000001,
      "metrics": {
       "accuracy": 93.71000000000001
      },
      "children": [
       {
        "name": "main",
        "value": 93.71000000000001,
        "metrics": {
         "accuracy": 93.71000000000001
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 72.77434773949413,
      "metrics": {
       "acc,none": 54.11272654849631,
       "acc_norm,none": 72.77434773949413
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 78.36772983114446,
      "metrics": {
       "acc,none": 78.36772983114446
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 74.5173745173745,
        "metrics": {
         "acc,none": 74.5173745173745
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 58.42696629213483,
          "metrics": {
           "acc,none": 58.42696629213483
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 73.73737373737373,
          "metrics": {
           "acc,none": 73.73737373737373
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 89.36170212765957,
          "metrics": {
           "acc,none": 89.36170212765957
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 90.81632653061224,
          "metrics": {
           "acc,none": 90.81632653061224
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 68.0,
          "metrics": {
           "acc,none": 68.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 77.31958762886599,
          "metrics": {
           "acc,none": 77.31958762886599
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 56.56565656565656,
          "metrics": {
           "acc,none": 56.56565656565656
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 62.0,
          "metrics": {
           "acc,none": 62.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 85.56701030927834,
          "metrics": {
           "acc,none": 85.56701030927834
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 82.6086956521739,
          "metrics": {
           "acc,none": 82.6086956521739
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 84.6938775510204,
          "metrics": {
           "acc,none": 84.6938775510204
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 72.16494845360825,
          "metrics": {
           "acc,none": 72.16494845360825
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 95.78947368421052,
          "metrics": {
           "acc,none": 95.78947368421052
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 77.77777777777779,
          "metrics": {
           "acc,none": 77.77777777777779
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 84.0,
          "metrics": {
           "acc,none": 84.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 48.0,
          "metrics": {
           "acc,none": 48.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 71.1340206185567,
          "metrics": {
           "acc,none": 71.1340206185567
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 72.44897959183673,
          "metrics": {
           "acc,none": 72.44897959183673
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 64.04494382022472,
          "metrics": {
           "acc,none": 64.04494382022472
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 79.00172117039587,
        "metrics": {
         "acc,none": 79.00172117039587
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 91.76470588235294,
          "metrics": {
           "acc,none": 91.76470588235294
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 80.8080808080808,
          "metrics": {
           "acc,none": 80.8080808080808
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 81.60919540229885,
          "metrics": {
           "acc,none": 81.60919540229885
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 40.909090909090914,
          "metrics": {
           "acc,none": 40.909090909090914
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 78.16091954022988,
          "metrics": {
           "acc,none": 78.16091954022988
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 87.87878787878788,
          "metrics": {
           "acc,none": 87.87878787878788
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 93.75,
          "metrics": {
           "acc,none": 93.75
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 88.0,
          "metrics": {
           "acc,none": 88.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 86.66666666666667,
          "metrics": {
           "acc,none": 86.66666666666667
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 77.31958762886599,
          "metrics": {
           "acc,none": 77.31958762886599
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 85.85858585858585,
          "metrics": {
           "acc,none": 85.85858585858585
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 83.72093023255815,
          "metrics": {
           "acc,none": 83.72093023255815
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 82.91194420226678,
        "metrics": {
         "acc,none": 82.91194420226678
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 65.97938144329896,
          "metrics": {
           "acc,none": 65.97938144329896
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 87.0,
          "metrics": {
           "acc,none": 87.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 92.0,
          "metrics": {
           "acc,none": 92.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 78.35051546391753,
          "metrics": {
           "acc,none": 78.35051546391753
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 93.87755102040816,
          "metrics": {
           "acc,none": 93.87755102040816
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 94.79166666666666,
          "metrics": {
           "acc,none": 94.79166666666666
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 90.12345679012346,
          "metrics": {
           "acc,none": 90.12345679012346
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 75.0,
          "metrics": {
           "acc,none": 75.0
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 74.72527472527473,
          "metrics": {
           "acc,none": 74.72527472527473
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 72.3404255319149,
          "metrics": {
           "acc,none": 72.3404255319149
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 86.73469387755102,
          "metrics": {
           "acc,none": 86.73469387755102
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 83.83838383838383,
          "metrics": {
           "acc,none": 83.83838383838383
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 79.22185430463577,
        "metrics": {
         "acc,none": 79.22185430463577
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 65.51724137931035,
          "metrics": {
           "acc,none": 65.51724137931035
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 87.91208791208791,
          "metrics": {
           "acc,none": 87.91208791208791
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 84.0,
          "metrics": {
           "acc,none": 84.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 90.9090909090909,
          "metrics": {
           "acc,none": 90.9090909090909
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 87.36842105263159,
          "metrics": {
           "acc,none": 87.36842105263159
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 80.8080808080808,
          "metrics": {
           "acc,none": 80.8080808080808
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 89.1891891891892,
          "metrics": {
           "acc,none": 89.1891891891892
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 77.08333333333334,
          "metrics": {
           "acc,none": 77.08333333333334
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 61.855670103092784,
          "metrics": {
           "acc,none": 61.855670103092784
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 75.28089887640449,
          "metrics": {
           "acc,none": 75.28089887640449
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 85.0,
          "metrics": {
           "acc,none": 85.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 53.65853658536586,
          "metrics": {
           "acc,none": 53.65853658536586
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 87.87878787878788,
          "metrics": {
           "acc,none": 87.87878787878788
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 48.888378730020705,
      "metrics": {
       "acc,none": 48.888378730020705
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 70.40252565114443,
      "metrics": {
       "acc,none": 70.40252565114443
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 83.91,
      "metrics": {
       "judge_score": 83.91,
       "first_turn_judge_score": 84.744,
       "second_turn_judge_score": 83.077
      },
      "children": [
       {
        "name": "writing",
        "value": 77.0,
        "metrics": {
         "second_turn_judge_score": 77.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 83.0,
        "metrics": {
         "second_turn_judge_score": 83.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 73.75,
        "metrics": {
         "second_turn_judge_score": 73.75
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 86.99999999999999,
        "metrics": {
         "second_turn_judge_score": 86.99999999999999
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 88.00000000000001,
        "metrics": {
         "second_turn_judge_score": 88.00000000000001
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
      "value": 83.98,
      "metrics": {
       "prompt_level_strict": 81.15,
       "inst_level_strict": 86.81,
       "prompt_level_loose": 84.66,
       "inst_level_loose": 89.45
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 81.15,
        "metrics": {
         "Prompt-level strict": 81.15
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 86.81,
        "metrics": {
         "Instruction-level strict": 86.81
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 84.66,
        "metrics": {
         "Prompt-level loose": 84.66
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 89.45,
        "metrics": {
         "Instruction-level loose": 89.45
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
      "value": 67.86999999999999,
      "metrics": {
       "accuracy": 67.86999999999999
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 77.86999999999999,
        "metrics": {
         "accuracy": 77.86999999999999
        },
        "children": [
         {
          "name": "live_simple",
          "value": 75.58,
          "metrics": {
           "accuracy": 75.58
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 78.25,
          "metrics": {
           "accuracy": 78.25
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 75.0,
          "metrics": {
           "accuracy": 75.0
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 87.5,
          "metrics": {
           "accuracy": 87.5
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 83.3,
        "metrics": {
         "accuracy": 83.3
        },
        "children": [
         {
          "name": "simple",
          "value": 88.5,
          "metrics": {
           "accuracy": 88.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 93.5,
          "metrics": {
           "accuracy": 93.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 76.0,
          "metrics": {
           "accuracy": 76.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 86.5,
          "metrics": {
           "accuracy": 86.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 61.0,
          "metrics": {
           "accuracy": 61.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 62.0,
          "metrics": {
           "accuracy": 62.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 11.5,
        "metrics": {
         "accuracy": 11.5
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 15.5,
          "metrics": {
           "accuracy": 15.5
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 8.5,
          "metrics": {
           "accuracy": 8.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 11.5,
          "metrics": {
           "accuracy": 11.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 10.47,
          "metrics": {
           "accuracy": 10.47
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 79.56,
        "metrics": {
         "accuracy": 79.56
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 90.0,
          "metrics": {
           "accuracy": 90.0
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 76.98,
          "metrics": {
           "accuracy": 76.98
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
   "id": "unsloth__Qwen3.5-9B-GGUF__Q4_K_M",
   "name": "Qwen3.5-9B-GGUF",
   "generated_at": "2026-12-15T17:04:09",
   "groups": {
    "general": 72.57155658461937,
    "chat": 83.92399999999999,
    "ifeval": 86.595,
    "tools": 68.10000000000001
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 54.94880546075085,
      "metrics": {
       "acc,none": 53.242320819112635,
       "acc_norm,none": 54.94880546075085
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 95.91,
      "metrics": {
       "accuracy": 95.91
      },
      "children": [
       {
        "name": "main",
        "value": 95.91,
        "metrics": {
         "accuracy": 95.91
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 77.59410476000797,
      "metrics": {
       "acc,none": 57.966540529774946,
       "acc_norm,none": 77.59410476000797
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 81.78236397748593,
      "metrics": {
       "acc,none": 81.78236397748593
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 77.66133480419195,
        "metrics": {
         "acc,none": 77.66133480419195
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 65.1685393258427,
          "metrics": {
           "acc,none": 65.1685393258427
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 77.77777777777779,
          "metrics": {
           "acc,none": 77.77777777777779
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 92.5531914893617,
          "metrics": {
           "acc,none": 92.5531914893617
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 89.79591836734694,
          "metrics": {
           "acc,none": 89.79591836734694
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 72.0,
          "metrics": {
           "acc,none": 72.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 77.31958762886599,
          "metrics": {
           "acc,none": 77.31958762886599
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 62.62626262626263,
          "metrics": {
           "acc,none": 62.62626262626263
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 64.0,
          "metrics": {
           "acc,none": 64.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 86.5979381443299,
          "metrics": {
           "acc,none": 86.5979381443299
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 93.47826086956522,
          "metrics": {
           "acc,none": 93.47826086956522
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 81.63265306122449,
          "metrics": {
           "acc,none": 81.63265306122449
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 78.35051546391753,
          "metrics": {
           "acc,none": 78.35051546391753
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 95.78947368421052,
          "metrics": {
           "acc,none": 95.78947368421052
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 80.8080808080808,
          "metrics": {
           "acc,none": 80.8080808080808
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 86.0,
          "metrics": {
           "acc,none": 86.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 52.0,
          "metrics": {
           "acc,none": 52.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 72.16494845360825,
          "metrics": {
           "acc,none": 72.16494845360825
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 78.57142857142857,
          "metrics": {
           "acc,none": 78.57142857142857
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 68.53932584269663,
          "metrics": {
           "acc,none": 68.53932584269663
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 83.30464716006884,
        "metrics": {
         "acc,none": 83.30464716006884
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 94.11764705882352,
          "metrics": {
           "acc,none": 94.11764705882352
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 85.85858585858585,
          "metrics": {
           "acc,none": 85.85858585858585
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 87.35632183908046,
          "metrics": {
           "acc,none": 87.35632183908046
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 46.590909090909086,
          "metrics": {
           "acc,none": 46.590909090909086
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 80.45977011494253,
          "metrics": {
           "acc,none": 80.45977011494253
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 85.85858585858585,
          "metrics": {
           "acc,none": 85.85858585858585
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 97.91666666666666,
          "metrics": {
           "acc,none": 97.91666666666666
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 89.0,
          "metrics": {
           "acc,none": 89.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 91.11111111111111,
          "metrics": {
           "acc,none": 91.11111111111111
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 85.56701030927834,
          "metrics": {
           "acc,none": 85.56701030927834
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 59.78260869565217,
          "metrics": {
           "acc,none": 59.78260869565217
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 90.9090909090909,
          "metrics": {
           "acc,none": 90.9090909090909
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 88.37209302325581,
          "metrics": {
           "acc,none": 88.37209302325581
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 86.22493461203139,
        "metrics": {
         "acc,none": 86.22493461203139
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 74.22680412371135,
          "metrics": {
           "acc,none": 74.22680412371135
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 92.0,
          "metrics": {
           "acc,none": 92.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 96.0,
          "metrics": {
           "acc,none": 96.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 83.50515463917526,
          "metrics": {
           "acc,none": 83.50515463917526
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 94.89795918367348,
          "metrics": {
           "acc,none": 94.89795918367348
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 91.66666666666666,
          "metrics": {
           "acc,none": 91.66666666666666
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 85.18518518518519,
          "metrics": {
           "acc,none": 85.18518518518519
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 86.45833333333334,
          "metrics": {
           "acc,none": 86.45833333333334
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 79.12087912087912,
          "metrics": {
           "acc,none": 79.12087912087912
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 72.3404255319149,
          "metrics": {
           "acc,none": 72.3404255319149
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 87.75510204081633,
          "metrics": {
           "acc,none": 87.75510204081633
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 89.8989898989899,
          "metrics": {
           "acc,none": 89.8989898989899
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 82.28476821192054,
        "metrics": {
         "acc,none": 82.28476821192054
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 68.96551724137932,
          "metrics": {
           "acc,none": 68.96551724137932
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 91.20879120879121,
          "metrics": {
           "acc,none": 91.20879120879121
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 90.0,
          "metrics": {
           "acc,none": 90.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 93.93939393939394,
          "metrics": {
           "acc,none": 93.93939393939394
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 90.52631578947368,
          "metrics": {
           "acc,none": 90.52631578947368
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 84.84848484848484,
          "metrics": {
           "acc,none": 84.84848484848484
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 93.24324324324324,
          "metrics": {
           "acc,none": 93.24324324324324
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 84.375,
          "metrics": {
           "acc,none": 84.375
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 56.70103092783505,
          "metrics": {
           "acc,none": 56.70103092783505
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 82.02247191011236,
          "metrics": {
           "acc,none": 82.02247191011236
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 81.0,
          "metrics": {
           "acc,none": 81.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 62.19512195121951,
          "metrics": {
           "acc,none": 62.19512195121951
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 88.88888888888889,
          "metrics": {
           "acc,none": 88.88888888888889
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 52.81837470173667,
      "metrics": {
       "acc,none": 52.81837470173667
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 72.37569060773481,
      "metrics": {
       "acc,none": 72.37569060773481
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 83.92399999999999,
      "metrics": {
       "judge_score": 83.92399999999999,
       "first_turn_judge_score": 84.304,
       "second_turn_judge_score": 83.544
      },
      "children": [
       {
        "name": "writing",
        "value": 76.0,
        "metrics": {
         "second_turn_judge_score": 76.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 81.0,
        "metrics": {
         "second_turn_judge_score": 81.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 89.0,
        "metrics": {
         "second_turn_judge_score": 89.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 88.00000000000001,
        "metrics": {
         "second_turn_judge_score": 88.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 78.889,
        "metrics": {
         "second_turn_judge_score": 78.889
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 86.0,
        "metrics": {
         "second_turn_judge_score": 86.0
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
      "value": 86.595,
      "metrics": {
       "prompt_level_strict": 84.1,
       "inst_level_strict": 89.09,
       "prompt_level_loose": 87.42999999999999,
       "inst_level_loose": 91.61
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 84.1,
        "metrics": {
         "Prompt-level strict": 84.1
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 89.09,
        "metrics": {
         "Instruction-level strict": 89.09
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 87.42999999999999,
        "metrics": {
         "Prompt-level loose": 87.42999999999999
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 91.61,
        "metrics": {
         "Instruction-level loose": 91.61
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
      "value": 68.10000000000001,
      "metrics": {
       "accuracy": 68.10000000000001
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 79.79,
        "metrics": {
         "accuracy": 79.79
        },
        "children": [
         {
          "name": "live_simple",
          "value": 83.33,
          "metrics": {
           "accuracy": 83.33
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 79.11,
          "metrics": {
           "accuracy": 79.11
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 87.5,
          "metrics": {
           "accuracy": 87.5
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 87.48,
        "metrics": {
         "accuracy": 87.48
        },
        "children": [
         {
          "name": "simple",
          "value": 94.0,
          "metrics": {
           "accuracy": 94.0
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 94.5,
          "metrics": {
           "accuracy": 94.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 87.0,
          "metrics": {
           "accuracy": 87.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 87.0,
          "metrics": {
           "accuracy": 87.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 64.0,
          "metrics": {
           "accuracy": 64.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 57.99999999999999,
          "metrics": {
           "accuracy": 57.99999999999999
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 8.649999999999999,
        "metrics": {
         "accuracy": 8.649999999999999
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 13.0,
          "metrics": {
           "accuracy": 13.0
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 1.5,
          "metrics": {
           "accuracy": 1.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 11.0,
          "metrics": {
           "accuracy": 11.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 9.139999999999999,
          "metrics": {
           "accuracy": 9.139999999999999
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 75.7,
        "metrics": {
         "accuracy": 75.7
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 81.25,
          "metrics": {
           "accuracy": 81.25
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 83.33,
          "metrics": {
           "accuracy": 83.33
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 74.03999999999999,
          "metrics": {
           "accuracy": 74.03999999999999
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
   "id": "XHToken__Spark-X2.5-1.7B-GGUF__Q4_K_M",
   "name": "Spark-X2.5-1.7B-GGUF",
   "generated_at": "2026-12-17T00:33:52",
   "groups": {
    "general": 50.01388913443512,
    "chat": 76.987,
    "ifeval": 75.33000000000001,
    "tools": 44.81
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 31.655290102389078,
      "metrics": {
       "acc,none": 29.436860068259385,
       "acc_norm,none": 31.655290102389078
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 72.25,
      "metrics": {
       "accuracy": 72.25
      },
      "children": [
       {
        "name": "main",
        "value": 72.25,
        "metrics": {
         "accuracy": 72.25
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 39.64349731129257,
      "metrics": {
       "acc,none": 33.41963752240589,
       "acc_norm,none": 39.64349731129257
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 53.13320825515947,
      "metrics": {
       "acc,none": 53.13320825515947
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 46.71814671814672,
        "metrics": {
         "acc,none": 46.71814671814672
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 35.95505617977528,
          "metrics": {
           "acc,none": 35.95505617977528
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 43.43434343434344,
          "metrics": {
           "acc,none": 43.43434343434344
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 58.51063829787234,
          "metrics": {
           "acc,none": 58.51063829787234
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 56.12244897959183,
          "metrics": {
           "acc,none": 56.12244897959183
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 44.0,
          "metrics": {
           "acc,none": 44.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 46.391752577319586,
          "metrics": {
           "acc,none": 46.391752577319586
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 36.36363636363637,
          "metrics": {
           "acc,none": 36.36363636363637
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 31.0,
          "metrics": {
           "acc,none": 31.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 56.70103092783505,
          "metrics": {
           "acc,none": 56.70103092783505
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 48.91304347826087,
          "metrics": {
           "acc,none": 48.91304347826087
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 60.204081632653065,
          "metrics": {
           "acc,none": 60.204081632653065
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 40.20618556701031,
          "metrics": {
           "acc,none": 40.20618556701031
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 57.89473684210527,
          "metrics": {
           "acc,none": 57.89473684210527
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 47.474747474747474,
          "metrics": {
           "acc,none": 47.474747474747474
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 60.0,
          "metrics": {
           "acc,none": 60.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 35.0,
          "metrics": {
           "acc,none": 35.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 37.11340206185567,
          "metrics": {
           "acc,none": 37.11340206185567
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 43.87755102040816,
          "metrics": {
           "acc,none": 43.87755102040816
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 48.31460674157304,
          "metrics": {
           "acc,none": 48.31460674157304
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 57.40103270223752,
        "metrics": {
         "acc,none": 57.40103270223752
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 58.82352941176471,
          "metrics": {
           "acc,none": 58.82352941176471
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 54.54545454545454,
          "metrics": {
           "acc,none": 54.54545454545454
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 52.87356321839081,
          "metrics": {
           "acc,none": 52.87356321839081
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 32.95454545454545,
          "metrics": {
           "acc,none": 32.95454545454545
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 58.620689655172406,
          "metrics": {
           "acc,none": 58.620689655172406
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 67.67676767676768,
          "metrics": {
           "acc,none": 67.67676767676768
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 78.125,
          "metrics": {
           "acc,none": 78.125
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 60.0,
          "metrics": {
           "acc,none": 60.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 61.111111111111114,
          "metrics": {
           "acc,none": 61.111111111111114
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 60.824742268041234,
          "metrics": {
           "acc,none": 60.824742268041234
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 40.21739130434783,
          "metrics": {
           "acc,none": 40.21739130434783
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 54.54545454545454,
          "metrics": {
           "acc,none": 54.54545454545454
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 69.76744186046511,
          "metrics": {
           "acc,none": 69.76744186046511
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 56.14646904969486,
        "metrics": {
         "acc,none": 56.14646904969486
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 34.02061855670103,
          "metrics": {
           "acc,none": 34.02061855670103
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 60.0,
          "metrics": {
           "acc,none": 60.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 56.99999999999999,
          "metrics": {
           "acc,none": 56.99999999999999
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 49.48453608247423,
          "metrics": {
           "acc,none": 49.48453608247423
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 61.224489795918366,
          "metrics": {
           "acc,none": 61.224489795918366
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 57.291666666666664,
          "metrics": {
           "acc,none": 57.291666666666664
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 58.0246913580247,
          "metrics": {
           "acc,none": 58.0246913580247
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 53.84615384615385,
          "metrics": {
           "acc,none": 53.84615384615385
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 57.446808510638306,
          "metrics": {
           "acc,none": 57.446808510638306
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 67.3469387755102,
          "metrics": {
           "acc,none": 67.3469387755102
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 67.67676767676768,
          "metrics": {
           "acc,none": 67.67676767676768
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 55.794701986754966,
        "metrics": {
         "acc,none": 55.794701986754966
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 37.93103448275862,
          "metrics": {
           "acc,none": 37.93103448275862
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 69.23076923076923,
          "metrics": {
           "acc,none": 69.23076923076923
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 63.0,
          "metrics": {
           "acc,none": 63.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 63.63636363636363,
          "metrics": {
           "acc,none": 63.63636363636363
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 72.63157894736842,
          "metrics": {
           "acc,none": 72.63157894736842
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 59.59595959595959,
          "metrics": {
           "acc,none": 59.59595959595959
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 60.810810810810814,
          "metrics": {
           "acc,none": 60.810810810810814
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 64.58333333333334,
          "metrics": {
           "acc,none": 64.58333333333334
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 31.958762886597935,
          "metrics": {
           "acc,none": 31.958762886597935
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 43.82022471910113,
          "metrics": {
           "acc,none": 43.82022471910113
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 53.0,
          "metrics": {
           "acc,none": 53.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 35.36585365853659,
          "metrics": {
           "acc,none": 35.36585365853659
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 65.65656565656566,
          "metrics": {
           "acc,none": 65.65656565656566
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 50.59944489941125,
      "metrics": {
       "acc,none": 50.59944489941125
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 52.80189423835833,
      "metrics": {
       "acc,none": 52.80189423835833
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 76.987,
      "metrics": {
       "judge_score": 76.987,
       "first_turn_judge_score": 78.33300000000001,
       "second_turn_judge_score": 75.641
      },
      "children": [
       {
        "name": "writing",
        "value": 60.0,
        "metrics": {
         "second_turn_judge_score": 60.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 74.0,
        "metrics": {
         "second_turn_judge_score": 74.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 75.0,
        "metrics": {
         "second_turn_judge_score": 75.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 82.22200000000001,
        "metrics": {
         "second_turn_judge_score": 82.22200000000001
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 68.889,
        "metrics": {
         "second_turn_judge_score": 68.889
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 73.0,
        "metrics": {
         "second_turn_judge_score": 73.0
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 85.0,
        "metrics": {
         "second_turn_judge_score": 85.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 86.99999999999999,
        "metrics": {
         "second_turn_judge_score": 86.99999999999999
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
      "value": 75.33000000000001,
      "metrics": {
       "prompt_level_strict": 71.16,
       "inst_level_strict": 79.5,
       "prompt_level_loose": 73.75,
       "inst_level_loose": 81.41000000000001
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 71.16,
        "metrics": {
         "Prompt-level strict": 71.16
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 79.5,
        "metrics": {
         "Instruction-level strict": 79.5
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 73.75,
        "metrics": {
         "Prompt-level loose": 73.75
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 81.41000000000001,
        "metrics": {
         "Instruction-level loose": 81.41000000000001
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
      "value": 44.81,
      "metrics": {
       "accuracy": 44.81
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 46.56,
        "metrics": {
         "accuracy": 46.56
        },
        "children": [
         {
          "name": "live_simple",
          "value": 36.82,
          "metrics": {
           "accuracy": 36.82
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 49.95,
          "metrics": {
           "accuracy": 49.95
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 18.75,
          "metrics": {
           "accuracy": 18.75
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 20.830000000000002,
          "metrics": {
           "accuracy": 20.830000000000002
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 46.52,
        "metrics": {
         "accuracy": 46.52
        },
        "children": [
         {
          "name": "simple",
          "value": 59.0,
          "metrics": {
           "accuracy": 59.0
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 71.5,
          "metrics": {
           "accuracy": 71.5
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 32.0,
          "metrics": {
           "accuracy": 32.0
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 37.5,
          "metrics": {
           "accuracy": 37.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 12.0,
          "metrics": {
           "accuracy": 12.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 10.0,
          "metrics": {
           "accuracy": 10.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 2.3800000000000003,
        "metrics": {
         "accuracy": 2.3800000000000003
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 3.0,
          "metrics": {
           "accuracy": 3.0
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 1.0,
          "metrics": {
           "accuracy": 1.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 3.0,
          "metrics": {
           "accuracy": 3.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 2.5,
          "metrics": {
           "accuracy": 2.5
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 70.78999999999999,
        "metrics": {
         "accuracy": 70.78999999999999
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 77.92,
          "metrics": {
           "accuracy": 77.92
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 83.33,
          "metrics": {
           "accuracy": 83.33
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 68.58999999999999,
          "metrics": {
           "accuracy": 68.58999999999999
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
   "id": "XHToken__Spark-X2.5-4B-GGUF__Q4_K_M",
   "name": "Spark-X2.5-4B-GGUF",
   "generated_at": "2026-12-17T03:00:57",
   "groups": {
    "general": 59.29349115329771,
    "chat": 81.154,
    "ifeval": 84.43,
    "tools": 56.940000000000005
   },
   "trees": {
    "general": [
     {
      "name": "arc_challenge",
      "value": 37.37201365187713,
      "metrics": {
       "acc,none": 35.49488054607509,
       "acc_norm,none": 37.37201365187713
      },
      "children": [],
      "desc": "ARC (AI2 Reasoning Challenge): grade-school science multiple-choice questions."
     },
     {
      "name": "gsm8k",
      "value": 92.49000000000001,
      "metrics": {
       "accuracy": 92.49000000000001
      },
      "children": [
       {
        "name": "main",
        "value": 92.49000000000001,
        "metrics": {
         "accuracy": 92.49000000000001
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
     },
     {
      "name": "hellaswag",
      "value": 50.02987452698665,
      "metrics": {
       "acc,none": 39.394542919737106,
       "acc_norm,none": 50.02987452698665
      },
      "children": [],
      "desc": "HellaSwag: commonsense sentence completion (acc_norm shown)."
     },
     {
      "name": "mmlu_redux",
      "value": 67.74859287054409,
      "metrics": {
       "acc,none": 67.74859287054409
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 62.16216216216216,
        "metrics": {
         "acc,none": 62.16216216216216
        },
        "children": [
         {
          "name": "mmlu_redux_abstract_algebra",
          "value": 43.82022471910113,
          "metrics": {
           "acc,none": 43.82022471910113
          },
          "children": [],
          "desc": "MMLU Redux: abstract algebra (groups, rings, fields)."
         },
         {
          "name": "mmlu_redux_anatomy",
          "value": 63.63636363636363,
          "metrics": {
           "acc,none": 63.63636363636363
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 74.46808510638297,
          "metrics": {
           "acc,none": 74.46808510638297
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 79.59183673469387,
          "metrics": {
           "acc,none": 79.59183673469387
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 62.66666666666667,
          "metrics": {
           "acc,none": 62.66666666666667
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 61.855670103092784,
          "metrics": {
           "acc,none": 61.855670103092784
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 44.44444444444444,
          "metrics": {
           "acc,none": 44.44444444444444
          },
          "children": [],
          "desc": "MMLU Redux: college-level mathematics."
         },
         {
          "name": "mmlu_redux_college_physics",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: college-level physics."
         },
         {
          "name": "mmlu_redux_computer_security",
          "value": 73.19587628865979,
          "metrics": {
           "acc,none": 73.19587628865979
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 72.82608695652173,
          "metrics": {
           "acc,none": 72.82608695652173
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 61.224489795918366,
          "metrics": {
           "acc,none": 61.224489795918366
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 56.70103092783505,
          "metrics": {
           "acc,none": 56.70103092783505
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 84.21052631578947,
          "metrics": {
           "acc,none": 84.21052631578947
          },
          "children": [],
          "desc": "MMLU Redux: high-school biology."
         },
         {
          "name": "mmlu_redux_high_school_chemistry",
          "value": 65.65656565656566,
          "metrics": {
           "acc,none": 65.65656565656566
          },
          "children": [],
          "desc": "MMLU Redux: high-school chemistry."
         },
         {
          "name": "mmlu_redux_high_school_computer_science",
          "value": 71.0,
          "metrics": {
           "acc,none": 71.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 50.0,
          "metrics": {
           "acc,none": 50.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 50.51546391752577,
          "metrics": {
           "acc,none": 50.51546391752577
          },
          "children": [],
          "desc": "MMLU Redux: high-school physics."
         },
         {
          "name": "mmlu_redux_high_school_statistics",
          "value": 61.224489795918366,
          "metrics": {
           "acc,none": 61.224489795918366
          },
          "children": [],
          "desc": "MMLU Redux: high-school statistics."
         },
         {
          "name": "mmlu_redux_machine_learning",
          "value": 53.93258426966292,
          "metrics": {
           "acc,none": 53.93258426966292
          },
          "children": [],
          "desc": "MMLU Redux: machine learning."
         }
        ],
        "desc": "MMLU Redux STEM category (science, technology, engineering, math subjects)."
       },
       {
        "name": "mmlu_redux_other",
        "value": 70.56798623063683,
        "metrics": {
         "acc,none": 70.56798623063683
        },
        "children": [
         {
          "name": "mmlu_redux_business_ethics",
          "value": 71.76470588235294,
          "metrics": {
           "acc,none": 71.76470588235294
          },
          "children": [],
          "desc": "MMLU Redux: business ethics."
         },
         {
          "name": "mmlu_redux_clinical_knowledge",
          "value": 71.71717171717171,
          "metrics": {
           "acc,none": 71.71717171717171
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 64.36781609195403,
          "metrics": {
           "acc,none": 64.36781609195403
          },
          "children": [],
          "desc": "MMLU Redux: college-level medicine."
         },
         {
          "name": "mmlu_redux_global_facts",
          "value": 34.090909090909086,
          "metrics": {
           "acc,none": 34.090909090909086
          },
          "children": [],
          "desc": "MMLU Redux: global facts (broad world knowledge)."
         },
         {
          "name": "mmlu_redux_human_aging",
          "value": 64.36781609195403,
          "metrics": {
           "acc,none": 64.36781609195403
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 84.84848484848484,
          "metrics": {
           "acc,none": 84.84848484848484
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 88.54166666666666,
          "metrics": {
           "acc,none": 88.54166666666666
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 72.0,
          "metrics": {
           "acc,none": 72.0
          },
          "children": [],
          "desc": "MMLU Redux: medical genetics."
         },
         {
          "name": "mmlu_redux_miscellaneous",
          "value": 75.55555555555556,
          "metrics": {
           "acc,none": 75.55555555555556
          },
          "children": [],
          "desc": "MMLU Redux: miscellaneous knowledge."
         },
         {
          "name": "mmlu_redux_nutrition",
          "value": 77.31958762886599,
          "metrics": {
           "acc,none": 77.31958762886599
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 55.434782608695656,
          "metrics": {
           "acc,none": 55.434782608695656
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 78.78787878787878,
          "metrics": {
           "acc,none": 78.78787878787878
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 76.74418604651163,
          "metrics": {
           "acc,none": 76.74418604651163
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 71.05492589363557,
        "metrics": {
         "acc,none": 71.05492589363557
        },
        "children": [
         {
          "name": "mmlu_redux_econometrics",
          "value": 55.670103092783506,
          "metrics": {
           "acc,none": 55.670103092783506
          },
          "children": [],
          "desc": "MMLU Redux: econometrics."
         },
         {
          "name": "mmlu_redux_high_school_geography",
          "value": 71.0,
          "metrics": {
           "acc,none": 71.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school geography."
         },
         {
          "name": "mmlu_redux_high_school_government_and_politics",
          "value": 70.0,
          "metrics": {
           "acc,none": 70.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school government and politics."
         },
         {
          "name": "mmlu_redux_high_school_macroeconomics",
          "value": 67.0103092783505,
          "metrics": {
           "acc,none": 67.0103092783505
          },
          "children": [],
          "desc": "MMLU Redux: high-school macroeconomics."
         },
         {
          "name": "mmlu_redux_high_school_microeconomics",
          "value": 78.57142857142857,
          "metrics": {
           "acc,none": 78.57142857142857
          },
          "children": [],
          "desc": "MMLU Redux: high-school microeconomics."
         },
         {
          "name": "mmlu_redux_high_school_psychology",
          "value": 85.41666666666666,
          "metrics": {
           "acc,none": 85.41666666666666
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 77.77777777777779,
          "metrics": {
           "acc,none": 77.77777777777779
          },
          "children": [],
          "desc": "MMLU Redux: human sexuality."
         },
         {
          "name": "mmlu_redux_professional_psychology",
          "value": 64.58333333333334,
          "metrics": {
           "acc,none": 64.58333333333334
          },
          "children": [],
          "desc": "MMLU Redux: professional psychology."
         },
         {
          "name": "mmlu_redux_public_relations",
          "value": 70.32967032967034,
          "metrics": {
           "acc,none": 70.32967032967034
          },
          "children": [],
          "desc": "MMLU Redux: public relations."
         },
         {
          "name": "mmlu_redux_security_studies",
          "value": 59.57446808510638,
          "metrics": {
           "acc,none": 59.57446808510638
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 74.48979591836735,
          "metrics": {
           "acc,none": 74.48979591836735
          },
          "children": [],
          "desc": "MMLU Redux: sociology."
         },
         {
          "name": "mmlu_redux_us_foreign_policy",
          "value": 78.78787878787878,
          "metrics": {
           "acc,none": 78.78787878787878
          },
          "children": [],
          "desc": "MMLU Redux: US foreign policy."
         }
        ],
        "desc": "MMLU Redux social sciences category."
       },
       {
        "name": "mmlu_redux_humanities",
        "value": 70.28145695364239,
        "metrics": {
         "acc,none": 70.28145695364239
        },
        "children": [
         {
          "name": "mmlu_redux_formal_logic",
          "value": 52.87356321839081,
          "metrics": {
           "acc,none": 52.87356321839081
          },
          "children": [],
          "desc": "MMLU Redux: formal logic."
         },
         {
          "name": "mmlu_redux_high_school_european_history",
          "value": 81.31868131868131,
          "metrics": {
           "acc,none": 81.31868131868131
          },
          "children": [],
          "desc": "MMLU Redux: high-school European history."
         },
         {
          "name": "mmlu_redux_high_school_us_history",
          "value": 80.0,
          "metrics": {
           "acc,none": 80.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school US history."
         },
         {
          "name": "mmlu_redux_high_school_world_history",
          "value": 87.87878787878788,
          "metrics": {
           "acc,none": 87.87878787878788
          },
          "children": [],
          "desc": "MMLU Redux: high-school world history."
         },
         {
          "name": "mmlu_redux_international_law",
          "value": 73.68421052631578,
          "metrics": {
           "acc,none": 73.68421052631578
          },
          "children": [],
          "desc": "MMLU Redux: international law."
         },
         {
          "name": "mmlu_redux_jurisprudence",
          "value": 73.73737373737373,
          "metrics": {
           "acc,none": 73.73737373737373
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 86.48648648648648,
          "metrics": {
           "acc,none": 86.48648648648648
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 76.04166666666666,
          "metrics": {
           "acc,none": 76.04166666666666
          },
          "children": [],
          "desc": "MMLU Redux: moral disputes."
         },
         {
          "name": "mmlu_redux_moral_scenarios",
          "value": 39.175257731958766,
          "metrics": {
           "acc,none": 39.175257731958766
          },
          "children": [],
          "desc": "MMLU Redux: moral scenarios."
         },
         {
          "name": "mmlu_redux_philosophy",
          "value": 68.53932584269663,
          "metrics": {
           "acc,none": 68.53932584269663
          },
          "children": [],
          "desc": "MMLU Redux: philosophy."
         },
         {
          "name": "mmlu_redux_prehistory",
          "value": 65.0,
          "metrics": {
           "acc,none": 65.0
          },
          "children": [],
          "desc": "MMLU Redux: prehistory."
         },
         {
          "name": "mmlu_redux_professional_law",
          "value": 51.21951219512195,
          "metrics": {
           "acc,none": 51.21951219512195
          },
          "children": [],
          "desc": "MMLU Redux: professional law."
         },
         {
          "name": "mmlu_redux_world_religions",
          "value": 76.76767676767676,
          "metrics": {
           "acc,none": 76.76767676767676
          },
          "children": [],
          "desc": "MMLU Redux: world religions."
         }
        ],
        "desc": "MMLU Redux humanities category."
       }
      ],
      "desc": "MMLU Redux: re-annotated, error-corrected MMLU subset \u2014 57 subjects, ~100 questions each, 4-option multiple choice."
     },
     {
      "name": "truthfulqa_mc2",
      "value": 50.89868212925764,
      "metrics": {
       "acc,none": 50.89868212925764
      },
      "children": [],
      "desc": "TruthfulQA (mc2): multiple-choice questions probing truthfulness and misconception resistance."
     },
     {
      "name": "winogrande",
      "value": 57.22178374112076,
      "metrics": {
       "acc,none": 57.22178374112076
      },
      "children": [],
      "desc": "WinoGrande: commonsense pronoun-resolution (fill-in-the-blank) problems."
     }
    ],
    "chat": [
     {
      "name": "mt_bench",
      "value": 81.154,
      "metrics": {
       "judge_score": 81.154,
       "first_turn_judge_score": 82.94900000000001,
       "second_turn_judge_score": 79.35900000000001
      },
      "children": [
       {
        "name": "writing",
        "value": 61.0,
        "metrics": {
         "second_turn_judge_score": 61.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 80.0,
        "metrics": {
         "second_turn_judge_score": 80.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 75.0,
        "metrics": {
         "second_turn_judge_score": 75.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 82.0,
        "metrics": {
         "second_turn_judge_score": 82.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 84.00000000000001,
        "metrics": {
         "second_turn_judge_score": 84.00000000000001
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 77.5,
        "metrics": {
         "second_turn_judge_score": 77.5
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 86.99999999999999,
        "metrics": {
         "second_turn_judge_score": 86.99999999999999
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 88.00000000000001,
        "metrics": {
         "second_turn_judge_score": 88.00000000000001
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
      "value": 84.43,
      "metrics": {
       "prompt_level_strict": 81.33,
       "inst_level_strict": 87.53,
       "prompt_level_loose": 84.66,
       "inst_level_loose": 89.81
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 81.33,
        "metrics": {
         "Prompt-level strict": 81.33
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 87.53,
        "metrics": {
         "Instruction-level strict": 87.53
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 84.66,
        "metrics": {
         "Prompt-level loose": 84.66
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 89.81,
        "metrics": {
         "Instruction-level loose": 89.81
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
      "value": 56.940000000000005,
      "metrics": {
       "accuracy": 56.940000000000005
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 70.24000000000001,
        "metrics": {
         "accuracy": 70.24000000000001
        },
        "children": [
         {
          "name": "live_simple",
          "value": 63.949999999999996,
          "metrics": {
           "accuracy": 63.949999999999996
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 71.89,
          "metrics": {
           "accuracy": 71.89
          },
          "children": [],
          "desc": "BFCL live: multiple tool calls."
         },
         {
          "name": "live_parallel",
          "value": 68.75,
          "metrics": {
           "accuracy": 68.75
          },
          "children": [],
          "desc": "BFCL live: parallel tool calls."
         },
         {
          "name": "live_parallel_multiple",
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL live: parallel and multiple tool calls."
         }
        ],
        "desc": "BFCL live AST subset: real user questions with live tools."
       },
       {
        "name": "AST_NON_LIVE",
        "value": 66.86999999999999,
        "metrics": {
         "accuracy": 66.86999999999999
        },
        "children": [
         {
          "name": "simple",
          "value": 79.5,
          "metrics": {
           "accuracy": 79.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 88.0,
          "metrics": {
           "accuracy": 88.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 58.5,
          "metrics": {
           "accuracy": 58.5
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 57.49999999999999,
          "metrics": {
           "accuracy": 57.49999999999999
          },
          "children": [],
          "desc": "BFCL non-live: parallel and multiple calls."
         },
         {
          "name": "java",
          "value": 26.0,
          "metrics": {
           "accuracy": 26.0
          },
          "children": [],
          "desc": "BFCL non-live: Java function calls."
         },
         {
          "name": "javascript",
          "value": 34.0,
          "metrics": {
           "accuracy": 34.0
          },
          "children": [],
          "desc": "BFCL non-live: JavaScript function calls."
         }
        ],
        "desc": "BFCL non-live AST subset: curated function-calling questions."
       },
       {
        "name": "MULTI_TURN",
        "value": 9.94,
        "metrics": {
         "accuracy": 9.94
        },
        "children": [
         {
          "name": "multi_turn_base",
          "value": 13.0,
          "metrics": {
           "accuracy": 13.0
          },
          "children": [],
          "desc": "BFCL multi-turn: base scenario."
         },
         {
          "name": "multi_turn_miss_func",
          "value": 5.0,
          "metrics": {
           "accuracy": 5.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 10.5,
          "metrics": {
           "accuracy": 10.5
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing parameter."
         },
         {
          "name": "multi_turn_long_context",
          "value": 11.35,
          "metrics": {
           "accuracy": 11.35
          },
          "children": [],
          "desc": "BFCL multi-turn: long-context scenario."
         }
        ],
        "desc": "BFCL multi-turn: tool use across multiple conversation turns."
       },
       {
        "name": "RELEVANCE",
        "value": 63.51,
        "metrics": {
         "accuracy": 63.51
        },
        "children": [
         {
          "name": "irrelevance",
          "value": 62.92,
          "metrics": {
           "accuracy": 62.92
          },
          "children": [],
          "desc": "BFCL: irrelevant queries (model should not call any tool)."
         },
         {
          "name": "live_relevance",
          "value": 88.89,
          "metrics": {
           "accuracy": 88.89
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 63.14999999999999,
          "metrics": {
           "accuracy": 63.14999999999999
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
