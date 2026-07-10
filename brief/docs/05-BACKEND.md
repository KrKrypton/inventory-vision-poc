---
doc: product-pack
tipo: backend
proyecto_slug: inventario-poc
estado: borrador
---

# 05 - BACKEND: API y Modelo de Datos

## 1. Arquitectura

Servicio REST **FastAPI** en contenedor Docker. Un endpoint de inferencia principal; health check para validación pre-demo.

**Ubicación código:** `proyectos/inventario-poc/api/` (excepción al stack Express CNG en puerto 3001 — documentado en TRD).

## 2. Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Health: `{ "status": "ok", "model": "yolov8n", "classes": [...] }` |
| `POST` | `/predict` | Recibe imagen (`multipart/form-data`, campo `file`) → inferencia YOLO |

## 3. Contrato respuesta `POST /predict`

```json
{
  "status": "success",
  "total_count": 12,
  "summary": {
    "categoria_A": 7,
    "categoria_B": 5
  },
  "detections": [
    {
      "class": "soporte_tipo_a",
      "confidence": 0.89,
      "box": [120, 80, 200, 160]
    }
  ]
}
```

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `status` | string | `success` \| `error` |
| `total_count` | integer | Suma de detecciones del frame |
| `summary` | object | Conteo por clase |
| `detections[].class` | string | Etiqueta YOLO |
| `detections[].confidence` | float | 0–1 |
| `detections[].box` | array | `[xmin, ymin, xmax, ymax]` px |

## 4. Modelo

- **YOLOv8 Nano** pre-cargado en imagen Docker.
- Clases iniciales: definir con cliente (soportes, tapones, tornillería, etc.).
- PoC: modelo genérico o fine-tune few-shot on-site (Fase 2 del plan).

## 5. CORS

```python
allow_origins=["http://192.168.*.*:4322"]  # ajustar IP UI en demo
allow_methods=["GET", "POST"]
```

## 6. Persistencia

**N/A en PoC** — sin base de datos. JSON solo en cliente hasta «Sincronizar lote».
