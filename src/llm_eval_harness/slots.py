"""Find the maximum number of parallel slots a model can be served with
without going OOM.

Two layers:

1. Analytic estimate (cheap): read the GGUF metadata, compute the KV-cache
   footprint per slot, and divide the free VRAM by it. Used as the starting
   upper bound for the search. Assumes an f16 KV cache (the harness preset
   does not set -ctk/-ctv, so llama.cpp defaults to f16).

2. Empirical binary search (ground truth): restart the llama server with a
   candidate slot count, fire one max-length prompt per slot concurrently
   (worst case: every slot's KV cache fully allocated at once), and check
   that all requests succeed and the server stays healthy. OOM can surface
   either at model/KV load (server never becomes ready) or mid-request, so
   both are treated as failure.
"""

from __future__ import annotations

import dataclasses
import json
import struct
import subprocess
import time
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from .config import HarnessConfig, ModelSpec

# Fixed VRAM overheads not attributable to weights or KV: CUDA context,
# allocator fragmentation, activations. Conservative.
VRAM_OVERHEAD_BYTES = int(1.5 * 1024**3)


# ---------------------------------------------------------------------------
# GGUF metadata (minimal parser — no external dependency)
# ---------------------------------------------------------------------------

_GGUF_MAGIC = b"GGUF"
# value type id -> struct format (None = handled specially)
_GGUF_SCALARS = {
    0: ("<B", 1),   # uint8
    1: ("<b", 1),   # int8
    2: ("<H", 2),   # uint16
    3: ("<h", 2),   # int16
    4: ("<I", 4),   # uint32
    5: ("<i", 4),   # int32
    6: ("<f", 4),   # float32
    7: ("<?", 1),   # bool
    10: ("<Q", 8),  # uint64
    11: ("<q", 8),  # int64
    12: ("<d", 8),  # float64
}


def read_gguf_metadata(path: Path, max_keys: int = 100000) -> dict:
    """Parse the metadata key-value section of a GGUF file.

    Only reads the header (magic, counts, metadata); tensor data is skipped.
    """
    with open(path, "rb") as f:
        magic = f.read(4)
        if magic != _GGUF_MAGIC:
            raise ValueError(f"{path}: not a GGUF file (bad magic {magic!r})")
        version, = struct.unpack("<I", f.read(4))
        if version not in (2, 3):
            raise ValueError(f"{path}: unsupported GGUF version {version}")
        _tensor_count, = struct.unpack("<Q", f.read(8))
        kv_count, = struct.unpack("<Q", f.read(8))
        if kv_count > max_keys:
            raise ValueError(f"{path}: implausible metadata count {kv_count}")

        def read_string() -> str:
            n, = struct.unpack("<Q", f.read(8))
            return f.read(n).decode("utf-8", errors="replace")

        def read_value(vtype: int):
            if vtype == 8:  # string
                return read_string()
            if vtype == 9:  # array
                elem_type, = struct.unpack("<I", f.read(4))
                n, = struct.unpack("<Q", f.read(8))
                return [read_value(elem_type) for _ in range(n)]
            fmt, _size = _GGUF_SCALARS[vtype]
            raw = f.read(struct.calcsize(fmt))
            return struct.unpack(fmt, raw)[0]

        meta: dict = {}
        for _ in range(kv_count):
            key = read_string()
            vtype, = struct.unpack("<I", f.read(4))
            meta[key] = read_value(vtype)
        return meta


def gguf_supported_context(path: Path) -> int | None:
    """The model's supported (training) context length from GGUF metadata
    (the `<arch>.context_length` key), or None if absent."""
    meta = read_gguf_metadata(path)
    arch = meta.get("general.architecture", "")
    if arch:
        value = meta.get(f"{arch}.context_length")
        if isinstance(value, int):
            return value
    # Fallback: any key ending in .context_length
    for k, v in meta.items():
        if k.endswith(".context_length") and isinstance(v, int):
            return v
    return None


def clamp_spec_ctx_per_slot(spec: ModelSpec, local: Path, label: str) -> ModelSpec:
    """Clamp one ModelSpec's ctx_per_slot to min(supported, configured).

    llama.cpp silently reduces a per-slot ctx-size that exceeds the model's
    supported context, but the combined ctx-size (slots x ctx-per-slot) sent
    in the router preset stays too large. Clamping up front, before the
    server or any probe is started, keeps total_ctx at what the model
    supports.
    """
    try:
        supported = gguf_supported_context(local)
    except (OSError, ValueError, KeyError) as e:
        print(f"[{label}] WARNING: could not read supported context size "
              f"from {local} ({e}); keeping configured ctx/slot "
              f"{spec.ctx_per_slot}")
        return spec
    if supported is not None and spec.ctx_per_slot > supported:
        print(f"[{label}] ctx/slot {spec.ctx_per_slot} exceeds the model's "
              f"supported context {supported}; clamping to {supported} "
              f"(total ctx {spec.slots * spec.ctx_per_slot} -> "
              f"{spec.slots * supported})")
        return dataclasses.replace(spec, ctx_per_slot=supported)
    return spec


def clamp_ctx_per_slot(
    cfg: HarnessConfig,
    target_local: Path,
    judge_local: Path,
) -> None:
    """Clamp the config's target and judge ctx_per_slot to
    min(supported, configured) (see clamp_spec_ctx_per_slot)."""
    cfg.target = clamp_spec_ctx_per_slot(cfg.target, target_local, "target")
    cfg.judge = clamp_spec_ctx_per_slot(cfg.judge, judge_local, "judge")


def kv_bytes_per_token(meta: dict) -> int:
    """Bytes of KV cache per token for the whole model (f16 K and V).

    Per layer per token: K = head_count_kv * head_dim, V = same, each f16.
    """
    arch = meta.get("general.architecture", "")

    def arch_key(name: str, default=None):
        if arch and f"{arch}.{name}" in meta:
            return meta[f"{arch}.{name}"]
        # Fallback: any key ending in .<name>
        suffix = f".{name}"
        for k, v in meta.items():
            if k.endswith(suffix) and isinstance(v, int):
                return v
        return default

    def as_int(name, default=None):
        v = arch_key(name, default)
        if isinstance(v, list):  # per-layer array (e.g. SWA models): worst case
            v = max((x for x in v if isinstance(x, int)), default=None)
        return v

    block_count = as_int("block_count")
    embd = as_int("embedding_length")
    heads = as_int("attention.head_count")
    kv_heads = as_int("attention.head_count_kv") or heads
    if not all(isinstance(x, int) for x in (block_count, embd, heads, kv_heads)):
        raise ValueError(f"GGUF metadata lacks architecture dims: "
                         f"block_count={block_count} embd={embd} "
                         f"heads={heads} kv_heads={kv_heads}")
    head_dim = embd // heads
    return block_count * 2 * kv_heads * head_dim * 2  # f16 = 2 bytes


# ---------------------------------------------------------------------------
# VRAM
# ---------------------------------------------------------------------------

def get_vram_bytes() -> tuple[int, int] | None:
    """(total, free) VRAM in bytes, via nvidia-smi then torch.cuda.

    Returns None when no NVIDIA GPU / tooling is available.
    """
    try:
        out = subprocess.run(
            ["nvidia-smi", "--query-gpu=memory.total,memory.free",
             "--format=csv,nounits,noheader"],
            capture_output=True, text=True, timeout=15, check=True,
        ).stdout.strip()
        total_mib, free_mib = (int(x) for x in out.splitlines()[0].split(","))
        return total_mib * 1024**2, free_mib * 1024**2
    except Exception:  # noqa: BLE001
        pass
    try:
        import torch
        if torch.cuda.is_available():
            total = torch.cuda.get_device_properties(0).total_memory
            free, _ = torch.cuda.mem_get_info(0)
            return total, free
    except Exception:  # noqa: BLE001
        pass
    return None


# ---------------------------------------------------------------------------
# Analytic estimate
# ---------------------------------------------------------------------------

def estimate_max_slots(
    gguf_path: Path,
    ctx_per_slot: int,
    vram: tuple[int, int] | None,
    margin_bytes: int = 512 * 1024**2,
) -> int | None:
    """Estimated max slots from free VRAM, or None if VRAM is unknown."""
    if vram is None:
        return None
    _total, free = vram
    meta = read_gguf_metadata(gguf_path)
    per_slot = kv_bytes_per_token(meta) * ctx_per_slot
    weights = gguf_path.stat().st_size  # ngl=999: whole file lands in VRAM
    available = free - weights - margin_bytes - VRAM_OVERHEAD_BYTES
    return max(0, available // per_slot)


# ---------------------------------------------------------------------------
# Empirical probe
# ---------------------------------------------------------------------------

_PROMPT_WORD = "lorem"


def _build_probe_prompt(tokens: int, gguf_path: Path | None = None) -> str:
    """A long prompt of roughly `tokens` tokens.

    Token counts per repeated word vary by tokenizer (~2 for SmolLM2's), so
    when the GGUF is known the per-repetition cost is measured with its own
    tokenizer. The 10% headroom keeps the chat template + completion tokens
    inside the slot's context window.

    The tokenizer is llama.cpp's own GGUF vocabulary (vocab_only load,
    weights never read), not transformers' GGUF integration: the latter
    only supports a fixed list of ``general.architecture`` values and
    rejects newer ones (lfm2moe, lfm3, ...) that the server loads fine.
    """
    target = max(1, int(tokens * 0.9))
    if gguf_path is None:
        return f"{_PROMPT_WORD} " * target
    from .llama_cpp_lm import LlamaCppTokenizer

    tok = LlamaCppTokenizer(gguf_path)
    try:
        sample = tok.encode(f"{_PROMPT_WORD} " * 1000, add_special_tokens=False)
    finally:
        tok.close()
    per_rep = max(1e-6, len(sample) / 1000)
    return f"{_PROMPT_WORD} " * max(1, int(target / per_rep))


def _one_probe_request(cfg: HarnessConfig, model_id: str, prompt: str,
                       timeout: float) -> bool:
    url = f"{cfg.base_url}/chat/completions"
    body = json.dumps({
        "model": model_id,
        "messages": [{"role": "user", "content": prompt}],
        "max_tokens": 8,
        "temperature": 0.0,
    }).encode()
    headers = {"Content-Type": "application/json"}
    if cfg.api_key:
        headers["Authorization"] = f"Bearer {cfg.api_key}"
    try:
        req = urllib.request.Request(url, data=body, headers=headers)
        with urllib.request.urlopen(req, timeout=timeout) as r:
            resp = json.load(r)
        return bool(resp.get("choices"))
    except Exception:  # noqa: BLE001  (any HTTP/timeout error = OOM/failure)
        return False


def _server_healthy(cfg: HarnessConfig, proc: subprocess.Popen) -> bool:
    if proc.poll() is not None:
        return False
    try:
        req = urllib.request.Request(f"{cfg.root_url}/v1/models")
        if cfg.api_key:
            req.add_header("Authorization", f"Bearer {cfg.api_key}")
        with urllib.request.urlopen(req, timeout=10) as r:
            json.load(r)
        return True
    except Exception:  # noqa: BLE001
        return False


# Log lines that mean the probed slot count OOMed (typically the child
# instance fails at KV/compute-buffer allocation and exits; the router stays
# up and queues requests, so without this the probe would hang until the
# request timeout).
_FATAL_LOG_PATTERNS = (
    "out of memory",
    "cudaMalloc failed",
    "failed to initialize the context",
    "failed to create_context",
    "exiting due to model loading error",
)


def _log_has_fatal(log_path: Path, offset: int) -> bool:
    """Scan the part of the server log appended after `offset` for fatal
    OOM/load errors."""
    try:
        with open(log_path, "rb") as f:
            f.seek(offset)
            chunk = f.read().decode("utf-8", errors="replace").lower()
    except OSError:
        return False
    return any(p in chunk for p in _FATAL_LOG_PATTERNS)


def _free_vram_headroom_ok(cfg: HarnessConfig) -> bool:
    """True if free VRAM still covers the configured memory margin while the
    probed model is fully loaded — i.e. the slot count is not razor-thin.
    Unknown VRAM (no nvidia-smi/torch) is treated as OK."""
    vram = get_vram_bytes()
    if vram is None:
        return True
    return vram[1] >= cfg.memory_margin * 1024**2


def probe_slots(
    cfg: HarnessConfig,
    role: str,
    target_local: Path,
    judge_local: Path,
    target_id: str,
    judge_id: str,
    slots: int,
    probe_tokens: int,
    ready_timeout: float = 300.0,
    request_timeout: float = 600.0,
) -> bool:
    """Start the server with `slots` slots for the `role` model ("target" or
    "judge") and stress all of them at once with max-length prompts.
    Returns True iff everything succeeded."""
    from .server import start_server, stop_server

    spec = dataclasses.replace(getattr(cfg, role), slots=slots)
    probe_cfg = dataclasses.replace(cfg, **{role: spec})
    model_local = target_local if role == "target" else judge_local
    model_id = target_id if role == "target" else judge_id
    log_path = probe_cfg.server_log_path
    log_offset = log_path.stat().st_size if log_path.exists() else 0
    try:
        proc = start_server(
            probe_cfg, [(target_id, target_local, probe_cfg.target)],
            judge_local, judge_id, wait=True, ready_timeout=ready_timeout,
        )
    except SystemExit:
        # Server died or never became ready — typically OOM at load time.
        return False
    try:
        prompt = _build_probe_prompt(probe_tokens, model_local)
        pool = ThreadPoolExecutor(max_workers=slots)
        futures = [
            pool.submit(_one_probe_request, probe_cfg, model_id, prompt,
                        request_timeout)
            for _ in range(slots)
        ]
        deadline = time.time() + request_timeout
        while time.time() < deadline:
            # A child instance that OOMed at load leaves fatal lines in the
            # log while the router keeps queueing requests — abort early.
            if _log_has_fatal(log_path, log_offset):
                pool.shutdown(wait=False)
                return False
            if all(f.done() for f in futures):
                ok = all(f.result() for f in futures)
                pool.shutdown(wait=False)
                # Requests can pass at a slot count whose KV cache leaves
                # almost no headroom; at run time the router's own
                # measurement/swap activity then OOMs the load. Require the
                # memory margin to still be free with the model loaded.
                return (ok and _server_healthy(probe_cfg, proc)
                        and _free_vram_headroom_ok(probe_cfg))
            time.sleep(2)
        pool.shutdown(wait=False)
        return False
    finally:
        stop_server(proc)


def find_max_slots(
    cfg: HarnessConfig,
    role: str,
    target_local: Path,
    judge_local: Path,
    target_id: str,
    judge_id: str,
    max_cap: int = 8,
    probe_tokens: int | None = None,
    probe=probe_slots,
) -> int:
    """Binary-search the largest slot count for `role` ("target" or "judge")
    that serves without OOM.

    `probe` is injectable for testing. Returns the max working slots
    (0 if even 1 slot fails).
    """
    model_local = target_local if role == "target" else judge_local
    ctx_per_slot = getattr(cfg, role).ctx_per_slot
    tokens = probe_tokens or ctx_per_slot
    vram = get_vram_bytes()
    guess = estimate_max_slots(model_local, ctx_per_slot, vram,
                               margin_bytes=cfg.memory_margin * 1024**2)
    if guess is not None:
        print(f"[{role}] Analytic estimate: ~{guess} slots "
              f"(free VRAM {(vram[1] / 1024**3):.1f} GiB, ctx/slot "
              f"{ctx_per_slot}); probing empirically up to cap {max_cap}")
    else:
        print(f"[{role}] VRAM unknown; probing empirically up to "
              f"cap {max_cap}")

    def works(n: int) -> bool:
        return probe(cfg, role, target_local, judge_local, target_id,
                     judge_id, n, tokens)

    if not works(1):
        return 0
    # Seed the search with the analytic estimate when it is sane: if it
    # holds, the answer is in [guess, cap]; otherwise in [1, guess-1].
    lo, hi = 1, max_cap
    if guess is not None and 1 < guess < max_cap:
        print(f"[{role}] Probing {guess} slots (analytic estimate) ...",
              flush=True)
        if works(guess):
            lo = guess
        else:
            hi = guess - 1
    while lo < hi:
        mid = (lo + hi + 1) // 2
        print(f"[{role}] Probing {mid} slots ...", flush=True)
        if works(mid):
            lo = mid
        else:
            hi = mid - 1
    return lo
