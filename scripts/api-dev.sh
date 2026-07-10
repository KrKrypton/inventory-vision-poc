#!/usr/bin/env bash
# Arranca la API PoC en modo mock (sin Docker, sin pip global).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
API_DIR="$ROOT/api"
VENV="$API_DIR/.venv"
REQ="$API_DIR/requirements-mock.txt"

cd "$API_DIR"

if [[ ! -d "$VENV" ]]; then
  echo "→ Creando venv en api/.venv …"
  python3 -m venv "$VENV"
fi

PIP="$VENV/bin/pip"
PY="$VENV/bin/python"

if [[ ! -x "$PIP" ]]; then
  echo "Error: no hay pip en el venv. Borra api/.venv y vuelve a ejecutar." >&2
  exit 1
fi

echo "→ Instalando dependencias (mock) …"
"$PIP" install -q -r "$REQ"

export POC_MOCK=1
export CORS_ORIGINS="*"

echo "→ API en http://0.0.0.0:8000  (health: GET /)"
exec "$VENV/bin/uvicorn" main:app --host 0.0.0.0 --port 8000 --reload
