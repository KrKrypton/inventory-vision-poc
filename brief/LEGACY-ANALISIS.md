# Análisis del producto — Inventario PoC

> **Ruta:** `CNG-proyectos/inventario-poc`  
> **Legacy:** ninguno — nació directamente en la fábrica CNG.

## Qué es (interpretación)

**PoC Organizador de Inventario** es una **prueba de concepto de visión artificial** para una bodega de persianas y cortinas. Usa la cámara del móvil (o laptop en red local) para **detectar, clasificar y contar** accesorios en tiempo casi real, con exportación JSON.

Alcance deliberadamente acotado: sin banda transportadora ni actuadores.

## Usuario objetivo

- Operario de bodega que hace inventario físico.
- Cliente industrial que evalúa automatización con CV.
- Demo en sitio vía Docker en red local.

## Flujo principal

1. UI Astro abre cámara en el navegador móvil.
2. Frames se envían a API **FastAPI + YOLOv8 Nano** en Docker.
3. API devuelve detecciones y conteos.
4. Usuario exporta resultado JSON.

## Funcionalidades

| Implementado (MVP) | Fuera de alcance |
|--------------------|------------------|
| Detección y conteo en vivo | Banda transportadora |
| Export JSON | Tolvas / actuadores |
| Docker compose | Producción cloud |

## Stack técnico

- Astro 6 + JS vanilla (front)
- FastAPI + YOLOv8 (back, Docker)

## Problema de negocio que resuelve

Reduce **errores y tiempo** en inventarios manuales de piezas pequeñas repetitivas en bodega, validando si CV es viable antes de invertir en automatización física.

## Relación con legacy IA

Conceptualmente cercano a `IA/MediapipeHands` (visión) pero dominio distinto (objetos de bodega vs mano). No compartir código sin abstracción clara.
