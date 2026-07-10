# Estructura CNG — este producto

Jerarquía completa: ver motor `docs/CNG-PROJECT-STRUCTURE.md`.

## Reglas rápidas

| Carpeta | Rol |
|---------|-----|
| `brief/` | Brief + product pack — leer antes de codificar |
| `scripts/` | Tooling (motor-run, postbuild) — **no** JS del sitio |
| `src/pages/` | Rutas Astro |
| `src/components/sections/` | Solo bloques propios del cliente |
| `src/scripts/` | JS vanilla del frontend |
| `src/styles/` | tokens + global del proyecto |

**Componentes marketing/dashboard:** importar desde `@cng/ui`, no copiar.

```astro
import Hero from '@cng/ui/components/marketing/Hero.astro';
import Section from '@cng/ui/components/sections/InventarioHero.astro'; // ❌ ejemplo local — solo en sections/
```

Validar: `npm run workflow:structure check <slug>` (desde `Main/`).
