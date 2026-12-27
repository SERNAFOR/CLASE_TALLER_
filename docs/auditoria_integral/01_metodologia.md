# Metodología

Repositorio `CLASE_TALLER_` · versión auditada `c723af2da5` · 2026-12-27 · auditoría hecha con IA (Claude), sin revisión de otra persona.

Se adaptó a código el método de `analisis_leyes`, que comprueba citas entre normas.

| En `analisis_leyes` | En esta auditoría |
|---|---|
| Cada cita se registra con su posición exacta | Cada referencia (import, ruta, variable, llamada a la API) se registra con archivo y línea |
| Lean comprueba que el destino existe en el corpus | Un programa comprueba que el destino existe en el repositorio |
| Los estados mecánicos no son conclusiones jurídicas | Una alerta del programa no es un hallazgo |
| Se lee origen y destino: se confirma o se descarta | Igual, y además se busca lo que el programa no ve: reglas, contratos y datos que se contradicen |
| La evidencia es literal o el informe no se publica | Igual: se comparó cada evidencia con el archivo de la versión auditada |

No se replicó el motor Lean: sus demostraciones son sobre coordenadas de artículos y no aportan sobre código.

## Alertas del programa

0 alertas. Son puntos por leer, no errores.


## Qué se revisó

- taller-ia/src: componentes, App, rutas y los tres contenidos, leídos completos
- Workflow de publicación, README, CLAUDE.md y VALIDAR-CONTENIDO-LEGAL.md
- Fuentes del programa y de la primera parte del guion
- Presentaciones: sólo una búsqueda automática de datos personales, sin resultados

## Qué no se revisó

- Exactitud legal de los contenidos: la valida el área jurídica
- Resto del guion, guías y tarjetas, y los estilos CSS: no se leyeron línea a línea
- Contenido de las presentaciones y de la ley en PDF

## Alertas descartadas

Ninguna.
