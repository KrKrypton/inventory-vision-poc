---
doc: product-pack
tipo: trd
proyecto_slug: inventario-poc
estado: borrador
---

# 02 - TRD: Arquitectura y Stack Técnico

## 1. Cómo se construye

Sistema cliente-servidor en **red local (WLAN)** desplegado en sitio (bodega del cliente).

```
[Móvil — browser]  ──WLAN──►  [Laptop — Docker :8000]
       │                              │
  Astro + JS vanilla              FastAPI + YOLOv8 Nano
  getUserMedia + canvas           POST /predict
```

## 2. Estructura del repositorio CNG

```
proyectos/inventario-poc/
├── brief/                  # Product Pack + SITIO
├── src/pages/index.astro   # Viewfinder PoC (una sola ruta)
├── src/scripts/            # Cámara, canvas overlay, fetch API
├── src/styles/             # Tokens utilitarios (HUD técnico)
└── api/                    # FastAPI + Dockerfile (no usa template host CNG)
    ├── main.py
    ├── Dockerfile
    └── requirements.txt
```

## 3. Stack seleccionado

| Capa | Tecnología | Notas |
|------|------------|-------|
| **Frontend** | **Astro 6 + JS vanilla** | Una página (`/`). Lógica de cámara en `<script>` client-side. Sin React/Vue/Tailwind. |
| **Backend inferencia** | **FastAPI (Python 3.11+)** | CORS abierto a IP LAN del móvil |
| **Modelo** | **YOLOv8 Nano** (`ultralytics`) | CPU-friendly; pesos embebidos en imagen Docker |
| **Contenedor** | **Docker** | Modelo pre-descargado en build — sin pulls en bodega |
| **Red** | WLAN | UI apunta a `http://<IP_LAPTOP>:8000` |

### Decisión frontend (CNG)

- **Astro** solo como shell estático + build pipeline CNG (`npm run dev`, `validate`).
- **No** `@cng/ui` marketing — UI utilitaria custom en scoped CSS.
- **No** Capacitor en PoC — PWA opcional post-MVP si hace falta icono en home screen.

## 4. Entorno de ejecución

| Variable | Valor PoC |
|----------|-----------|
| `API_BASE_URL` | `http://192.168.x.x:8000` (IP laptop en LAN) |
| Puerto API | `8000` (FastAPI/Uvicorn) |
| Puerto UI dev | `4322` (`DEV_PORT`, Astro) |
| Host API producción demo | Laptop del desarrollador |

## 5. Seguridad PoC

- Solo LAN; sin exposición pública en demo.
- CORS restringido a origen del móvil (`http://<IP>:4322` o IP estática del dev server).
- Sin auth en PoC; token/API key en fase productiva.

## 6. Comandos CNG previstos

```bash
cd proyectos/inventario-poc
npm run dev                    # UI Astro
docker compose up --build      # api/ (definir en Fase 1)
npm run workflow:pack check inventario-poc
```
