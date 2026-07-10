# Operación — inventario-poc

> Generado/actualizado por `npm run workflow:docs sync`. Comandos desde `Main/` salvo que se indique otra ruta.

## Desarrollo

```bash
npm run dev inventario-poc
# solo frontend: npm run dev -- --only=web inventario-poc
```

## QA y CI/CD

| Etapa | Comando |
|-------|---------|
| Smoke (rápido) | `npm run workflow:qa smoke inventario-poc` |
| Pre-merge / PR | `npm run workflow:qa pre-merge inventario-poc` |
| CI (build + tests) | `npm run workflow:qa ci inventario-poc` |
| Pre-release | `npm run workflow:release inventario-poc --url=https://tu-dominio.com` |
| Docs gate | `npm run workflow:docs check inventario-poc --strict` |

Referencia: `docs/CNG-QA-CI.md`

## Build y validación

```bash
npm run workflow:pipeline inventario-poc --url=https://tu-dominio.com
npm run workflow:audit inventario-poc
npm run workflow:docs sync inventario-poc
npm run workflow:structure check inventario-poc
```

## Release

```bash
npm run workflow:release inventario-poc --url=https://tu-dominio.com
```

## Scripts del producto

- `dev` → `rm -rf .astro && astro dev`
- `dev:lan` → `DEV_HTTPS=1 rm -rf .astro && astro dev`
- `build` → `astro build && npm run postbuild`
- `preview` → `astro preview`
- `start` → `astro preview`
- `postbuild` → `node scripts/postbuild.js`
- `optimize` → `node scripts/motor-run.mjs run-tool image-optimizer .`
- `validate` → `node scripts/motor-run.mjs validate-project .`
- `api:up` → `docker compose -f docker-compose.api.yml up --build`
- `api:down` → `docker compose -f docker-compose.api.yml down`
- `api:dev` → `bash scripts/api-dev.sh`
- `api:install` → `bash -c 'cd api && python3 -m venv .venv && .venv/bin/pip install -r requirements-mock.txt'`

## Puertos

| Servicio | Puerto | Variable |
|----------|--------|----------|
| Frontend Astro | 4322 | DEV_PORT |
| API mock (uvicorn) | 8000 | — |

## Variables de entorno

Ver `.env` y `.env.example` en la raíz del producto.

<!-- cng:manual-start -->

## Demo en red local (PoC)

Flujo típico de demostración en bodega:

```bash
# Terminal 1 — API inferencia (Docker)
npm run api:up

# Terminal 2 — Frontend (desde Main/)
npm run dev inventario-poc
# o con HTTPS para móvil:
cd proyectos/inventario-poc && npm run dev:lan
```

1. Laptop y móvil en la **misma Wi‑Fi**
2. Abrir en móvil `https://<IP-laptop>:4322` (cert autofirmado si `dev:lan`)
3. Permitir cámara → apuntar a piezas → ver conteo → «Sincronizar lote» (JSON)

## API inferencia

```bash
npm run api:up      # docker compose -f docker-compose.api.yml up --build
npm run api:down    # detener contenedor
npm run api:dev     # uvicorn local sin Docker (requiere venv)
```

Puerto API: **8000** · Health: `GET /health`

## Build y validación

```bash
npm run workflow:pipeline inventario-poc
npm run workflow:audit inventario-poc
npm run workflow:docs sync inventario-poc
```

Tras cambios en layout, rebuild necesario para audit (`meta description`).

## Deploy extendido (opcional)

`deploy/` contiene `nginx.conf`, `Dockerfile.web`, `docker-compose.server.yml` para stack servidor con TLS — ver `brief/docs/05-BACKEND.md`.

## Troubleshooting

| Síntoma | Acción |
|---------|--------|
| Cámara bloqueada | Usar HTTPS (`dev:lan`) o localhost en desktop |
| API sin conexión | `docker ps`, verificar puerto 8000 |
| SW de otro proyecto | `PoCLayout` limpia service workers al cargar |
| Sin detecciones | Verificar `POC_MOCK=1` vs modelo YOLO real en `api/` |

<!-- cng:manual-end -->
