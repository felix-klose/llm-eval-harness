window.REPORT_DATA = {
 "generated_at": "2026-12-14 20:34:58",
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
   "id": "LiquidAI__LFM2.5-230M-GGUF__Q4_K_M",
   "name": "LFM2.5-230M-GGUF",
   "generated_at": "2026-12-14T19:11:53",
   "groups": {
    "general": 36.73142464802226,
    "chat": 63.71800000000001,
    "ifeval": 67.205,
    "tools": 41.21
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
      "value": 16.0,
      "metrics": {
       "accuracy": 16.0
      },
      "children": [
       {
        "name": "main",
        "value": 16.0,
        "metrics": {
         "accuracy": 16.0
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
      "value": 63.71800000000001,
      "metrics": {
       "judge_score": 63.71800000000001,
       "first_turn_judge_score": 63.205,
       "second_turn_judge_score": 64.231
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
        "value": 70.0,
        "metrics": {
         "second_turn_judge_score": 70.0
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
        "value": 60.0,
        "metrics": {
         "second_turn_judge_score": 60.0
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 52.0,
        "metrics": {
         "second_turn_judge_score": 52.0
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 51.111000000000004,
        "metrics": {
         "second_turn_judge_score": 51.111000000000004
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 76.0,
        "metrics": {
         "second_turn_judge_score": 76.0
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
      "value": 67.205,
      "metrics": {
       "prompt_level_strict": 62.11,
       "inst_level_strict": 72.3,
       "prompt_level_loose": 64.88000000000001,
       "inst_level_loose": 74.7
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 62.11,
        "metrics": {
         "Prompt-level strict": 62.11
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 72.3,
        "metrics": {
         "Instruction-level strict": 72.3
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 64.88000000000001,
        "metrics": {
         "Prompt-level loose": 64.88000000000001
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 74.7,
        "metrics": {
         "Instruction-level loose": 74.7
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
      "value": 41.21,
      "metrics": {
       "accuracy": 41.21
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 31.380000000000003,
        "metrics": {
         "accuracy": 31.380000000000003
        },
        "children": [
         {
          "name": "live_simple",
          "value": 28.29,
          "metrics": {
           "accuracy": 28.29
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 32.57,
          "metrics": {
           "accuracy": 32.57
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
        "value": 30.09,
        "metrics": {
         "accuracy": 30.09
        },
        "children": [
         {
          "name": "simple",
          "value": 38.25,
          "metrics": {
           "accuracy": 38.25
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 35.0,
          "metrics": {
           "accuracy": 35.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 19.5,
          "metrics": {
           "accuracy": 19.5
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
          "value": 21.0,
          "metrics": {
           "accuracy": 21.0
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
          "value": 1.0,
          "metrics": {
           "accuracy": 1.0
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
        "value": 92.02,
        "metrics": {
         "accuracy": 92.02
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
          "value": 44.440000000000005,
          "metrics": {
           "accuracy": 44.440000000000005
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 92.06,
          "metrics": {
           "accuracy": 92.06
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
   "generated_at": "2026-12-14T20:22:25",
   "groups": {
    "general": 37.0723673719079,
    "chat": 65.974,
    "ifeval": 74.87,
    "tools": 52.49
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
      "value": 10.54,
      "metrics": {
       "accuracy": 10.54
      },
      "children": [
       {
        "name": "main",
        "value": 10.54,
        "metrics": {
         "accuracy": 10.54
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
      "value": 65.974,
      "metrics": {
       "judge_score": 65.974,
       "first_turn_judge_score": 65.714,
       "second_turn_judge_score": 66.23400000000001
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
        "value": 73.0,
        "metrics": {
         "second_turn_judge_score": 73.0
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
        "value": 58.88899999999999,
        "metrics": {
         "second_turn_judge_score": 58.88899999999999
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 57.778,
        "metrics": {
         "second_turn_judge_score": 57.778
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
        "value": 70.0,
        "metrics": {
         "second_turn_judge_score": 70.0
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
      "value": 74.87,
      "metrics": {
       "prompt_level_strict": 70.24000000000001,
       "inst_level_strict": 79.5,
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
      "value": 52.49,
      "metrics": {
       "accuracy": 52.49
      },
      "children": [
       {
        "name": "AST_LIVE",
        "value": 49.519999999999996,
        "metrics": {
         "accuracy": 49.519999999999996
        },
        "children": [
         {
          "name": "live_simple",
          "value": 52.33,
          "metrics": {
           "accuracy": 52.33
          },
          "children": [],
          "desc": "BFCL live: single simple tool call."
         },
         {
          "name": "live_multiple",
          "value": 49.1,
          "metrics": {
           "accuracy": 49.1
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
        "value": 68.0,
        "metrics": {
         "accuracy": 68.0
        },
        "children": [
         {
          "name": "simple",
          "value": 82.5,
          "metrics": {
           "accuracy": 82.5
          },
          "children": [],
          "desc": "BFCL non-live: single simple call (Python)."
         },
         {
          "name": "multiple",
          "value": 78.0,
          "metrics": {
           "accuracy": 78.0
          },
          "children": [],
          "desc": "BFCL non-live: multiple calls."
         },
         {
          "name": "parallel",
          "value": 56.49999999999999,
          "metrics": {
           "accuracy": 56.49999999999999
          },
          "children": [],
          "desc": "BFCL non-live: parallel calls."
         },
         {
          "name": "parallel_multiple",
          "value": 51.5,
          "metrics": {
           "accuracy": 51.5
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
        "value": 1.0,
        "metrics": {
         "accuracy": 1.0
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
          "value": 0.0,
          "metrics": {
           "accuracy": 0.0
          },
          "children": [],
          "desc": "BFCL multi-turn: scenario with a missing function."
         },
         {
          "name": "multi_turn_miss_param",
          "value": 1.5,
          "metrics": {
           "accuracy": 1.5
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
        "value": 76.49000000000001,
        "metrics": {
         "accuracy": 76.49000000000001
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
          "value": 66.67,
          "metrics": {
           "accuracy": 66.67
          },
          "children": [],
          "desc": "BFCL: live relevance detection."
         },
         {
          "name": "live_irrelevance",
          "value": 78.57,
          "metrics": {
           "accuracy": 78.57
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
   "generated_at": "2026-12-14T18:17:22",
   "groups": {
    "general": 31.102737899138464,
    "chat": 42.722,
    "ifeval": 26.344999999999995,
    "tools": 28.54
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
      "name": "gsm8k",
      "value": 0.76,
      "metrics": {
       "accuracy": 0.76
      },
      "children": [
       {
        "name": "main",
        "value": 0.76,
        "metrics": {
         "accuracy": 0.76
        },
        "children": []
       }
      ],
      "desc": "GSM8K: grade-school math word problems, generated CoT answers scored by exact-match accuracy."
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
      "name": "mmlu_redux",
      "value": 22.645403377110696,
      "metrics": {
       "acc,none": 22.645403377110696
      },
      "children": [
       {
        "name": "mmlu_redux_stem",
        "value": 21.842250413678986,
        "metrics": {
         "acc,none": 21.842250413678986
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
          "value": 22.22222222222222,
          "metrics": {
           "acc,none": 22.22222222222222
          },
          "children": [],
          "desc": "MMLU Redux: human anatomy."
         },
         {
          "name": "mmlu_redux_astronomy",
          "value": 21.27659574468085,
          "metrics": {
           "acc,none": 21.27659574468085
          },
          "children": [],
          "desc": "MMLU Redux: astronomy."
         },
         {
          "name": "mmlu_redux_college_biology",
          "value": 19.387755102040817,
          "metrics": {
           "acc,none": 19.387755102040817
          },
          "children": [],
          "desc": "MMLU Redux: college-level biology."
         },
         {
          "name": "mmlu_redux_college_chemistry",
          "value": 18.666666666666668,
          "metrics": {
           "acc,none": 18.666666666666668
          },
          "children": [],
          "desc": "MMLU Redux: college-level chemistry."
         },
         {
          "name": "mmlu_redux_college_computer_science",
          "value": 25.773195876288657,
          "metrics": {
           "acc,none": 25.773195876288657
          },
          "children": [],
          "desc": "MMLU Redux: college-level computer science."
         },
         {
          "name": "mmlu_redux_college_mathematics",
          "value": 19.19191919191919,
          "metrics": {
           "acc,none": 19.19191919191919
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
          "value": 29.896907216494846,
          "metrics": {
           "acc,none": 29.896907216494846
          },
          "children": [],
          "desc": "MMLU Redux: computer security."
         },
         {
          "name": "mmlu_redux_conceptual_physics",
          "value": 28.26086956521739,
          "metrics": {
           "acc,none": 28.26086956521739
          },
          "children": [],
          "desc": "MMLU Redux: conceptual physics."
         },
         {
          "name": "mmlu_redux_electrical_engineering",
          "value": 22.448979591836736,
          "metrics": {
           "acc,none": 22.448979591836736
          },
          "children": [],
          "desc": "MMLU Redux: electrical engineering."
         },
         {
          "name": "mmlu_redux_elementary_mathematics",
          "value": 19.587628865979383,
          "metrics": {
           "acc,none": 19.587628865979383
          },
          "children": [],
          "desc": "MMLU Redux: elementary mathematics."
         },
         {
          "name": "mmlu_redux_high_school_biology",
          "value": 20.0,
          "metrics": {
           "acc,none": 20.0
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
          "value": 26.0,
          "metrics": {
           "acc,none": 26.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school computer science."
         },
         {
          "name": "mmlu_redux_high_school_mathematics",
          "value": 19.0,
          "metrics": {
           "acc,none": 19.0
          },
          "children": [],
          "desc": "MMLU Redux: high-school mathematics."
         },
         {
          "name": "mmlu_redux_high_school_physics",
          "value": 21.649484536082475,
          "metrics": {
           "acc,none": 21.649484536082475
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
        "value": 24.096385542168676,
        "metrics": {
         "acc,none": 24.096385542168676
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
          "value": 25.252525252525253,
          "metrics": {
           "acc,none": 25.252525252525253
          },
          "children": [],
          "desc": "MMLU Redux: clinical knowledge."
         },
         {
          "name": "mmlu_redux_college_medicine",
          "value": 18.39080459770115,
          "metrics": {
           "acc,none": 18.39080459770115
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
          "value": 27.586206896551722,
          "metrics": {
           "acc,none": 27.586206896551722
          },
          "children": [],
          "desc": "MMLU Redux: human aging."
         },
         {
          "name": "mmlu_redux_management",
          "value": 18.181818181818183,
          "metrics": {
           "acc,none": 18.181818181818183
          },
          "children": [],
          "desc": "MMLU Redux: management."
         },
         {
          "name": "mmlu_redux_marketing",
          "value": 33.33333333333333,
          "metrics": {
           "acc,none": 33.33333333333333
          },
          "children": [],
          "desc": "MMLU Redux: marketing."
         },
         {
          "name": "mmlu_redux_medical_genetics",
          "value": 31.0,
          "metrics": {
           "acc,none": 31.0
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
          "value": 21.649484536082475,
          "metrics": {
           "acc,none": 21.649484536082475
          },
          "children": [],
          "desc": "MMLU Redux: nutrition."
         },
         {
          "name": "mmlu_redux_professional_accounting",
          "value": 18.478260869565215,
          "metrics": {
           "acc,none": 18.478260869565215
          },
          "children": [],
          "desc": "MMLU Redux: professional accounting."
         },
         {
          "name": "mmlu_redux_professional_medicine",
          "value": 16.161616161616163,
          "metrics": {
           "acc,none": 16.161616161616163
          },
          "children": [],
          "desc": "MMLU Redux: professional medicine."
         },
         {
          "name": "mmlu_redux_virology",
          "value": 25.581395348837212,
          "metrics": {
           "acc,none": 25.581395348837212
          },
          "children": [],
          "desc": "MMLU Redux: virology."
         }
        ],
        "desc": "MMLU Redux 'other' category (business, health, miscellaneous)."
       },
       {
        "name": "mmlu_redux_social_sciences",
        "value": 22.319093286835223,
        "metrics": {
         "acc,none": 22.319093286835223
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
          "value": 20.833333333333336,
          "metrics": {
           "acc,none": 20.833333333333336
          },
          "children": [],
          "desc": "MMLU Redux: high-school psychology."
         },
         {
          "name": "mmlu_redux_human_sexuality",
          "value": 22.22222222222222,
          "metrics": {
           "acc,none": 22.22222222222222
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
          "value": 23.404255319148938,
          "metrics": {
           "acc,none": 23.404255319148938
          },
          "children": [],
          "desc": "MMLU Redux: security studies."
         },
         {
          "name": "mmlu_redux_sociology",
          "value": 29.591836734693878,
          "metrics": {
           "acc,none": 29.591836734693878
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
        "value": 22.764900662251655,
        "metrics": {
         "acc,none": 22.764900662251655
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
          "value": 16.483516483516482,
          "metrics": {
           "acc,none": 16.483516483516482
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
          "value": 22.22222222222222,
          "metrics": {
           "acc,none": 22.22222222222222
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
          "value": 27.27272727272727,
          "metrics": {
           "acc,none": 27.27272727272727
          },
          "children": [],
          "desc": "MMLU Redux: jurisprudence."
         },
         {
          "name": "mmlu_redux_logical_fallacies",
          "value": 16.216216216216218,
          "metrics": {
           "acc,none": 16.216216216216218
          },
          "children": [],
          "desc": "MMLU Redux: logical fallacies."
         },
         {
          "name": "mmlu_redux_moral_disputes",
          "value": 18.75,
          "metrics": {
           "acc,none": 18.75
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
          "value": 15.730337078651685,
          "metrics": {
           "acc,none": 15.730337078651685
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
          "value": 30.303030303030305,
          "metrics": {
           "acc,none": 30.303030303030305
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
    "chat": [
     {
      "name": "mt_bench",
      "value": 42.722,
      "metrics": {
       "judge_score": 42.722,
       "first_turn_judge_score": 42.657999999999994,
       "second_turn_judge_score": 42.785000000000004
      },
      "children": [
       {
        "name": "writing",
        "value": 51.0,
        "metrics": {
         "second_turn_judge_score": 51.0
        },
        "children": [],
        "desc": "MT-Bench: writing category."
       },
       {
        "name": "roleplay",
        "value": 53.0,
        "metrics": {
         "second_turn_judge_score": 53.0
        },
        "children": [],
        "desc": "MT-Bench: roleplay category."
       },
       {
        "name": "reasoning",
        "value": 43.0,
        "metrics": {
         "second_turn_judge_score": 43.0
        },
        "children": [],
        "desc": "MT-Bench: reasoning category."
       },
       {
        "name": "math",
        "value": 32.99999999999999,
        "metrics": {
         "second_turn_judge_score": 32.99999999999999
        },
        "children": [],
        "desc": "MT-Bench: math category."
       },
       {
        "name": "coding",
        "value": 38.889,
        "metrics": {
         "second_turn_judge_score": 38.889
        },
        "children": [],
        "desc": "MT-Bench: coding category."
       },
       {
        "name": "extraction",
        "value": 32.99999999999999,
        "metrics": {
         "second_turn_judge_score": 32.99999999999999
        },
        "children": [],
        "desc": "MT-Bench: extraction category."
       },
       {
        "name": "stem",
        "value": 45.0,
        "metrics": {
         "second_turn_judge_score": 45.0
        },
        "children": [],
        "desc": "MT-Bench: STEM category."
       },
       {
        "name": "humanities",
        "value": 45.0,
        "metrics": {
         "second_turn_judge_score": 45.0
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
      "value": 26.344999999999995,
      "metrics": {
       "prompt_level_strict": 19.96,
       "inst_level_strict": 32.73,
       "prompt_level_loose": 22.0,
       "inst_level_loose": 35.13
      },
      "children": [
       {
        "name": "prompt_level_strict",
        "label": "Prompt-level strict",
        "value": 19.96,
        "metrics": {
         "Prompt-level strict": 19.96
        },
        "children": [],
        "desc": "IFEval: prompt-level strict accuracy."
       },
       {
        "name": "inst_level_strict",
        "label": "Instruction-level strict",
        "value": 32.73,
        "metrics": {
         "Instruction-level strict": 32.73
        },
        "children": [],
        "desc": "IFEval: instruction-level strict accuracy."
       },
       {
        "name": "prompt_level_loose",
        "label": "Prompt-level loose",
        "value": 22.0,
        "metrics": {
         "Prompt-level loose": 22.0
        },
        "children": [],
        "desc": "IFEval: prompt-level loose accuracy."
       },
       {
        "name": "inst_level_loose",
        "label": "Instruction-level loose",
        "value": 35.13,
        "metrics": {
         "Instruction-level loose": 35.13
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
      "value": 28.54,
      "metrics": {
       "accuracy": 28.54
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
