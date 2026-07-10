---
producto: PoC Organizador de Inventario
tipo: web
cliente: Bodega persianas/cortinas (PoC)
estado: implementado-mvp
---

# PoC Organizador de Inventario

Prueba de concepto con visión artificial para detectar, clasificar y contar accesorios de persianas y cortinas en bodega. Demo en sitio vía red local (móvil + laptop con Docker).

**Alcance PoC:** detección, conteo en vivo, export JSON. **Fuera de alcance:** banda transportadora, actuadores, tolvas.

**Stack:** UI Astro 6 + JS vanilla (cámara móvil) · API FastAPI + YOLOv8 Nano en Docker.
