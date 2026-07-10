# Arquitectura — inventario-poc

> `kind: web` · `devRoot: .` · Actualizado: 2026-06-23

## Manifiesto

```json
{
  "slug": "inventario-poc",
  "kind": "web",
  "devRoot": ".",
  "templateType": "web",
  "stack": [
    {
      "id": "web",
      "label": "Frontend Astro",
      "cwd": ".",
      "command": "npm run dev",
      "portEnv": "DEV_PORT",
      "defaultPort": 4322
    },
    {
      "id": "api",
      "label": "API mock (uvicorn)",
      "cwd": ".",
      "command": "npm run api:dev",
      "defaultPort": 8000
    }
  ],
  "createdAt": "2026-06-23T06:34:07.710Z",
  "updatedAt": "2026-06-23T06:34:07.710Z"
}
```

## Jerarquía

Ver `STRUCTURE.md` y `docs/CNG-PROJECT-STRUCTURE.md` en el motor.

```
inventario-poc/
  Dockerfile
  STRUCTURE.md
  api/
    Dockerfile
    Dockerfile.server
    __pycache__/
    main.py
    requirements-mock.txt
    requirements.txt
  astro.config.mjs
  brief/
    BLUEPRINT.md
    README.md
    SITIO.md
    STITCH.md
    assets/
    docs/
  capacitor.config.ts
  deploy/
    Dockerfile.web
    generate-certs.sh
    nginx.conf
  docker-compose.api.yml
  docker-compose.server.yml
  docker-compose.yml
  docs/
    ARQUITECTURA.md
    AUDITORIA.md
    CHANGELOG.md
    OPERACION.md
    PROYECTO.md
  package.json
  pnpm-lock.yaml
  pnpm-workspace.yaml
  public/
    favicon.ico
    index.pwa.html
    sw.js
  scripts/
    api-dev.sh
    lib/
    motor-run.mjs
    postbuild.js
    postbuild.sh
    pwa-manifest.js
    server-down.sh
    server-logs.sh
    server-up.sh
  src/
    assets/
    components/
    env.d.ts
    layouts/
    pages/
    scripts/
    styles/
```

## Servicios (stack)

- **web** (Frontend Astro) — `npm run dev` cwd=`.`
- **api** (API mock (uvicorn)) — `npm run api:dev` cwd=`.`

## Integraciones

- Biblioteca UI: `@cng/ui` (`fabrica/biblioteca`)
- Motor CNG: `Main/scripts/` vía `motor-run.mjs`

## Dependencias externas

(Listar APIs, Supabase, AWS, Docker — desde brief y código.)

<!-- cng:manual-start -->

## Flujo de datos

```mermaid
sequenceDiagram
  participant M as Móvil (browser)
  participant W as Astro web
  participant A as API FastAPI :8000
  M->>W: getUserMedia / captura frame
  W->>A: POST frame / inferencia
  A-->>W: bounding boxes + categorías
  W->>M: HUD conteo por categoría
  M->>W: Sincronizar lote
  W->>M: JSON export (descarga / display)
```

## Módulos frontend (`src/`)

| Ruta | Rol |
|------|-----|
| `pages/index.astro` | App única — cámara, tabla conteo, sync |
| `layouts/PoCLayout.astro` | Shell mínimo, `noindex`, limpia SW legacy |
| `scripts/` | Lógica cámara, fetch API, HUD, export JSON |
| `styles/` | Tokens + viewfinder (overlay detecciones) |

## API (`api/`)

| Archivo | Rol |
|---------|-----|
| `main.py` | Endpoints inferencia + health |
| `requirements.txt` | Deps producción (YOLO, torch) |
| `requirements-mock.txt` | Deps demo sin GPU |
| `Dockerfile` | Imagen API para compose |

Modo `POC_MOCK=1`: respuestas simuladas para demos sin modelo cargado.

## Categorías detectadas (PoC)

Soportes, tapones, tornillería — ver `brief/SITIO.md` y PRD `brief/docs/01-PRD.md`.

## JSON de salida

Estructura simétrica al consumidor ERP futuro; acción «Sincronizar lote» en UI genera payload por sesión de conteo.

## Jerarquía CNG

- `brief/docs/` — product pack completo (PRD → Plan)
- Componentes: mayormente locales (PoC no usa `@cng/ui` marketing)
- Pendiente: migrar widgets reutilizables a biblioteca si escala

<!-- cng:manual-end -->
