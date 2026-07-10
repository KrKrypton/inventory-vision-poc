---
doc: product-pack
tipo: prd
proyecto_slug: inventario-poc
estado: borrador
---

# 01 - PRD: PoC Organizador de Inventario

## 1. Qué se construye

Una Prueba de Concepto (PoC) ágil basada en visión artificial para la detección, clasificación y conteo en vivo de accesorios de persianas y cortinas (soportes, tapones, tornillería).

## 2. Usuarios

| Rol | Necesidad |
|-----|-----------|
| **Operario de bodega** | Apuntar la cámara, ver validación en pantalla, confirmar conteo |
| **Auditor / sistema de información** | Recibir JSON estructurado del lote analizado |

## 3. MVP (Alcance de la PoC)

| Incluido | Excluido |
|----------|----------|
| Detección de piezas mezcladas en superficie estática | Automatización electromecánica (banda, actuadores, tolvas) |
| Conteo en tiempo real por categoría | Integración ERP del cliente (solo simulación JSON) |
| Export JSON simétrico al consumidor futuro | Entrenamiento de modelo en producción continua |

## 4. Requisitos funcionales

| ID | Requisito |
|----|-----------|
| RF-01 | Captura desde cámara trasera del dispositivo móvil (`getUserMedia`) |
| RF-02 | UI web que superponga bounding boxes sobre imagen/video |
| RF-03 | Envío de frame al backend de inferencia en LAN |
| RF-04 | HUD con conteo agregado por categoría, actualizado tras cada análisis |
| RF-05 | Acción «Sincronizar lote» que muestra/exporta JSON de salida |
| RF-06 | Health check del servicio de inferencia antes de demo |

## 5. KPIs de éxito (PoC)

| KPI | Meta |
|-----|------|
| Demo en bodega sin dependencia de internet | 100% operación LAN |
| Latencia frame → resultado visible | < 3 s en laptop CPU |
| JSON válido según contrato `05-BACKEND.md` | Schema aprobado por cliente |

## 6. Fuera de alcance (Fase mecánica posterior)

Banda transportadora, iluminación industrial fija, tolva vibratoria, PLC y actuadores.
