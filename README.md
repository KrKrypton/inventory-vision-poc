# Inventario PoC — conteo de piezas por visión

PoC de conteo de inventario con cámara: apuntas al lote, pulsas **Analizar foto** y la API de inferencia (FastAPI + YOLOv8, con modo mock por defecto) devuelve detecciones que se dibujan sobre el viewfinder y se acumulan en la tabla de conteo. El lote se exporta como JSON.

## Demo en un comando

```bash
docker compose up --build
```

- Web: http://localhost:4321
- API: http://localhost:8000 (health en `/`)

Por defecto la API corre en **modo mock** (`POC_MOCK=1`): responde detecciones sintéticas sin necesidad de GPU ni pesos. Para inferencia real con YOLOv8:

```bash
POC_MOCK=0 docker compose up --build
```

(la imagen instalará `ultralytics`; primera ejecución descarga `yolov8n.pt`).

## Flujo de la demo

1. Abrir la web y pulsar **Activar cámara** (en móvil requiere HTTPS: `npm run dev:lan`).
2. **Analizar foto** — se dibujan las cajas con clase y confianza; la tabla acumula el conteo.
3. Repetir con distintos ángulos; el conteo se agrega por sesión.
4. **Sincronizar lote** — muestra el JSON del lote con `lote_id`, timestamp e items; se puede **copiar** o **descargar** como archivo.

## Estructura

| Ruta | Qué es |
|------|--------|
| `src/pages/index.astro` | UI del viewfinder (Astro, sin framework) |
| `src/scripts/inventario-app.js` | Cámara, captura, inferencia, conteo, export |
| `api/main.py` | FastAPI: `GET /` health, `POST /predict` (imagen → detecciones) |
| `docker-compose.yml` | Web + API en un comando |
| `docker-compose.server.yml` | Variante producción con nginx + HTTPS |

## API

`POST /predict` con `multipart/form-data` (`file`: imagen) →

```json
{
  "status": "success",
  "total_count": 3,
  "summary": { "soporte_tipo_a": 1, "tapon_b": 1, "tornilleria": 1 },
  "detections": [ { "class": "tapon_b", "confidence": 0.92, "box": [x1, y1, x2, y2] } ]
}
```
