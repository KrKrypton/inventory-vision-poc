# Stitch — PoC Inventario (Viewfinder IA)

> **Stitch ✅ APROBADO** — 2026-06-16 (usuario)  
> Pipeline: Product Pack ✅ → **Stitch ✅** → Blueprint → ATOMIC

## Proyecto Stitch

| Campo | Valor |
|-------|--------|
| **Título** | PoC Inventario — Viewfinder IA |
| **Project ID** | `1725340430122903566` |
| **URL** | [stitch.withgoogle.com](https://stitch.withgoogle.com) |

## Design system (v2 — campo realista)

| Campo | Valor |
|-------|--------|
| **Nombre** | Inventario Campo — Realista |
| **Asset ID** | `assets/4618764707557563621` |
| **Modo** | LIGHT · DM Sans · acento `#2563EB` |
| **Fondo** | `#F5F5F4` · tarjetas blancas · bordes `#E5E7EB` |

## Pantallas aprobadas — título «(Realista)»

> Aprobación explícita del usuario: las **5 pantallas** cuyo título en Stitch incluye «(Realista)».

| # | Pantalla (Stitch UI) | Screen ID | Implementación |
|---|----------------------|-----------|----------------|
| 1 | **Conteo en Bodega (Realista)** | `626b6855e32f40a1bc519ca2416b0435` | **MVP** — ruta `/` |
| 2 | **Resultado de Sincronización (Realista)** | `74f9b172d99f40f9b1e776427d299c3b` | **MVP** — modal overlay |
| 3 | **Historial de Lotes (Realista)** | `438aecd5bf03423dac53cf5c55a83ea3` | Fase 2 — referencia diseño |
| 4 | **Configuración de Sensor (Realista)** | `1de4d162f2144116a262afa8adefc127` | Fase 2 — referencia diseño |
| 5 | **Analítica de Bodega (Realista)** | `22e8fd8e523f40ea9ad4263bf027ec5f` | Fase 2 — referencia diseño |

Asset foto bodega (referencia viewfinder): `d0f13a9c0ef24ef189c0e5516fe90f8d`

## Descartadas (estética HUD oscura / futurista)

| Pantalla | Screen ID |
|----------|-----------|
| Viewfinder HUD PoC | `adc3eb97448245a2b967978600abbd31` |
| Resultado de Sincronización JSON (HUD) | `0242b1fd73e7417e890de37eb8b09fab` |
| Dashboard Viewfinder Móvil (HUD) | `4a6fcae6620b44cd9c7ed628586f31e1` |
| Pantallas desktop analíticas / config | varios — fuera MVP |

## Siguiente fase

1. ~~Validación Stitch~~ ✅
2. ~~Blueprint~~ ✅
3. ~~Implementación MVP~~ ✅ (`src/` + `api/`)
4. Demo LAN: `npm run dev` + `npm run api:up` (Docker)

## Comandos agente

```
get_screen name=projects/1725340430122903566/screens/626b6855e32f40a1bc519ca2416b0435
get_screen name=projects/1725340430122903566/screens/74f9b172d99f40f9b1e776427d299c3b
```

## Proyecto Astro

`proyectos/inventario-poc/`
