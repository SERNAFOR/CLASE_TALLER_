# CLASE_TALLER_ — Taller de Inteligencia Artificial (CONAF, UIA)

Web y material de apoyo de los talleres de IA que la UIA dicta a funcionarios no técnicos de CONAF.

| Qué | Dónde |
|---|---|
| La web (React + Vite), con tres talleres | [`taller-ia/`](taller-ia/README.md) |
| Material impreso: programa, guía de fricciones, guion y tarjetas (PDF y su fuente `*-fuente.html`) | raíz |
| Presentaciones de apoyo | `MATERIAL_UIA/`, `ppt/` |
| Ley 20.283, usada en un ejercicio | `leyes/` |
| Lo que hay que confirmar antes de dictar el taller de personas | [`VALIDAR-CONTENIDO-LEGAL.md`](VALIDAR-CONTENIDO-LEGAL.md) |
| Guía para asistentes de IA | [`CLAUDE.md`](CLAUDE.md) |

## Ejecutar

```bash
cd taller-ia
npm ci
npm run dev      # http://localhost:5173/CLASE_TALLER_/
```

## Publicar

Un push a `main` compila la web y la publica en GitHub Pages (`.github/workflows/deploy.yml`). No hay ambiente de pruebas.

Los comentarios del workflow y de `vite.config.js` citan la dirección de la organización anterior
(`sud-austral.github.io/CLASE_TALLER_/`). Cuál responde hoy, tras el paso a SERNAFOR, no se comprobó.
