# taller-ia

La web del taller de IA: React 19 + Vite 8, en JavaScript, sin backend ni variables de entorno.

```bash
npm ci
npm run dev      # http://localhost:5173/CLASE_TALLER_/
npm run build    # compila a dist/
npm run lint
npm run preview  # sirve lo compilado
```

| Ruta | Taller | Contenido |
|---|---|---|
| `/CLASE_TALLER_/` | general | `src/data/contenido.js` |
| `/CLASE_TALLER_/personal` | Gerencia de Desarrollo de las Personas | `src/data/contenidoPersonal.js` |
| `/CLASE_TALLER_/personal2` | la misma jornada como charla | `src/data/contenidoPersonal2.js` |

También se elige con `?taller=personal` o `#personal`. `?proyeccion` agranda la vista para proyectar y `?web` la vuelve a tamaño normal.

Se publica en GitHub Pages con cada push a `main` (`.github/workflows/deploy.yml`). Más detalle en [`../CLAUDE.md`](../CLAUDE.md).
