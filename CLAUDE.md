# CLASE_TALLER_ — Taller de Inteligencia Artificial (CONAF / UIA)

Web en **React (Vite)** para apoyar un taller de IA dirigido a funcionarios de CONAF.
Público: funcionarios públicos **no técnicos**. Todo debe ser intuitivo, visual y en
español, sin matemática expuesta. La IA se presenta como **apoyo, no reemplazo**.

## Cómo levantar la app

La app ya existe en `taller-ia/` (React 19 + Vite 8, JavaScript, sin router ni backend):

```bash
cd taller-ia
npm ci
npm run dev      # http://localhost:5173/CLASE_TALLER_/
npm run build    # sale a taller-ia/dist
npm run lint
```

No hay pruebas automáticas.

## Estructura

- `taller-ia/src/data/` — el contenido. Son **tres talleres** que viajan en el mismo bundle: `contenido.js` (general, `conaf`),
  `contenidoPersonal.js` (Gerencia de Desarrollo de las Personas, `/personal`) y `contenidoPersonal2.js` (la misma jornada como charla,
  `/personal2`). `talleres.js` los registra y `ruta.js` elige cuál mostrar según la ruta, el hash o `?taller=`.
- `taller-ia/src/components/` — un componente por ejercicio interactivo. Los tres contenidos deben exportar los mismos nombres:
  `talleres.js` avisa en la consola de desarrollo si falta alguno.
- `?proyeccion` agranda la vista para la sala; `?web` la desactiva en los talleres que son presentación.
- `*-fuente.html` y los PDF de la raíz: material impreso. `VALIDAR-CONTENIDO-LEGAL.md`: lo que hay que confirmar antes de dictar el taller.

## Publicación

Cada push a `main` compila y publica en GitHub Pages (`.github/workflows/deploy.yml`): **todo lo que entra a `main` queda publicado**.
`base` de `vite.config.js` es `/CLASE_TALLER_/`, el nombre del repositorio; si este se renombra, cambia también ahí y en el workflow.

## Líneas del taller (extraídas del material UIA / PPT)

1. **Qué es la IA** — desmitificar: "asistente ultrarrápido que predice", no ciencia ficción.
2. **Prompting** — la habilidad clave: rol + cantidad + foco + formato. Vago vs. preciso.
3. **Herramientas** — ChatGPT, Claude, Gemini (CONAF tiene licencia Gemini Pro), Gamma.
4. **Riesgos** — alucinaciones, privacidad (no subir RUT/datos sensibles), responsabilidad humana final.
5. **IA aplicada a CONAF** — permisos sectoriales, RAG normativo (~1.500 docs con citas).
6. **Gobernanza de datos** — PMG-MEI, madurez "básico", roles y políticas.
7. **Formación / gestión del cambio** — niveles básico/intermedio/avanzado.

## Ejercicio web: EL PERCEPTRÓN (versión "visual de juguete")

Implementado en `taller-ia/src/components/Perceptron.jsx`.

> Objetivo pedagógico: que un funcionario **no técnico** entienda en 2 minutos que una
> "neurona artificial" es solo una **línea que separa dos grupos**, y que "aprender" es
> **mover esa línea**. Cero fórmulas a la vista.

**Mecánica:**
- Un plano 2D con puntos de dos colores (🔵 / 🔴).
- Dos sliders: **peso `w`** (inclina la recta) y **sesgo `b`** (la desplaza); `w2` está fijo en 1. Al moverlos, la **frontera de decisión**
  (la recta) se mueve EN VIVO.
- Contador de "aciertos" para que el usuario, jugando, intente separar bien los colores.
- Botón **"Aplicar regla de aprendizaje"** que ejecuta el algoritmo del perceptrón y mueve la línea
  hasta separar las clases (muestra que la máquina hace lo mismo que el usuario hacía a mano).
- Mensaje final: *"Esto es una neurona. Tu cerebro tiene 86 mil millones. La IA, miles de millones de estas."*

**Reglas de implementación:**
- Render con `<canvas>`; se recalcula la recta `w·x + y + b = 0` en cada cambio.
- Sin librerías de ML: el perceptrón se implementa a mano (~20 líneas).
- Textos en español, tono cercano, orientado a CONAF.
- IMPORTANTE (regla del usuario): verificar el resultado **renderizando y mirando** la web,
  no solo confirmando que el código compila.

### 10 ideas/ejemplos de ejercicios de perceptrón (ideas; la app trae solo el de puntos azules y rojos)

1. **¿Aprobar o fiscalizar?** — 2 ejes: superficie (ha) y pendiente (%). El perceptrón
   traza la línea entre predios que se aprueban y los que requieren inspección. (Caso CONAF.)
2. **Manzana 🍎 vs. naranja 🍊** — ejes: tamaño y rugosidad. Clásico, muy intuitivo para abrir.
3. **¿Lluvia hoy?** — ejes: humedad y nubosidad. "Sí llueve / No llueve". Cotidiano.
4. **Riesgo de incendio forestal** — ejes: temperatura y humedad. 🟢 bajo / 🔴 alto. Muy CONAF.
5. **Correo: spam vs. legítimo** — ejes: nº de signos "!" y nº de links. Conecta con IA real.
6. **Aprobar crédito** — ejes: ingreso y deuda. Muestra IA en decisiones administrativas.
7. **¿El árbol está sano?** — ejes: nº hojas secas y color del tronco. Temático forestal.
8. **Compuerta lógica AND/OR** — clásico didáctico: muestra qué SÍ puede aprender un perceptrón.
9. **El límite del perceptrón (XOR)** — con XOR la línea NUNCA separa: demuestra por qué se
   necesitan redes neuronales (gran "momento aha" para cerrar el taller).
10. **Gato 🐱 vs. perro 🐶 (juguete)** — ejes: tamaño y "ruido" (ladrido/maullido). Cierre divertido.
