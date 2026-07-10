#!/usr/bin/env bash
# Arranca UI + API en el servidor (Docker, HTTPS :8443).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

bash deploy/generate-certs.sh "${INVENTARIO_HOST:-inventario.local}"

echo "→ Build y arranque (docker compose.server.yml)…"
docker compose -f docker-compose.server.yml up --build -d

IP="$(hostname -I 2>/dev/null | awk '{print $1}' || echo '127.0.0.1')"
HTTPS_PORT="${INVENTARIO_HTTPS_PORT:-8443}"

echo ""
echo "════════════════════════════════════════════"
echo " PoC Inventario — servidor"
echo "════════════════════════════════════════════"
echo " LAN (móvil):  https://${IP}:${HTTPS_PORT}/"
echo " Local:        https://localhost:${HTTPS_PORT}/"
echo " API (proxy):  https://${IP}:${HTTPS_PORT}/api/"
echo ""
echo " SSH túnel desde otro PC:"
echo "   ssh -L ${HTTPS_PORT}:127.0.0.1:${HTTPS_PORT} usuario@${IP}"
echo "   luego abre https://localhost:${HTTPS_PORT}/"
echo ""
echo " Logs: npm run server:logs"
echo " Parar: npm run server:down"
echo "════════════════════════════════════════════"
