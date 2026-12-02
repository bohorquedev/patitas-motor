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


## MiniReto 2: Lista enlazada con cabeza y cola

### Dibujos previos: qué referencias cambian

Notación: `cabeza` y `cola` son referencias de la lista; `[X|→]` es un nodo con su dato y su `siguiente`.

**Caso 1. agregarAlFinal(A) en lista vacía**

```
Antes:    cabeza → null      cola → null      tamanio = 0
Después:  cabeza → [A|null]  cola → [A|null]  tamanio = 1
```
Cambian: `cabeza`, `cola` y `tamanio`. Ambas apuntan al mismo nodo.

**Caso 2. agregarAlFinal(B) en lista con un nodo**

```
Antes:    cabeza → [A|null]            cola → [A|null]     tamanio = 1
Después:  cabeza → [A|→] → [B|null]    cola → [B|null]     tamanio = 2
```
Cambian: `cola.siguiente` (pasa a B), `cola` (pasa a B) y `tamanio`. `cabeza` no cambia.

**Caso 3. agregarAlFinal(C) en lista con varios nodos**

```
Antes:    cabeza → [A|→] → [B|null]             cola → [B|null]   tamanio = 2
Después:  cabeza → [A|→] → [B|→] → [C|null]     cola → [C|null]   tamanio = 3
```
Cambian: `cola.siguiente` (pasa a C), `cola` (pasa a C) y `tamanio`. No se recorre nada porque `cola` ya apunta al último nodo.

**Caso 4. agregarAlInicio(A) en lista vacía**

```
Antes:    cabeza → null      cola → null      tamanio = 0
Después:  cabeza → [A|null]  cola → [A|null]  tamanio = 1
```
Cambian: `cabeza`, `cola` y `tamanio`. Igual que el caso 1.

**Caso 5. agregarAlInicio(B) en lista con un nodo**

```
Antes:    cabeza → [A|null]            cola → [A|null]   tamanio = 1
Después:  cabeza → [B|→] → [A|null]    cola → [A|null]   tamanio = 2
```
Cambian: `nuevo.siguiente` (apunta a la antigua cabeza), `cabeza` (pasa a B) y `tamanio`. `cola` no cambia.

**Caso 6. agregarAlInicio(C) en lista con varios nodos**

```
Antes:    cabeza → [B|→] → [A|null]             cola → [A|null]   tamanio = 2
Después:  cabeza → [C|→] → [B|→] → [A|null]     cola → [A|null]   tamanio = 3
```
Cambian: `nuevo.siguiente`, `cabeza` y `tamanio`. `cola` no cambia.

### Complejidad de cada método

| Método | Complejidad | Justificación |
|---|---|---|
| agregarAlFinal(dato) | O(1) | Usa la referencia `cola`; no hay ciclos |
| agregarAlInicio(dato) | O(1) | Usa la referencia `cabeza`; no hay ciclos |
| recorrer(callback) | O(n) | Visita cada uno de los n nodos una vez |
| aArreglo() | O(n) | Usa recorrer y agrega cada dato al arreglo |
| estaVacia() | O(1) | Compara `cabeza` con `null` |
| obtenerTamanio() | O(1) | Devuelve la propiedad `tamanio` |


## Punto de partida v0.1: RegistroClinico

El texto describe el punto de partida del Día 2 como "clases Nodo, ListaEnlazada y RegistroClinico, con los historiales de tres mascotas y su reporte", y los retos siguientes usan buscar, insertar en medio y eliminar. Esta parte los deja listos antes del MiniReto 3.

### Dibujos de eliminar(condicion) antes de programar

```
Eliminar la cabeza (A):     cabeza → [A|→] → [B|→] → [C|null]
                            cabeza = A.siguiente  →  cabeza → [B|→] → [C|null]

Eliminar del medio (B):     [A|→] → [B|→] → [C|null]
                            A.siguiente = B.siguiente  →  [A|→] → [C|null]

Eliminar la cola (C):       [A|→] → [B|→] → [C|null]   cola → C
                            B.siguiente = null; cola = B

Eliminar el único nodo:     cabeza → [A|null]   cola → [A|null]
                            cabeza = null; cola = null
```

`eliminar` devuelve `{ dato, posicion }` para poder volver a insertar el dato en su sitio, o `null` si no hay coincidencia.

Los historiales de Toby y Mía no venían en el archivo de datos, así que se agregaron datos de ejemplo en `src/db.js` junto a los de Lola.


## MiniReto 3: Cola de turnos

### Dibujo del estado de la cola

Se encolan Lola, Toby y Mía, y luego se desencola una vez.

```
Cola vacía:
frente → null     final → null     cantidad = 0

encolar(Lola):
frente → [Lola|null]     final → [Lola|null]     cantidad = 1

encolar(Toby):
frente → [Lola|→] → [Toby|null]     final → [Toby|null]     cantidad = 2

encolar(Mía):
frente → [Lola|→] → [Toby|→] → [Mía|null]     final → [Mía|null]     cantidad = 3

desencolar()  (devuelve Lola):
frente → [Toby|→] → [Mía|null]     final → [Mía|null]     cantidad = 2
```

Si se desencolara hasta vaciarla, al sacar el último nodo `frente` pasa a `null` y por eso `final` también se pone en `null`. Sin esa corrección, `final` seguiría apuntando a un nodo ya extraído y el siguiente `encolar` enlazaría el nuevo turno a un nodo que no pertenece a la cola.

### Cola de nodos frente a arreglo con push y shift

Se midió con `console.time` encolar y desencolar 100.000 turnos (Node v22, tres corridas):

| Operación | Tiempo medido |
|---|---|
| Cola: encolar 100.000 | 14,7 a 34,7 ms |
| Cola: desencolar 100.000 | 3,8 a 6,5 ms |
| Arreglo: push 100.000 | 3,3 a 5,1 ms |
| Arreglo: shift 100.000 | 805 a 838 ms |

Resultado: sacar del frente con `shift` fue unas 150 a 200 veces más lento que `desencolar`, mientras que `push` y `encolar` quedaron en el mismo orden de magnitud.

Explicación:
- `desencolar` es O(1): solo mueve la referencia `frente` al siguiente nodo.
- `shift` es O(n): al quitar el primer elemento, el arreglo tiene que reacomodar los demás elementos una posición. Con 100.000 elementos, repetirlo 100.000 veces da del orden de n² movimientos.
- `encolar` y `push` son O(1) (`push` de forma amortizada). El `push` salió algo más rápido porque crear un objeto `Nodo` por turno tiene un costo propio, pero no crece con el tamaño de la cola.
- Para la recepción, donde los turnos salen siempre por el frente, la cola de nodos es la estructura adecuada.


## MiniReto 4: Pila y editor con deshacer y rehacer

### Decisión: pila de nodos o arreglo

La `Pila` se implementó con nodos (reutiliza `Nodo`), con `tope` como única referencia.
- Con nodos, `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` son O(1) siempre, porque solo se mueve la referencia `tope`.
- Con un arreglo, `push` y `pop` también son O(1), pero `push` lo es de forma amortizada: cuando el arreglo se llena, hay que copiarlo a uno más grande.
- Se eligió nodos para mantener el mismo enfoque que `Cola` y `ListaEnlazada` y no depender de ese redimensionamiento oculto.

### Qué se guarda en cada acción

Cada acción es un objeto con tres cosas: `descripcion`, `revertir` (cómo deshacerla) y `reaplicar` (cómo volver a hacerla).

| Acción | revertir | reaplicar |
|---|---|---|
| agregar(mascota, atencion) | elimina esa atención del historial | la agrega de nuevo al final |
| eliminar(mascota, condicion) | inserta el dato en la posición donde estaba | la elimina de nuevo |

Por eso `eliminar` guarda el dato y su posición: sin la posición, deshacer no podría devolver la atención a su sitio original.

Regla: cada acción nueva (agregar o eliminar) vacía la pila de rehacer, porque el futuro que se había deshecho ya no es válido.

### Traza de las dos pilas

Las pilas se muestran con el tope a la izquierda. El historial es el de Lola.

| Paso | Pila deshacer | Pila rehacer | Historial |
|---|---|---|---|
| inicio | [] | [] | [] |
| 1. agregar A | [agregar A] | [] | [A] |
| 2. agregar B | [agregar B, agregar A] | [] | [A, B] |
| 3. eliminar A | [eliminar A, agregar B, agregar A] | [] | [B] |
| 4. deshacer | [agregar B, agregar A] | [eliminar A] | [A, B] |
| 5. deshacer | [agregar A] | [agregar B, eliminar A] | [A] |
| 6. rehacer | [agregar B, agregar A] | [eliminar A] | [A, B] |
| 7. agregar C | [agregar C, agregar B, agregar A] | [] | [A, B, C] |
| 8. rehacer | [agregar C, agregar B, agregar A] | [] | [A, B, C] |

Detalles que muestra la traza:
- En el paso 4, deshacer la eliminación devuelve A a la posición 0, por eso el historial vuelve a ser [A, B] y no [B, A].
- En el paso 7, agregar C vacía la pila de rehacer: la acción "eliminar A" ya no se puede rehacer.
- En el paso 8, rehacer con la pila de rehacer vacía no hace nada ni produce error. Lo mismo ocurre con deshacer cuando no hay acciones.
