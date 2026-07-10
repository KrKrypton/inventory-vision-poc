---
doc: product-pack
tipo: appflow
proyecto_slug: inventario-poc
estado: borrador
---

# 04 - APPFLOW: Flujo de la Demo

## Flujo principal (operario)

```mermaid
flowchart TD
  A[Abrir web en móvil] --> B[Permiso cámara]
  B --> C[Apuntar a superficie con piezas]
  C --> D[Presionar Analizar]
  D --> E[POST /predict]
  E --> F{Détections OK?}
  F -->|Sí| G[Dibujar boxes + actualizar HUD]
  F -->|No| H[Mostrar error]
  G --> C
  G --> I[Presionar Sincronizar lote]
  I --> J[Mostrar JSON export]
```

## Pasos detallados

1. **Inicio:** usuario abre `http://<IP_LAPTOP>:4322/` en el móvil (misma WLAN).
2. **Permisos:** la app solicita acceso a cámara trasera (`facingMode: environment`).
3. **Health:** ping `GET /` — si falla, banner de desconexión.
4. **Enfoque:** operario centra piezas en el viewfinder.
5. **Inferencia:** botón «Analizar» → captura frame → `POST /predict` (multipart).
6. **Renderizado:** respuesta con coordenadas → canvas overlay + labels confianza.
7. **Conteo:** HUD suma por categoría (acumulado de la sesión demo).
8. **Cierre:** «Sincronizar lote» → modal con JSON → copiar / simular envío ERP.

## Matriz pantalla × API

| Paso | UI | Endpoint |
|------|-----|----------|
| Boot | index.astro | `GET /` |
| Analizar | canvas + HUD | `POST /predict` |
| Sync | modal JSON | (local, sin POST en PoC) |

## Estados de error

| Estado | UX |
|--------|-----|
| Cámara denegada | Instrucciones para habilitar permiso |
| Timeout inferencia | Reintentar; mensaje latencia |
| 0 detecciones | HUD en cero; hint «reencuadrar piezas» |
