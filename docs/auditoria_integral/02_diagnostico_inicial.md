# Diagnóstico inicial

Repositorio `CLASE_TALLER_` · versión auditada `c723af2da5` · 2026-12-27 · auditoría hecha con IA (Claude), sin revisión de otra persona.

Describe el repositorio **antes** de las correcciones. Las líneas corresponden a la versión auditada.

| Gravedad | Hallazgos |
|---|---|
| Crítica | 0 |
| Alta | 0 |
| Media | 4 |
| Baja | 5 |

| Id | Gravedad | Tipo | Problema | Estado |
|---|---|---|---|---|
| COH-01 | Media | Error comprobado | El perceptrón decía aprender y a veces dejaba puntos mal separados | Corregido |
| COH-02 | Media | Error comprobado | En sala, el Detective acusaba de fallar en las frases verdaderas | Corregido |
| COH-03 | Media | Error comprobado | La charla y el taller daban colores distintos a la misma tarea | Corregido |
| COH-09 | Media | Riesgo potencial | Un ejemplo atribuye un plazo de 3 días hábiles a la Ley 21.719 | Pendiente |
| COH-04 | Baja | Error comprobado | Los textos del taller de personas nombraban partes que ya no están | Corregido |
| COH-05 | Baja | Error comprobado | Con el almacenamiento del navegador bloqueado, la web quedaba en blanco | Corregido |
| COH-06 | Baja | Error comprobado | La red neuronal nunca mostraba «Completado», y el lint fallaba | Corregido |
| COH-07 | Baja | Error comprobado | El programa impreso enlazaba a una copia antigua de la web | Corregido |
| COH-08 | Baja | Error comprobado | La copia antigua de la web sigue publicada | Pendiente |

## COH-01. El perceptrón decía aprender y a veces dejaba puntos mal separados

- **Gravedad:** Media
- **Tipo:** Error comprobado
- **Certeza:** alta
- **Componentes:** Perceptron

**Problema.** La regla de aprendizaje cambiaba también el peso de y, que la pantalla dibuja y cuenta siempre como 1.

**Por qué es incoherente.** El comentario del componente y CLAUDE.md dicen que ese peso está fijo en 1.

**Consecuencias.** En 726 de 1.681 posiciones de los deslizadores, el botón terminaba sin separar los colores, contra lo que promete el texto.

**Solución.** La regla ya no toca ese peso.

**Evidencia.**

`taller-ia/src/components/Perceptron.jsx:4`

````text
// w2 = 1 fijo internamente, el usuario solo mueve w (w1) y b.
````

`taller-ia/src/components/Perceptron.jsx:129`

````text
cw2 += tasa * p.label * p.y
````

## COH-02. En sala, el Detective acusaba de fallar en las frases verdaderas

- **Gravedad:** Media
- **Tipo:** Error comprobado
- **Certeza:** alta
- **Componentes:** Detective

**Problema.** Proyectado, el primer clic sirve para poder revelar, pero el marcador lo contaba como voto.

**Por qué es incoherente.** El guion explica que los dos clics son la forma de avanzar, no una respuesta.

**Consecuencias.** Al terminar siempre decía «Marcaste 5 frases verdaderas como falsa».

**Solución.** En sala se muestra sólo cuántas eran inventadas. Fuera de la sala no cambia.

**Evidencia.**

`taller-ia/src/components/Detective.jsx:17`

````text
// Primer clic marca, segundo revela: el ritmo lo lleva quien conduce.
````

`taller-ia/src/components/Detective.jsx:31`

````text
const falsosPositivos = detective.frases.filter((f, i) => !f.falsa && marcadas[i]).length
````

## COH-03. La charla y el taller daban colores distintos a la misma tarea

- **Gravedad:** Media
- **Tipo:** Error comprobado
- **Certeza:** alta
- **Componentes:** contenidoPersonal2

**Problema.** La charla ponía en verde comparar textos; el taller, comparar reglamentos en ámbar.

**Por qué es incoherente.** La charla declara llevar las mismas conclusiones que el taller, y VALIDAR-CONTENIDO-LEGAL.md trata esa tarea como ámbar.

**Consecuencias.** Dos salas de la misma gerencia recibían criterios opuestos.

**Solución.** La charla dice ámbar, como el taller.

**Evidencia.**

`taller-ia/src/data/contenidoPersonal2.js:567`

````text
'Resumir, redactar borradores, comparar textos. La IA puede hacerlo y usted lo ' +
````

`taller-ia/src/data/contenidoPersonal.js:1170`

````text
texto: 'Comparar dos versiones de un reglamento interno y listar las diferencias.',
````

## COH-09. Un ejemplo atribuye un plazo de 3 días hábiles a la Ley 21.719

- **Gravedad:** Media
- **Tipo:** Riesgo potencial
- **Certeza:** alta
- **Componentes:** contenidoPersonal

**Problema.** En el ejercicio de privacidad, la frase dice que esa ley fija el plazo de la licencia.

**Por qué es incoherente.** El resto del taller habla de la Ley 21.719 sólo como ley de datos personales, y esta frase no figura en la lista de validación.

**Consecuencias.** En un taller sobre datos inventados, alguien puede notarlo.

**Solución.** Validar la frase o cambiar la norma citada.

**Evidencia.**

`taller-ia/src/data/contenidoPersonal.js:713`

````text
{ t: '3 días hábiles', rol: 'senuelo', tipo: 'Plazo (no identifica a nadie)' },
````

`taller-ia/src/data/contenidoPersonal.js:715`

````text
{ t: 'Ley 21.719', rol: 'senuelo', tipo: 'Norma pública' },
````

## COH-04. Los textos del taller de personas nombraban partes que ya no están

- **Gravedad:** Baja
- **Tipo:** Error comprobado
- **Certeza:** alta
- **Componentes:** contenidoPersonal

**Problema.** Anunciaban una lista que se arma a las once y una explicación para el gremio.

**Por qué es incoherente.** Ese taller ya no tiene la sección de fricciones, y las cuatro audiencias son otras.

**Consecuencias.** Quien expone promete algo que no llega.

**Solución.** Se ajustaron tres frases; la de madurez usa el cierre del guion.

**Evidencia.**

`taller-ia/src/data/contenidoPersonal.js:927`

````text
'un punto de la lista que vamos a armar a las once.',
````

`taller-ia/src/data/contenidoPersonal.js:236`

````text
subtitulo: 'al trabajador, a la jefatura, al gremio, a la Dirección del Trabajo',
````

## COH-05. Con el almacenamiento del navegador bloqueado, la web quedaba en blanco

- **Gravedad:** Baja
- **Tipo:** Error comprobado
- **Certeza:** alta
- **Componentes:** App

**Problema.** Se protegía guardar el tema, pero no leerlo.

**Por qué es incoherente.** El propio código considera ese caso al guardar.

**Consecuencias.** En un equipo con esa política, el taller no se abre.

**Solución.** La lectura también está protegida.

**Evidencia.**

`taller-ia/src/App.jsx:111`

````text
const g = typeof localStorage !== 'undefined' && localStorage.getItem('tema')
````

`taller-ia/src/App.jsx:120`

````text
localStorage.setItem('tema', tema)
````

## COH-06. La red neuronal nunca mostraba «Completado», y el lint fallaba

- **Gravedad:** Baja
- **Tipo:** Error comprobado
- **Certeza:** alta
- **Componentes:** RedNeuronal

**Problema.** El aviso final se cancelaba al terminar la animación. En el mismo componente estaba el único error de lint.

**Por qué es incoherente.** El componente tiene escrito el mensaje de término.

**Consecuencias.** La pantalla quedaba en el último paso y `npm run lint` siempre salía en rojo.

**Solución.** El cierre ocurre dentro del temporizador, y el arranque, en el botón.

**Evidencia.**

`taller-ia/src/components/RedNeuronal.jsx:60`

````text
tid = setTimeout(() => { setActiva(-1); setPaso(-1) }, 1200)
````

`taller-ia/src/components/RedNeuronal.jsx:76`

````text
? '✅ Completado — pulsa para repetir la animación.'
````

## COH-07. El programa impreso enlazaba a una copia antigua de la web

- **Gravedad:** Baja
- **Tipo:** Error comprobado
- **Certeza:** alta
- **Componentes:** programa, README, workflow, vite.config.js

**Problema.** El PDF y su fuente citaban la dirección de la organización anterior.

**Por qué es incoherente.** Las dos direcciones responden, con versiones distintas: la antigua es del 31 de agosto de 2026 y la vigente, del 10 de noviembre.

**Consecuencias.** Quien sigue el enlace del programa ve una versión vieja.

**Solución.** Se cambió la dirección y se generó de nuevo el PDF.

**Evidencia.**

`programa-jornada-fuente.html:98`

````text
<p class="pie">UIA · CONAF · 2026 — Material del taller: https://sud-austral.github.io/CLASE_TALLER_/</p>
````

`README.md:27`

````text
(`sud-austral.github.io/CLASE_TALLER_/`). Cuál responde hoy, tras el paso a SERNAFOR, no se comprobó.
````

## COH-08. La copia antigua de la web sigue publicada

- **Gravedad:** Baja
- **Tipo:** Error comprobado
- **Certeza:** alta
- **Componentes:** publicación

**Problema.** La dirección anterior sirve todavía la versión de agosto.

**Por qué es incoherente.** Los cambios nuevos sólo llegan a la dirección vigente.

**Consecuencias.** Hay dos versiones públicas del mismo taller.

**Solución.** Retirarla o redirigirla.

**Evidencia.**

`.github/workflows/deploy.yml:4`

````text
# en cada push a main. La web queda en https://sud-austral.github.io/CLASE_TALLER_/
````
