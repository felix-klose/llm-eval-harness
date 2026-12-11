"""Model resolution and download.

Ported from the old start-server.sh: HF references are resolved to a local
GGUF file and downloaded once into the project's ``./models`` directory.
Each model gets a filesystem-safe *router model id* derived from its spec —
this id is used as the preset section name (what clients pass as
``model=``). A shorter, human-readable *alias* (alias_from_spec) is used
for display (reports, result browser) and as the results subdirectory
(``./results/<alias>/``).
"""

from __future__ import annotations

import json
import re
import shutil
import sys
import urllib.request
from pathlib import Path


def model_id_from_spec(spec: str) -> str:
    """Derive a filesystem-safe router model id from a model spec.

    Examples:
        unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M
            -> unsloth__Qwen3-4B-Instruct-2507-GGUF__Q4_K_M
        AtlaAI/Selene-...-GGUF:selene-...gguf
            -> AtlaAI__Selene-...-GGUF__selene-...gguf
        /path/to/my-model.gguf  -> my-model
    """
    spec = spec.strip()
    # A local path starts with / or a drive letter (e.g. C:\); an HF
    # reference with an explicit file looks like org/repo:file.gguf.
    is_local = spec.endswith(".gguf") and (
        spec.startswith("/") or spec.startswith("\\")
        or re.match(r"^[A-Za-z]:[/\\]", spec) is not None
    )
    if is_local:
        return Path(spec).stem
    # HF reference: replace separators with a double underscore.
    safe = spec.replace("/", "__").replace(":", "__")
    # Collapse any remaining characters that are awkward in paths / INI keys.
    safe = re.sub(r"[^A-Za-z0-9._\-]+", "_", safe)
    return safe


def alias_from_spec(spec: str) -> str:
    """Derive the human-readable model alias from a model spec.

    The alias is only the model part of the reference — the repo name
    without the org and without the quant/file tag:

        unsloth/SmolLM2-135M-Instruct-GGUF:Q4_K_M
            -> SmolLM2-135M-Instruct-GGUF
        org/repo:file.gguf -> repo
        org/repo          -> repo
        /path/to/my-model.gguf -> my-model

    The alias is used for display (reports, result browser) and as the
    results subdirectory name; the router model id (model_id_from_spec)
    stays unchanged for serving.
    """
    spec = spec.strip()
    is_local = spec.endswith(".gguf") and (
        spec.startswith("/") or spec.startswith("\\")
        or re.match(r"^[A-Za-z]:[/\\]", spec) is not None
    )
    if is_local:
        return Path(spec).stem
    # HF reference: drop the quant/file tag, then take the part after
    # the org ("repo" of "org/repo").
    repo = spec.partition(":")[0]
    return repo.rsplit("/", 1)[-1]


def alias_from_model_id(model_id: str) -> str:
    """Recover the display alias from a router model id.

    Inverse of the HF branch of model_id_from_spec: the id looks like
    ``org__repo__tag``, so the alias is the middle component. Ids without
    a ``__`` separator (e.g. derived from a local file) are their own
    alias.
    """
    parts = model_id.split("__")
    if len(parts) >= 2:
        return parts[1]
    return model_id


def _normalize_for_match(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", s.lower()).strip("_")


def find_gguf_for_model_id(model_id: str, models_dir: Path) -> Path | None:
    """Locate the local GGUF file backing a router model id.

    Used by `llm-eval-harness eval` to run lm-eval loglikelihood tasks on the
    local GGUF backend when only the router model id is known. Exact stem
    match first (local-file specs), then a normalised substring match of the
    file stem inside the model id (HF specs, where the id is
    ``org__repo__tag`` and the file is ``<repo-ish>-<tag>.gguf``).
    """
    models_dir = Path(models_dir)
    if not models_dir.is_dir():
        return None
    direct = models_dir / f"{model_id}.gguf"
    if direct.is_file():
        return direct
    target = _normalize_for_match(model_id)
    matches = [
        f for f in sorted(models_dir.glob("*.gguf"))
        if _normalize_for_match(f.stem) in target
    ]
    if len(matches) == 1:
        return matches[0]
    if matches:
        print(f"WARNING: model id '{model_id}' matches several GGUF files in "
              f"{models_dir}: {', '.join(f.name for f in matches)}; "
              f"using '{matches[0].name}'. Pass --target-gguf to be explicit.",
              file=sys.stderr)
        return matches[0]
    return None


def _hf_list_gguf_files(repo: str) -> list[str]:
    """Query the Hugging Face API for .gguf files in a repo."""
    url = f"https://huggingface.co/api/models/{repo}"
    req = urllib.request.Request(url, headers={"User-Agent": "llm-eval-harness"})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = json.load(r)
    names = [s["rfilename"] for s in data.get("siblings", [])]
    return [n for n in names if n.lower().endswith(".gguf")]


def _download(url: str, dest: Path) -> None:
    """Stream-download `url` to `dest` with a progress indication."""
    print(f"  Downloading {url}")
    print(f"  -> {dest}")
    req = urllib.request.Request(url, headers={"User-Agent": "llm-eval-harness"})
    with urllib.request.urlopen(req, timeout=60) as resp, open(dest, "wb") as f:
        total = int(resp.headers.get("Content-Length", 0))
        downloaded = 0
        chunk = 1024 * 1024  # 1 MiB
        while True:
            buf = resp.read(chunk)
            if not buf:
                break
            f.write(buf)
            downloaded += len(buf)
            if total:
                pct = downloaded * 100 // total
                mb = downloaded / (1024 * 1024)
                total_mb = total / (1024 * 1024)
                print(f"    {pct:3d}%  ({mb:.0f} / {total_mb:.0f} MiB)", end="\r")
            else:
                mb = downloaded / (1024 * 1024)
                print(f"    {mb:.0f} MiB", end="\r")
        print()  # newline after progress


def resolve_to_local(spec: str, models_dir: Path) -> Path:
    """Resolve a model spec to a local GGUF file path.

    Accepted forms:
        /path/to/model.gguf        local file, used as-is
        org/repo                   HF repo; picks the (single) .gguf, warns
                                   if there are several
        org/repo:FILE.gguf         HF repo with an explicit file name
        org/repo:QUANT             HF repo with a quant scheme, e.g. Q4_K_M

    HF models are downloaded once into ``models_dir`` and served from the
    local file afterwards.
    """
    spec = spec.strip()

    # Local file path.
    if spec.endswith(".gguf") and Path(spec).is_file():
        return Path(spec).resolve()

    # HF reference.
    if ":" in spec and not spec.endswith(".gguf"):
        repo, _, tag = spec.partition(":")
    elif ":" in spec:
        # org/repo:FILE.gguf
        repo, _, file_part = spec.partition(":")
        tag = file_part
    else:
        repo, tag = spec, ""

    file_name: str | None = None
    if tag and tag.endswith(".gguf"):
        file_name = tag
    else:
        print(f"  Resolving GGUF file for {repo}{f' (quant {tag})' if tag else ''} via HF API ...")
        names = _hf_list_gguf_files(repo)
        if not names:
            print(f"ERROR: no .gguf files found in HF repo '{repo}'.", file=sys.stderr)
            raise SystemExit(1)
        if tag:
            matches = [n for n in names if tag.lower() in n.lower()]
            if matches:
                file_name = matches[0]
            else:
                print(f"ERROR: no .gguf matching '{tag}' in {repo}.", file=sys.stderr)
                print("  Available files:", file=sys.stderr)
                for n in names:
                    print(f"    {n}", file=sys.stderr)
                raise SystemExit(1)
        else:
            file_name = names[0]
            if len(names) > 1:
                print(f"  WARNING: repo has {len(names)} GGUF files; picked '{file_name}'.")
                print(f"           Be explicit: {repo}:FILE.gguf", file=sys.stderr)

    assert file_name is not None
    local = models_dir / Path(file_name).name
    if not local.is_file():
        models_dir.mkdir(parents=True, exist_ok=True)
        url = f"https://huggingface.co/{repo}/resolve/main/{file_name}"
        print(f"  Downloading {file_name} from {repo} (one time)...")
        try:
            _download(url, local)
        except Exception as e:  # noqa: BLE001
            local.unlink(missing_ok=True)
            print(f"ERROR: download failed: {e}", file=sys.stderr)
            raise SystemExit(1)
    return local


def ensure_models(config, target_id: str | None = None, judge_id: str | None = None):
    """Resolve both target and judge specs to local files.

    Returns (target_local, judge_local, target_model_id, judge_model_id).
    """
    from .config import HarnessConfig  # noqa: F401  (type hint only)

    target_local = resolve_to_local(config.target.spec, config.models_dir)
    judge_local = resolve_to_local(config.judge.spec, config.models_dir)
    t_id = target_id or model_id_from_spec(config.target.spec)
    j_id = judge_id or model_id_from_spec(config.judge.spec)
    return target_local, judge_local, t_id, j_id
