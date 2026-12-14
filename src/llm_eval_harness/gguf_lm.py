#!/usr/bin/env python
"""gguf_lm.py: run lm-eval-harness loglikelihood tasks locally on a GGUF file
through lm-eval's HFLM (transformers GGUF support).

This is the optional legacy path, selected with ``--lm-backend hflm``: the
target GGUF is loaded directly as a transformers ``PreTrainedModel`` and
handed to lm-eval's HFLM. The default path scores the GGUF with llama.cpp
directly instead (see llama_cpp_lm.py).

HFLM scores whole requests in batched forward passes on the GPU, with
``batch_size="auto"`` probing the largest batch that fits in VRAM.

The model is loaded once for all requested tasks and then unloaded again:
every reference (HFLM wrapper, model, tokenizer) is dropped, the cyclic GC
is run, and the CUDA cache is emptied, so the VRAM is free for the llama.cpp
server that serves the remaining (generation) tasks afterwards.

Typical flow inside ``llm-eval-harness run``:
    1. download missing GGUFs
    2. run_lm_eval_tasks_gguf(...)   <- this module, model loaded + unloaded
    3. start the llama server (`llama serve`)
    4. run the EvalScope generation tasks against the server
"""

from __future__ import annotations

import gc
import json
import logging
import time
from pathlib import Path

from .run_evals import lm_eval_scores, lm_eval_task_manager

logger = logging.getLogger("llm_eval_harness.gguf_lm")


def load_gguf_hflm(gguf_path, device: str | None = None,
                   batch_size: str = "auto", max_batch_size: int = 64):
    """Load a GGUF file as a transformers model wrapped in lm-eval's HFLM.

    Returns (lm, model, tokenizer). ``lm`` is an ``HFLM`` with
    ``batch_size="auto"`` (accelerate probes the largest batch size that fits
    in VRAM); it can be passed straight to ``evaluator.simple_evaluate`` as
    ``model=lm``.
    """
    import torch
    from transformers import AutoModelForCausalLM, AutoTokenizer

    from lm_eval.models.huggingface import HFLM

    gguf_path = str(Path(gguf_path).resolve())
    if not Path(gguf_path).is_file():
        raise FileNotFoundError(f"GGUF file not found: {gguf_path}")
    if device is None:
        device = "cuda" if torch.cuda.is_available() else "cpu"

    # Pin the load dtype: without it, from_pretrained defaults to float32 and
    # the GGUF fallback path (no `kernels` package installed) dequantizes the
    # whole model to fp32 — ~16 GiB of weights for a 4B model, which OOMs a
    # 16 GB card. bf16 halves that to ~8 GiB.
    load_dtype = torch.bfloat16 if "cuda" in str(device) else torch.get_default_dtype()

    logger.info("Loading GGUF as transformers model: %s (device=%s, dtype=%s)",
                gguf_path, device, load_dtype)
    # A bare .gguf path is not a valid HF repo, so pass it via gguf_file.
    tokenizer = AutoTokenizer.from_pretrained(".", gguf_file=gguf_path)
    model = AutoModelForCausalLM.from_pretrained(
        ".", gguf_file=gguf_path, device_map=device, dtype=load_dtype,
    )
    lm = HFLM(
        pretrained=model,
        tokenizer=tokenizer,
        batch_size=batch_size,
        max_batch_size=max_batch_size,
    )
    return lm, model, tokenizer


def release_vram() -> float:
    """Run the cyclic GC and empty the CUDA cache; returns allocated GiB.

    Callers must drop their own references to the model / HFLM wrapper first
    (the wrapper holds both model and tokenizer) — see the ``finally`` block
    in run_lm_eval_tasks_gguf.
    """
    import torch

    gc.collect()
    if torch.cuda.is_available():
        torch.cuda.empty_cache()
        gc.collect()
        return torch.cuda.memory_allocated() / 2**30
    return 0.0


def run_lm_eval_tasks_gguf(
    *,
    tasks: list[str],
    gguf_path: str | Path,
    fewshot_map: dict,
    limit: int | None = None,
    output_dir: str | Path,
    device: str | None = None,
    batch_size: str | int = "auto",
) -> dict:
    """Run lm-eval loglikelihood tasks locally on a GGUF file.

    Loads the GGUF once as a transformers PreTrainedModel, runs every task
    through lm-eval's HFLM (``batch_size="auto"``), writes one results JSON
    per task under ``<output_dir>/lm-eval/``,
    then unloads the model and frees the VRAM.

    Returns a plain-data summary dict (no references to the model):
    ``{"results": {task: status}, "scores": {task: [(metric, score)]},
    "json_paths": {task: path}}``.
    """
    import torch
    from lm_eval import evaluator

    output_dir = Path(output_dir)
    out_dir = output_dir / "lm-eval"
    out_dir.mkdir(parents=True, exist_ok=True)

    lm = model = tokenizer = None
    summary = {"results": {}, "scores": {}, "json_paths": {}}
    try:
        lm, model, tokenizer = load_gguf_hflm(gguf_path, device=device,
                                             batch_size=batch_size)
        if torch.cuda.is_available():
            logger.info("VRAM allocated after model load: %.2f GiB",
                        torch.cuda.memory_allocated() / 2**30)
        for task in tasks:
            print(f"=== {task} (local GGUF) ===")
            t0 = time.time()
            try:
                results = evaluator.simple_evaluate(
                    model=lm,
                    tasks=[task],
                    num_fewshot=fewshot_map.get(task, 0),
                    limit=limit,
                    log_samples=False,
                    task_manager=lm_eval_task_manager(),
                )
                if results is None:
                    raise RuntimeError("simple_evaluate returned no results")
                stamp = time.strftime("%Y%m%d_%H%M%S")
                json_path = out_dir / f"{task}_{stamp}.json"
                with open(json_path, "w", encoding="utf-8") as f:
                    json.dump(results, f, indent=2, default=str)
                summary["results"][task] = f"ok ({time.time() - t0:.0f}s)"
                summary["scores"][task] = lm_eval_scores(results, task)
                summary["json_paths"][task] = str(json_path)
                print(f"  results JSON: {json_path}")
            except Exception as e:  # noqa: BLE001
                summary["results"][task] = f"FAILED ({time.time() - t0:.0f}s): {e}"
                print(f"[!] {task} failed: {e}")
    finally:
        # Unload: drop ALL references to the model (the HFLM wrapper holds
        # both model and tokenizer), then GC + empty the CUDA cache so the
        # VRAM is free for the llama.cpp server that runs afterwards.
        lm = None
        model = None
        tokenizer = None
        allocated = release_vram()
        logger.info("VRAM allocated after unload: %.2f GiB", allocated)
        if torch.cuda.is_available():
            print(f"  model unloaded; VRAM in use: {allocated:.2f} GiB")

    print("\n================ lm-eval scores (local GGUF backend) ================")
    print(f"  {'task':<18} {'metric':<28} score")
    for task in tasks:
        for name, score in summary["scores"].get(task, []):
            print(f"  {task:<18} {name:<28} {score:.4f}")
    return summary
