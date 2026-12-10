#!/usr/bin/env bash
# =============================================================================
# start_server.sh
# Start llama-server in router mode with two models behind one port:
#
#   target : the model under test (you supply it: HF repo[:QUANT] or .gguf path)
#   judge  : fixed to AtlaAI/Selene-1-Mini-Llama-3.1-8B-Q4_K_M-GGUF (4-bit),
#            used as the MT-Bench judge by run_evals.py
#
# Clients select the model per request via the "model" field ("target"/"judge");
# the router keeps up to MODELS_MAX models resident and swaps automatically.
#
# Examples:
#   ./start_server.sh --target-model unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M
#   ./start_server.sh --target-model /models/foo-Q4_K_M.gguf --port 8081
#   TARGET_MODEL=... ./start_server.sh --target-slots 8 --judge-slots 4
#
# Defaults (env vars in brackets; CLI flags win):
#   target: 4 slots x 8192 ctx per slot, reasoning off
#           [TARGET_SLOTS, TARGET_CTX_PER_SLOT, TARGET_REASONING]
#   judge : 2 slots x 8192 ctx per slot, reasoning off (Selene is Llama-3.1
#           based, it has no thinking mode)
#           [JUDGE_SLOTS, JUDGE_CTX_PER_SLOT, JUDGE_REASONING]
#   port 8080 on 127.0.0.1                [PORT, HOST]
#   llama-server from server.env or PATH  [LLAMA_SERVER_BIN / --llama-server-bin]
#   MODELS_MAX 1, MEMORY_MARGIN 512, NGL 999
#
# Limited VRAM: MODELS_MAX=1 keeps only ONE model resident at a time; when a
# request for the other model arrives, the router unloads the current one
# (LRU) and loads the requested one. The first request per model pays the
# load time. Set MODELS_MAX=2 if both models fit in VRAM simultaneously.
# MEMORY_MARGIN is MiB kept free per device before loading a new model.
#
# Note: llama-server divides a model's total ctx-size evenly across its slots,
# so the generated preset sets ctx-size = slots * ctx-per-slot.
# =============================================================================
set -euo pipefail

EVAL_DIR="${EVAL_DIR:-$HOME/llm-eval}"

TARGET_MODEL="${TARGET_MODEL:-}"
TARGET_SLOTS="${TARGET_SLOTS:-4}"
JUDGE_SLOTS="${JUDGE_SLOTS:-2}"
TARGET_CTX_PER_SLOT="${TARGET_CTX_PER_SLOT:-32768}"
JUDGE_CTX_PER_SLOT="${JUDGE_CTX_PER_SLOT:-8192}"
TARGET_REASONING="${TARGET_REASONING:-off}"
JUDGE_REASONING="${JUDGE_REASONING:-off}"
HOST="${HOST:-127.0.0.1}"
PORT="${PORT:-8080}"
MODELS_MAX="${MODELS_MAX:-1}"
MEMORY_MARGIN="${MEMORY_MARGIN:-512}"
NGL="${NGL:-999}"
API_KEY="${API_KEY:-}"
LLAMA_SERVER_BIN_ARG=""

while [ $# -gt 0 ]; do
  case "$1" in
    --target-model)        TARGET_MODEL="$2"; shift 2 ;;
    --target-slots)        TARGET_SLOTS="$2"; shift 2 ;;
    --judge-slots)         JUDGE_SLOTS="$2"; shift 2 ;;
    --target-ctx-per-slot) TARGET_CTX_PER_SLOT="$2"; shift 2 ;;
    --judge-ctx-per-slot)  JUDGE_CTX_PER_SLOT="$2"; shift 2 ;;
    --target-reasoning)    TARGET_REASONING="$2"; shift 2 ;;
    --judge-reasoning)     JUDGE_REASONING="$2"; shift 2 ;;
    --host)                HOST="$2"; shift 2 ;;
    --port)                PORT="$2"; shift 2 ;;
    --models-max)          MODELS_MAX="$2"; shift 2 ;;
    --memory-margin)       MEMORY_MARGIN="$2"; shift 2 ;;
    --ngl)                 NGL="$2"; shift 2 ;;
    --api-key)             API_KEY="$2"; shift 2 ;;
    --llama-server-bin)    LLAMA_SERVER_BIN_ARG="$2"; shift 2 ;;
    -h|--help)             grep '^#' "$0" | sed 's/^# \{0,2\}//'; exit 0 ;;
    *) echo "Unknown option: $1 (see --help)" >&2; exit 1 ;;
  esac
done

[ -n "$TARGET_MODEL" ] || {
  echo "ERROR: --target-model (or TARGET_MODEL env) is required." >&2
  echo "Give an HF repo with optional quant tag, e.g." >&2
  echo "  unsloth/Qwen3-4B-Instruct-2507-GGUF:Q4_K_M" >&2
  echo "or a local GGUF path." >&2
  exit 1
}

# --- resolve the llama-server binary: flag > env > server.env > PATH ---------
if [ -z "$LLAMA_SERVER_BIN_ARG" ] && [ -z "${LLAMA_SERVER_BIN:-}" ] && [ -f "$EVAL_DIR/server.env" ]; then
  # shellcheck source=/dev/null
  . "$EVAL_DIR/server.env"
fi
LLAMA_SERVER_BIN="${LLAMA_SERVER_BIN_ARG:-${LLAMA_SERVER_BIN:-$(command -v llama-server || true)}}"
if [ -z "$LLAMA_SERVER_BIN" ] || [ ! -x "$LLAMA_SERVER_BIN" ]; then
  echo "ERROR: llama-server not found or not executable." >&2
  echo "Pass --llama-server-bin /path/to/llama-server or export LLAMA_SERVER_BIN." >&2
  exit 1
fi

# --- target model: resolve to a local GGUF file -----------------------------
# Accepted forms (HF references are downloaded ONCE into $EVAL_DIR/models and
# then served from the local file; this avoids the router's HF tag parsing):
#   /path/to/model.gguf            local file, used as-is
#   org/repo                       HF repo; picks the (single) .gguf, warns if
#                                  there are several
#   org/repo:FILE.gguf             HF repo with an explicit file name
#   org/repo:QUANT                 HF repo with a quant scheme, e.g. Q4_K_M
TARGET_LOCAL=""
if [[ "$TARGET_MODEL" == *.gguf && -f "$TARGET_MODEL" ]]; then
  TARGET_LOCAL="$TARGET_MODEL"
else
  repo="${TARGET_MODEL%%:*}"
  file=""
  if [[ "$TARGET_MODEL" == *:* ]]; then
    file="${TARGET_MODEL##*:}"
    if [[ "$file" =~ ^Q_ ]]; then
      echo "WARNING: tag '$file' looks like a typo; quant schemes look like" >&2
      echo "         'Q4_K_M' (no underscore after the Q)." >&2
    fi
  fi
  if [ -z "$file" ] || [[ "$file" != *.gguf ]]; then
    tag="$file"
    echo "Resolving the GGUF file for $repo${tag:+ (quant $tag)} via the HF API ..."
    api="$(curl -sL --fail "https://huggingface.co/api/models/$repo")" || {
      echo "ERROR: could not query $repo on Hugging Face." >&2; exit 1; }
    names="$(printf '%s' "$api" \
      | grep -oE '"rfilename" *: *"[^"]*"' \
      | sed -E 's/.*"([^"]*)"$/\1/' | grep -i '\.gguf$')"
    if [ -n "$tag" ]; then
      file="$(printf '%s\n' "$names" | grep -i -- "$tag" | head -n 1)"
    else
      file="$(printf '%s\n' "$names" | head -n 1)"
      nfiles="$(printf '%s\n' "$names" | wc -l)"
      if [ "$nfiles" -gt 1 ]; then
        echo "WARNING: repo has $nfiles GGUF files; picked '$file'." >&2
        echo "         Be explicit: $repo:FILE.gguf" >&2
      fi
    fi
    if [ -z "$file" ]; then
      echo "ERROR: no matching .gguf found in $repo." >&2
      echo "       Files available:" >&2
      printf '         %s\n' "$names" >&2
      exit 1
    fi
  fi
  TARGET_LOCAL="$EVAL_DIR/models/$(basename "$file")"
  if [ ! -f "$TARGET_LOCAL" ]; then
    mkdir -p "$EVAL_DIR/models"
    echo "Downloading target model $file from $repo (one time)..."
    curl -L --fail --progress-bar -o "$TARGET_LOCAL" \
      "https://huggingface.co/$repo/resolve/main/$file" \
      || { echo "ERROR: target model download failed." >&2
           echo "       https://huggingface.co/$repo/resolve/main/$file" >&2
           rm -f "$TARGET_LOCAL"; exit 1; }
  fi
fi
TARGET_SPEC="model = $TARGET_LOCAL"

# --- judge model: one-time local download (HF repo names containing a quant
# --- pattern get mis-parsed by the router, so we use a plain local path) -----
JUDGE_REPO="AtlaAI/Selene-1-Mini-Llama-3.1-8B-Q4_K_M-GGUF"
JUDGE_FILE="selene-1-mini-llama-3.1-8b-q4_k_m.gguf"
JUDGE_LOCAL="$EVAL_DIR/models/$JUDGE_FILE"
if [ ! -f "$JUDGE_LOCAL" ]; then
  mkdir -p "$EVAL_DIR/models"
  echo "Downloading judge model (Atla Selene 1 Mini 8B, Q4_K_M, ~5 GB, one time)..."
  curl -L --fail --progress-bar \
    -o "$JUDGE_LOCAL" "https://huggingface.co/$JUDGE_REPO/resolve/main/$JUDGE_FILE" \
    || { echo "ERROR: judge model download failed." >&2
         echo "       Check the URL: https://huggingface.co/$JUDGE_REPO" >&2
         rm -f "$JUDGE_LOCAL"; exit 1; }
fi

TARGET_CTX=$(( TARGET_SLOTS * TARGET_CTX_PER_SLOT ))
JUDGE_CTX=$(( JUDGE_SLOTS * JUDGE_CTX_PER_SLOT ))

mkdir -p "$EVAL_DIR"
PRESET="$EVAL_DIR/router-preset.ini"
cat > "$PRESET" <<EOF
# Generated by start_server.sh; section names are the model ids clients use.
# NOTE: keys must match CURRENT llama.cpp CLI args (no leading dashes); an
# unknown key makes the router abort at startup.
[*]
kv-unified = 1

[target]
$TARGET_SPEC
ctx-size = $TARGET_CTX
parallel = $TARGET_SLOTS
ngl = $NGL
reasoning = $TARGET_REASONING

[judge]
# Atla Selene 1 Mini 8B, official 4-bit (Q4_K_M) GGUF, kept as a local file
model = $JUDGE_LOCAL
ctx-size = $JUDGE_CTX
parallel = $JUDGE_SLOTS
ngl = $NGL
temp = 0.0
reasoning = $JUDGE_REASONING
EOF

echo "==================================================================="
echo " llama-server (router mode)"
echo "   binary : $LLAMA_SERVER_BIN"
echo "   address: http://$HOST:$PORT   (model ids: target, judge)"
echo "   target : $TARGET_LOCAL"
echo "            (from $TARGET_MODEL)"
echo "            slots=$TARGET_SLOTS  ctx/slot=$TARGET_CTX_PER_SLOT  reasoning=$TARGET_REASONING"
echo "   judge  : $JUDGE_LOCAL"
echo "            slots=$JUDGE_SLOTS   ctx/slot=$JUDGE_CTX_PER_SLOT  reasoning=$JUDGE_REASONING"
echo "   preset : $PRESET"
echo "   router : models-max=$MODELS_MAX  memory-margin=${MEMORY_MARGIN}MiB"
echo ""
echo " Quick check:"
echo "   curl http://$HOST:$PORT/v1/models"
echo "   curl http://$HOST:$PORT/v1/chat/completions -H 'Content-Type: application/json' \\"
echo "        -d '{\"model\":\"target\",\"messages\":[{\"role\":\"user\",\"content\":\"ping\"}]}'"
echo "==================================================================="

EXTRA=()
if [ -n "$API_KEY" ]; then
  EXTRA+=(--api-key "$API_KEY")
fi

# The official prebuilt package ships a unified `llama` binary; its server is
# the `serve` subcommand and takes the same flags as llama-server.
SUBCMD=()
if [ "$(basename "$LLAMA_SERVER_BIN")" = "llama" ]; then
  SUBCMD+=(serve)
fi

exec "$LLAMA_SERVER_BIN" \
  "${SUBCMD[@]}" \
  --models-preset "$PRESET" \
  --host "$HOST" \
  --port "$PORT" \
  --models-max "$MODELS_MAX" \
  --models-memory-margin "$MEMORY_MARGIN" \
  --jinja \
  "${EXTRA[@]}"
