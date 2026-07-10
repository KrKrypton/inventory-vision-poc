---
doc: product-pack
tipo: index
proyecto_slug: inventario-poc
producto: PoC Organizador de Inventario
fecha: 2026-06-16
estado: borrador
---

# Product Pack — PoC Organizador de Inventario

> Índice de los 6 documentos pre-desarrollo. Completar **antes** de BLUEPRINT (STOP).

| # | Documento | Estado |
|---|-----------|--------|
| 1 | [01-PRD.md](./01-PRD.md) | [x] borrador |
| 2 | [02-TRD.md](./02-TRD.md) | [x] borrador |
| 3 | [03-UI-UX.md](./03-UI-UX.md) | [x] borrador |
| 4 | [04-APPFLOW.md](./04-APPFLOW.md) | [x] borrador |
| 5 | [05-BACKEND.md](./05-BACKEND.md) | [x] borrador |
| 6 | [06-PLAN.md](./06-PLAN.md) | [x] borrador |

## Resumen ejecutivo

PoC de visión artificial para conteo de accesorios de persianas en bodega. El operario usa un móvil en la misma WLAN que una laptop con inferencia YOLOv8 en Docker; la UI superpone detecciones y exporta JSON compatible con el sistema del cliente. Éxito = demo en vivo con conteo útil y output JSON validado.

## Pipeline (orden obligatorio)

```
Product Pack ✅  →  Stitch ✅  →  Blueprint STOP  →  Código
```

1. `cng-site-brief` — `brief/SITIO.md`
2. `cng-product-pack` — este pack ✅
3. **Stitch MCP** — `brief/STITCH.md` — ✅ aprobado 2026-06-16 (5 pantallas Realista)
4. **`brief/BLUEPRINT.md`** — wireframe técnico → **STOP aprobación**
5. `cng-stitch-translate` + `cng-astro-factory` — UI + `api/`

## Aprobación

- [ ] Producto / cliente
- [ ] Diseño
- [ ] Ingeniería

**Firma / fecha:** _______________
