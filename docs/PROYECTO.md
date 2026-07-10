---
producto: "PoC Organizador de Inventario"
slug: "inventario-poc"
kind: "web"
actualizado: "2026-06-23"
---

# PoC Organizador de Inventario

> Prueba de concepto de visión artificial para bodega de persianas y cortinas. Demo en red local (móvil + laptop).

## Resumen

PoC que demuestra detección, clasificación y conteo en vivo de accesorios (soportes, tapones, tornillería) mezclados en una superficie estática. El operario apunta la cámara del móvil, ve bounding boxes en pantalla y confirma el conteo por categoría antes de exportar un JSON estructurado.

**Alcance:** validación técnica en LAN. **Fuera de alcance:** banda transportadora, actuadores, tolvas e integración ERP real.

## Audiencia

| Rol | Necesidad |
|-----|-----------|
| Operario de bodega | Capturar lote con cámara, validar conteo en HUD |
| Auditor / sistemas | Recibir JSON del lote analizado |
| Cliente / decisor | Evaluar viabilidad de escalar a producción |

## Stack (lenguaje cliente)

| Capa | Tecnología |
|------|------------|
| Frontend | Astro 6 + JS vanilla — captura `getUserMedia`, HUD de conteo |
| API inferencia | FastAPI + YOLOv8 Nano en Docker |
| Despliegue demo | Docker Compose en laptop; móvil en misma red Wi‑Fi |
| Motor CNG | Scripts vía `motor-run.mjs` |

## Mapa de rutas

| Ruta | Descripción de negocio |
|------|------------------------|
| `/` | App única — vista cámara, overlay de detecciones, conteo por categoría, acción «Sincronizar lote» (export JSON) |

No hay rutas adicionales: toda la experiencia vive en una SPA-like page.

## Conversiones / KPIs (PoC)

| KPI | Objetivo |
|-----|----------|
| Precisión de conteo | Validar categorías en condiciones de bodega real |
| Latencia inferencia | Respuesta aceptable frame a frame en LAN |
| Export JSON | Estructura lista para consumidor futuro (ERP/simulación) |
| Health check API | Servicio de inferencia disponible antes de demo |

## Referencias

- Brief: `brief/SITIO.md`
- Product pack: `brief/docs/01-PRD.md` … `06-PLAN.md`
- Blueprint: `brief/BLUEPRINT.md`
- Operación: `docs/OPERACION.md`
- Arquitectura: `docs/ARQUITECTURA.md`
- Auditoría: `docs/AUDITORIA.md`
