---
doc: product-pack
tipo: ui-ux
proyecto_slug: inventario-poc
estado: borrador
---

# 03 - UI/UX: Interfaz de la PoC

## 1. Enfoque

Diseño **utilitario de campo**: app móvil de bodega, legible con luz fluorescente o daylight. Precisión visible (boxes + conteo), sin estética comercial ni futurista/terminal.

**Referencia Stitch:** Proyecto **PoC Inventario — Viewfinder IA** (`1725340430122903566`) — ver `brief/STITCH.md`. Pantallas oficiales: `626b6855…` (viewfinder) y `74f9b172…` (modal JSON).

## 2. Tokens (Stitch v2 — campo realista)

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-bg` | `#F5F5F4` | Fondo app / chrome |
| `--color-surface` | `#FFFFFF` | Tarjetas, barra superior |
| `--color-border` | `#E5E7EB` | Bordes tarjetas y tablas |
| `--color-text` | `#1F2937` | Texto principal |
| `--color-text-muted` | `#6B7280` | Labels, subtítulos |
| `--color-accent` | `#2563EB` | CTAs primarios |
| `--color-ok` | `#16A34A` | En línea / confianza alta |
| `--color-warn` | `#D97706` | Confianza media |
| `--color-code-bg` | `#F3F4F6` | Bloque JSON (modal) |
| `--bbox-cat-a` | `#EF4444` | Categoría A |
| `--bbox-cat-b` | `#2563EB` | Categoría B |
| `--bbox-cat-c` | `#D97706` | Categoría C |

## 3. Pantallas

### Aprobadas en Stitch (5 × «Realista»)

| Pantalla Stitch | Screen ID | Código PoC |
|-----------------|-----------|------------|
| Conteo en Bodega (Realista) | `626b6855…` | **MVP** `/` |
| Resultado de Sincronización (Realista) | `74f9b172…` | **MVP** overlay |
| Historial de Lotes (Realista) | `438aecd5…` | Fase 2 |
| Configuración de Sensor (Realista) | `1de4d162…` | Fase 2 |
| Analítica de Bodega (Realista) | `22e8fd8e…` | Fase 2 |

### MVP (implementar)

| Pantalla | Ruta | Contenido |
|----------|------|-----------|
| **Viewfinder** | `/` | Feed cámara + tarjeta conteo + overlay canvas |
| **Modal JSON** | overlay | Resultado «Sincronizar lote» (JSON + copiar) |

## 4. Componentes UI

- **Video / canvas stack:** `<video>` oculto o visible + `<canvas>` superpuesto para boxes.
- **Tarjeta conteo:** tabla superior en tarjeta blanca — columnas Pieza | Cantidad.
- **Barra acciones:** «Analizar foto» · «Sincronizar lote» · badge «En línea» (verde).
- **Etiquetas detección:** clase + confianza junto a cada box (ej. `Soporte_A 89%`).

## 5. Interacciones

| Acción | Comportamiento |
|--------|----------------|
| Inicio | Solicitar permiso cámara trasera |
| Analizar | Capturar frame → `POST /predict` → dibujar boxes → actualizar HUD |
| Sincronizar lote | Mostrar JSON acumulado; simular envío al sistema cliente |
| Error red | Toast/banner «Sin conexión con inferencia» |

## 6. Accesibilidad y responsive

- Touch targets ≥ 44px en botones de acción.
- Layout mobile-first (320px+); HUD colapsable en pantallas estrechas.
- Contraste WCAG AA en texto sobre fondo claro (modo bodega).

## 7. Prohibido en UI PoC

Estética futurista/terminal/HUD oscuro/neón, landing corporativa, navegación multi-página, dashboards analíticos, KPIs de negocio, animaciones decorativas que retrasen inferencia.
