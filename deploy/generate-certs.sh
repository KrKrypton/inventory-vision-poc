#!/usr/bin/env bash
# Certificado autofirmado para HTTPS en LAN (cámara móvil).
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
CERTS="$DIR/certs"
mkdir -p "$CERTS"

HOST="${1:-inventario.local}"
DAYS="${2:-365}"

if [[ -f "$CERTS/cert.pem" && -f "$CERTS/key.pem" ]]; then
  echo "Certificados ya existen en deploy/certs/"
  exit 0
fi

openssl req -x509 -newkey rsa:2048 -nodes \
  -keyout "$CERTS/key.pem" \
  -out "$CERTS/cert.pem" \
  -days "$DAYS" \
  -subj "/CN=$HOST/O=Inventario PoC/C=CO" \
  -addext "subjectAltName=DNS:$HOST,DNS:localhost,IP:127.0.0.1"

echo "OK — deploy/certs/cert.pem y key.pem ($HOST, $DAYS días)"
