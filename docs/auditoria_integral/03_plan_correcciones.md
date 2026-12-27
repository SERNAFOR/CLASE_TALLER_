# Plan de correcciones y resultado

Repositorio `CLASE_TALLER_` · versión auditada `c723af2da5` · 2026-12-27 · auditoría hecha con IA (Claude), sin revisión de otra persona.

## Orden y resultado

| Orden | Id | Depende de | Cómo se valida | Resultado |
|---|---|---|---|---|
| 1 | COH-01 | — | Simular las 1.681 posiciones y pulsar el botón en el navegador con los dos deslizadores en -1 | Corregido. Antes 26 de 28 aciertos; ahora «¡Separados!». En la simulación, 0 posiciones sin separar. |
| 2 | COH-02 | — | Recorrer las 8 frases en `?taller=personal&s=detective` | Corregido. Ahora dice «De las 8 frases, 3 eran inventadas». |
| 3 | COH-03 | — | Abrir `?taller=personal2&s=termometro` | Corregido. La tarjeta ámbar incluye comparar reglamentos. |
| 4 | COH-04 | — | Buscar las frases y compilar | Corregido. Ya no aparecen; la web compila. |
| 5 | COH-05 | — | Abrir la web con el almacenamiento bloqueado | Corregido. Antes, página vacía; ahora se ve. |
| 6 | COH-06 | — | Pulsar el botón y esperar cinco segundos; `npm run lint` | Corregido. Aparece «Completado» y el lint queda sin errores. |
| 7 | COH-07 | — | Comparar el PDF nuevo con el anterior, a la vista | Corregido. Son iguales salvo la dirección. |
| 8 | COH-08 | — | Abrir las dos direcciones | Pendiente.  |
| 9 | COH-09 | — | Contrastar con el texto oficial | Pendiente.  |

## Efectos secundarios posibles

- **COH-03:** Si la gerencia decide que es verde, hay que cambiar los dos archivos.
- **COH-07:** Los programas ya impresos siguen apuntando a la copia antigua.

## Pendientes

- **COH-09** (media): Lo decide quien valide el contenido legal.
- **COH-08** (baja): Se hace en el repositorio de la otra organización.

## Pruebas ejecutadas

| Comando | Antes | Después |
|---|---|---|
| `npm run lint` | 1 error | sin errores |
| `npm run build` | compila | compila |
| `recorrido en Chrome sin interfaz` | 4 pantallas con el defecto | las 4 correctas |
