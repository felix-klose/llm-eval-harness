"""Consolidated configuration for the llm-eval-harness.

Everything that used to be scattered across start-server.sh env vars and
run_evals.py CLI flags lives here in one place: server address, per-model
serving parameters, and filesystem paths. Both the server lifecycle
(server.py) and the eval runner (run_evals.py) read from a single
HarnessConfig instance.
"""

from __future__ import annotations

import dataclasses
import os
from dataclasses import dataclass, field
from pathlib import Path

# Project root (this file lives in <root>/src/llm_eval_harness/).
PROJECT_ROOT = Path(__file__).resolve().parents[2]

# Default judge model (MT-Bench judge): Atla Selene 1 Mini 8B, Q4_K_M.
DEFAULT_JUDGE_SPEC = "AtlaAI/Selene-1-Mini-Llama-3.1-8B-Q4_K_M-GGUF:selene-1-mini-llama-3.1-8b-q4_k_m.gguf"

# Environment variables that override the llama binary lookup.
# LLAMA_BIN points at the unified `llama` executable (run as `llama serve`);
# LLAMA_SERVER_BIN is the legacy alias, kept for backward compatibility.
# When set, they win over the auto-detected binary (~/.llama-app/llama,
# then `llama` / `llama-server` on PATH).
LLAMA_BIN_ENV = "LLAMA_BIN"
LLAMA_SERVER_BIN_ENV = "LLAMA_SERVER_BIN"


@dataclass
class ModelSpec:
    """Serving parameters for one model behind the router.

    `spec` is an HF reference (`org/repo[:QUANT_OR_FILE.gguf]`) or a local
    `.gguf` path. The router model id is derived from it by models.py.
    """

    spec: str
    slots: int = 4
    ctx_per_slot: int = 32768
    reasoning: str = "off"
    temp: float | None = None  # None = server default (only judge sets 0.0)
    # Prompt-processing batch size (llama.cpp `batch-size`). None = auto:
    # the key is omitted from the router preset and the server default
    # applies.
    batch_size: int | None = None

    @property
    def total_ctx(self) -> int:
        return self.slots * self.ctx_per_slot


@dataclass
class HarnessConfig:
    """All harness parameters in one place."""

    # --- server -----------------------------------------------------------
    host: str = "127.0.0.1"
    port: int = 8080
    api_key: str = ""
    llama_server_bin: str | None = None  # None → auto-detect (env var, pre-built, PATH)
    models_max: int = 1
    # MiB kept free per device. 512 (not 1024): with a tight margin the
    # slot probe accepts more slots (e.g. 2 judge slots need 6750 MiB on a
    # 7444 MiB-free GPU), but at router startup the memory-measurement
    # child processes and model swaps transiently consume VRAM — with a
    # too-tight margin the actual model load can OOM (CUDA error, then
    # retry) instead of being refused up front. Raise via --memory-margin
    # if you see that.
    memory_margin: int = 512
    ngl: int = 999

    # --- models -----------------------------------------------------------
    target: ModelSpec = field(default_factory=lambda: ModelSpec(spec=""))
    judge: ModelSpec = field(
        default_factory=lambda: ModelSpec(
            spec=DEFAULT_JUDGE_SPEC, slots=2, ctx_per_slot=8192, temp=0.0,
        )
    )

    # --- paths (all inside the project directory) -------------------------
    models_dir: Path = field(default_factory=lambda: PROJECT_ROOT / "models")
    results_dir: Path = field(default_factory=lambda: PROJECT_ROOT / "results")
    preset_path: Path = field(
        default_factory=lambda: PROJECT_ROOT / "router-preset.ini"
    )
    server_log_path: Path = field(
        default_factory=lambda: PROJECT_ROOT / "logs" / "llama-server.log"
    )

    # --- derived --------------------------------------------------------
    @property
    def base_url(self) -> str:
        return f"http://{self.host}:{self.port}/v1"

    @property
    def root_url(self) -> str:
        return f"http://{self.host}:{self.port}"

    def results_dir_for(self, alias: str) -> Path:
        """Per-model results directory: ./results/<alias>/."""
        return self.results_dir / alias

    @classmethod
    def from_env(cls, **overrides) -> "HarnessConfig":
        """Build a config, letting environment variables fill in defaults.

        Recognised env vars (all optional):
            PORT, HOST, API_KEY, LLAMA_BIN (alias: LLAMA_SERVER_BIN),
            MODELS_MAX, MEMORY_MARGIN, NGL, TARGET_MODEL, JUDGE_MODEL,
            TARGET_SLOTS, JUDGE_SLOTS, TARGET_CTX_PER_SLOT,
            JUDGE_CTX_PER_SLOT, TARGET_BATCH_SIZE, JUDGE_BATCH_SIZE
        Explicit keyword arguments win over env vars.
        """
        def env(name: str, default):
            return os.environ.get(name, default)

        def env_int(name: str, default: int) -> int:
            try:
                return int(os.environ.get(name, default))
            except (TypeError, ValueError):
                return default

        def env_int_or_none(name: str) -> int | None:
            raw = os.environ.get(name)
            if raw is None or raw == "":
                return None
            try:
                return int(raw)
            except ValueError:
                return None

        target_spec = overrides.pop("target_spec", None) or env("TARGET_MODEL", "")
        judge_spec = overrides.pop("judge_spec", None) or env(
            "JUDGE_MODEL", DEFAULT_JUDGE_SPEC
        )

        target = ModelSpec(
            spec=target_spec,
            slots=overrides.pop("target_slots", env_int("TARGET_SLOTS", 4)),
            ctx_per_slot=overrides.pop(
                "target_ctx_per_slot", env_int("TARGET_CTX_PER_SLOT", 32768)
            ),
            reasoning=overrides.pop("target_reasoning", env("TARGET_REASONING", "off")),
            batch_size=overrides.pop(
                "target_batch_size", env_int_or_none("TARGET_BATCH_SIZE")
            ),
        )
        judge = ModelSpec(
            spec=judge_spec,
            slots=overrides.pop("judge_slots", env_int("JUDGE_SLOTS", 2)),
            ctx_per_slot=overrides.pop(
                "judge_ctx_per_slot", env_int("JUDGE_CTX_PER_SLOT", 8192)
            ),
            reasoning=overrides.pop("judge_reasoning", env("JUDGE_REASONING", "off")),
            temp=0.0,
            batch_size=overrides.pop(
                "judge_batch_size", env_int_or_none("JUDGE_BATCH_SIZE")
            ),
        )

        cfg = cls(
            host=overrides.pop("host", env("HOST", "127.0.0.1")),
            port=overrides.pop("port", env_int("PORT", 8080)),
            api_key=overrides.pop("api_key", env("API_KEY", "")),
            llama_server_bin=overrides.pop(
                "llama_server_bin",
                env(LLAMA_BIN_ENV, None) or env(LLAMA_SERVER_BIN_ENV, None),
            ),
            models_max=overrides.pop("models_max", env_int("MODELS_MAX", 1)),
            memory_margin=overrides.pop(
                "memory_margin", env_int("MEMORY_MARGIN", 512)
            ),
            ngl=overrides.pop("ngl", env_int("NGL", 999)),
            target=target,
            judge=judge,
        )
        # Any remaining overrides are applied as attribute sets.
        for key, value in overrides.items():
            if dataclasses.is_dataclass(cfg) and hasattr(cfg, key):
                setattr(cfg, key, value)
        return cfg
