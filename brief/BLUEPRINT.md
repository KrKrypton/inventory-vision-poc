---
doc: blueprint
proyecto_slug: inventario-poc
fecha: 2026-06-16
estado: aprobado
stitch: aprobado
---

# BLUEPRINT — PoC Inventario Viewfinder IA

> **STOP:** No implementar código hasta aprobación explícita de este documento.

## 1. Objetivo

PoC de conteo asistido por visión artificial en bodega. Operario usa móvil en WLAN; laptop ejecuta YOLOv8 en Docker. UI **utilitaria de campo** (modo claro), no marketing ni estética futurista.

**Audiencia:** operario de bodega (primaria), auditor/sistema cliente (JSON).

**Conversión demo:** conteo visible + export JSON válido en < 3 s por frame.

## 2. Mapa de pantallas

### MVP (implementar en código)

| Ruta | Stitch | Contenido |
|------|--------|-----------|
| `/` | `626b6855…` Conteo en Bodega (Realista) | Viewfinder + tabla conteo + botones |
| overlay | `74f9b172…` Resultado Sincronización (Realista) | Modal JSON + copiar + cerrar |

### Fase 2 (solo referencia Stitch — no codificar en PoC)

| Pantalla Stitch | ID | Notas |
|-----------------|-----|-------|
| Historial de Lotes (Realista) | `438aecd5…` | Lista lotes exportados |
| Configuración de Sensor (Realista) | `1de4d162…` | URL API, diagnóstico |
| Analítica de Bodega (Realista) | `22e8fd8e…` | Tendencias — post-MVP |

## 3. Tokens de diseño (Stitch v2)

```css
:root {
  --color-bg: #F5F5F4;
  --color-surface: #FFFFFF;
  --color-border: #E5E7EB;
  --color-text: #1F2937;
  --color-text-muted: #6B7280;
  --color-accent: #2563EB;
  --color-accent-hover: #1D4ED8;
  --color-ok: #16A34A;
  --color-warn: #D97706;
  --color-code-bg: #F3F4F6;
  --bbox-a: #EF4444;
  --bbox-b: #2563EB;
  --bbox-c: #D97706;
  --font-sans: "DM Sans", system-ui, sans-serif;
  --radius: 4px;
  --touch-min: 44px;
  --space-gutter: 16px;
}
```

**Tipografía:** DM Sans (Google Fonts). Body ≥ 16px. Monospace solo en bloque JSON.

## 4. Wireframe — `/` (Conteo en Bodega)

```
┌─────────────────────────────────┐
│ App bar: "Conteo inventario"    │  ← blanco, borde inferior
│                    [En línea ●] │
├─────────────────────────────────┤
│ ┌ Tarjeta conteo ─────────────┐ │
│ │ Pieza          │ Cantidad   │ │
│ │ Soporte A      │ 7          │ │
│ │ Tapón B        │ 5          │ │
│ │ Tornillería    │ 3          │ │
│ └─────────────────────────────┘ │
├─────────────────────────────────┤
│                                 │
│   [ VIDEO / CANVAS VIEWFINDER ] │
│   boxes sólidos 2px + labels    │
│                                 │
├─────────────────────────────────┤
│ [ Analizar foto    ] primary    │  ← fixed bottom, ≥44px
│ [ Sincronizar lote ] outline    │
└─────────────────────────────────┘
```

## 5. Wireframe — Modal sync

```
        ┌───────────────────────┐
        │ Lote sincronizado     │
        │ Resultado exportado…  │
        ├───────────────────────┤
        │ { "lote_id": … }      │  ← fondo #F3F4F6
        ├───────────────────────┤
        │ [ Copiar JSON ]       │
        │ [ Cerrar      ]       │
        └───────────────────────┘
```

## 6. Arquitectura técnica

| Capa | Decisión |
|------|----------|
| Frontend | Astro 6, una ruta `/`, JS vanilla client-side |
| Cámara | `getUserMedia` `facingMode: environment` |
| Overlay | `<canvas>` sobre `<video>` |
| API | FastAPI `:8000`, `GET /`, `POST /predict` |
| Contenedor | Docker en `api/` |
| UI lib | **No** `@cng/ui` — CSS scoped utilitario |
| PWA | No en PoC |
| Capacitor | No en PoC |

## 7. Estructura archivos (ATOMIC)

```
inventario-poc/
├── src/
│   ├── pages/index.astro
│   ├── scripts/
│   │   ├── camera.js
│   │   ├── predict.js
│   │   └── sync-modal.js
│   └── styles/
│       ├── tokens.css
│       └── viewfinder.css
├── api/
│   ├── main.py
│   ├── Dockerfile
│   └── docker-compose.yml
└── brief/  (Product Pack + Stitch + este blueprint)
```

## 8. Flujo JS (resumen)

1. Boot → health `GET /` → badge En línea / Sin conexión
2. Permiso cámara → stream en `<video>`
3. «Analizar foto» → captura frame → `POST /predict` → dibujar boxes + actualizar tabla
4. «Sincronizar lote» → acumular sesión → modal JSON → copiar clipboard

## 9. Checklist pre-implementación

- [ ] Blueprint aprobado por usuario
- [ ] Descargar HTML Stitch MVP (`get_screen`)
- [ ] Traducir a Astro + CSS vanilla (`cng-stitch-translate`)
- [ ] Scaffold `api/` FastAPI + Docker
- [ ] Probar LAN móvil ↔ laptop
- [ ] `npm run workflow:release` (UI estática)

## 10. Referencias

- Product Pack: `brief/docs/00-INDEX.md`
- Stitch aprobado: `brief/STITCH.md`
- UI/UX tokens: `brief/docs/03-UI-UX.md`
- API contrato: `brief/docs/05-BACKEND.md`
