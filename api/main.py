"""PoC Inventario — API inferencia FastAPI + YOLOv8 (mock por defecto)."""

from __future__ import annotations

import io
import os
import random
from collections import Counter
from typing import Any

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image

POC_MOCK = os.getenv("POC_MOCK", "1") == "1"
MODEL_NAME = os.getenv("YOLO_MODEL", "yolov8n.pt")

CLASS_LABELS = ["soporte_tipo_a", "tapon_b", "tornilleria"]

# Posiciones relativas alineadas al diseño Stitch (x1,y1,x2,y2 en 0–1)
MOCK_LAYOUT = [
    ("soporte_tipo_a", 0.89, (0.12, 0.18, 0.38, 0.42)),
    ("tapon_b", 0.92, (0.38, 0.48, 0.55, 0.65)),
    ("tornilleria", 0.76, (0.62, 0.58, 0.84, 0.86)),
]

app = FastAPI(title="Inventario PoC API", version="0.1.0")

_cors = os.getenv("CORS_ORIGINS", "*")
origins = ["*"] if _cors == "*" else [o.strip() for o in _cors.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

_model = None


def get_model():
    global _model
    if POC_MOCK:
        return None
    if _model is None:
        from ultralytics import YOLO

        _model = YOLO(MODEL_NAME)
    return _model


@app.get("/")
def health() -> dict[str, Any]:
    return {
        "status": "ok",
        "model": "mock" if POC_MOCK else MODEL_NAME,
        "classes": CLASS_LABELS,
        "mode": "mock" if POC_MOCK else "yolo",
    }


def _mock_detections(width: int, height: int) -> list[dict[str, Any]]:
    detections: list[dict[str, Any]] = []
    for cls, conf, (rx1, ry1, rx2, ry2) in MOCK_LAYOUT:
        jitter = random.uniform(-0.02, 0.02)
        x1 = max(0, int((rx1 + jitter) * width))
        y1 = max(0, int((ry1 + jitter) * height))
        x2 = min(width, int((rx2 + jitter) * width))
        y2 = min(height, int((ry2 + jitter) * height))
        detections.append(
            {
                "class": cls,
                "confidence": round(min(0.99, conf + random.uniform(-0.03, 0.03)), 2),
                "box": [x1, y1, x2, y2],
            }
        )
    return detections


def _yolo_detections(image: Image.Image) -> list[dict[str, Any]]:
    model = get_model()
    if model is None:
        return _mock_detections(image.width, image.height)

    results = model.predict(image, verbose=False)
    detections: list[dict[str, Any]] = []
    for result in results:
        names = result.names or {}
        for box in result.boxes:
            cls_id = int(box.cls[0])
            raw_name = names.get(cls_id, str(cls_id))
            mapped = _map_coco_class(raw_name, cls_id)
            xyxy = box.xyxy[0].tolist()
            detections.append(
                {
                    "class": mapped,
                    "confidence": round(float(box.conf[0]), 2),
                    "box": [int(v) for v in xyxy],
                }
            )
    if not detections:
        return _mock_detections(image.width, image.height)
    return detections


def _map_coco_class(name: str, cls_id: int) -> str:
    """Mapeo heurístico COCO → clases demo PoC."""
    n = name.lower()
    if "screw" in n or cls_id in (76,):
        return "tornilleria"
    if "bottle" in n or "cup" in n or cls_id in (39, 41):
        return "tapon_b"
    return "soporte_tipo_a"


def _build_response(detections: list[dict[str, Any]]) -> dict[str, Any]:
    summary = dict(Counter(d["class"] for d in detections))
    return {
        "status": "success",
        "total_count": len(detections),
        "summary": summary,
        "detections": detections,
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)) -> dict[str, Any]:
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Se requiere una imagen (image/*).")

    raw = await file.read()
    if not raw:
        raise HTTPException(status_code=400, detail="Archivo vacío.")

    try:
        image = Image.open(io.BytesIO(raw)).convert("RGB")
    except Exception as exc:
        raise HTTPException(status_code=400, detail="Imagen no válida.") from exc

    if POC_MOCK:
        detections = _mock_detections(image.width, image.height)
    else:
        try:
            detections = _yolo_detections(image)
        except Exception as exc:
            raise HTTPException(status_code=500, detail=f"Inferencia fallida: {exc}") from exc

    return _build_response(detections)
