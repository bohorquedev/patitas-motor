# Bitácora

## MiniReto 1: El nodo

### Diagrama de nodos y flechas

```
cabeza
  |
  v
+---------------------+     +---------------------+     +---------------------+
| dato: Vacunación    |     | dato: Control de    |     | dato: Limpieza      |
|       anual         |     |       peso          |     |       dental        |
| 02/02 Dra. Ríos     |     | 15/03 Dr. Gómez     |     | 20/05 Dra. Ríos     |
| $85.000             |     | $40.000             |     | $150.000            |
| siguiente ----------+---->| siguiente ----------+---->| siguiente: null     |
+---------------------+     +---------------------+     +---------------------+
```

### Enlace perdido a propósito

Se asigna `null` al `siguiente` del primer nodo:

```
cabeza
  |
  v
+---------------------+
| dato: Vacunación    |
| siguiente: null     |
+---------------------+

+---------------------+     +---------------------+
| Control de peso     |---->| Limpieza dental     |
+---------------------+     +---------------------+
(nadie los apunta desde cabeza)
```

Qué ocurre: el recorrido imprime solo la vacunación y el costo total da $85.000 en lugar de $275.000.

Por qué: el ciclo `while (actual !== null)` avanza con `actual = actual.siguiente`. Al ser `null` el siguiente del primer nodo, `actual` pasa a ser `null` después de la primera vuelta y el ciclo termina. Los otros dos nodos siguen existiendo en memoria, pero ya no hay ninguna referencia que llegue hasta ellos desde la cabeza, así que el recorrido no puede alcanzarlos.
