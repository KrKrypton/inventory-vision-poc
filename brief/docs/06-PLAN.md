---
doc: product-pack
tipo: plan
proyecto_slug: inventario-poc
estado: borrador
---

# 06 - PLAN: Fases de Implementación

## Pre-requisitos

- [x] Product Pack en `brief/docs/` (01–06)
- [x] `npm run workflow:pack check inventario-poc` en verde
- [x] Pantallas en Stitch generadas → ver `brief/STITCH.md`
- [ ] **Validación diseño en Stitch (cliente/equipo)** ← STOP actual
- [ ] Blueprint aprobado (wireframe alineado a Stitch)

## Fase 1: Setup local (off-site)

| Tarea | Entregable | Comando / ruta |
|-------|------------|----------------|
| API FastAPI + YOLO | `api/main.py`, `Dockerfile` | `docker compose up --build` |
| UI viewfinder Astro | `src/pages/index.astro` + scripts | `npm run dev` |
| Conexión LAN | `.env` con `PUBLIC_API_URL` | probar móvil ↔ laptop |
| Pack validado | check verde | `npm run workflow:pack check inventario-poc` |

## Fase 2: Validación en sitio (bodega)

| Tarea | Notas |
|-------|-------|
| Desplegar contenedor en laptop | Sin descargas en sitio |
| Calibrar clases / few-shot | Si piezas muy anómalas |
| Demo en vivo con operario | Flujo `04-APPFLOW.md` |
| Ajustar umbrales confianza | Según iluminación bodega |

## Fase 3: Post-PoC (entregable comercial)

| Entregable | Descripción |
|------------|-------------|
| JSON de muestra | Validado con auditor cliente |
| Informe demo | Precisión observada, limitaciones |
| Propuesta Fase Mecánica | Banda, iluminación, actuadores, tolva |

## Orden de implementación (post-blueprint)

1. `api/` — Docker + `/predict` con imagen estática de prueba
2. `index.astro` — cámara + canvas vacío
3. Integración fetch → overlay
4. HUD conteo + modal JSON
5. `npm run validate` (checkgates UI)
6. Documentar IP LAN en README del proyecto

## Skills CNG

| Fase | Skill |
|------|-------|
| Blueprint | `cng-blueprint` → STOP |
| UI | `cng-astro-factory` |
| API Python | desarrollo manual en `api/` (fuera de `cng-host-api`) |

## Referencias

- `brief/SITIO.md`
- `brief/docs/01-PRD.md` … `05-BACKEND.md`
