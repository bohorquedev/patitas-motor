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


## MiniReto 5: Recursión sobre el catálogo de servicios

### Diseño previo de cada función

Cada categoría tiene `nombre`, `servicios` (lista de servicios con `nombre` y `precio`) y `subcategorias` (lista de categorías con la misma forma). Como la estructura se repite dentro de sí misma, cada función se resuelve con recursión.

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios(categoria) | Una categoría sin subcategorías: el ciclo sobre `subcategorias` no se ejecuta y devuelve solo sus propios servicios | Llamar a la función con cada subcategoría | Sumar los servicios propios y el resultado de cada subcategoría |
| listarCatalogo(categoria, nivel) | Una categoría sin subcategorías: imprime su nombre y servicios y no llama a nadie más | Llamar a la función con cada subcategoría y `nivel + 1` | No devuelve nada; el orden de las llamadas define el orden de impresión |
| profundidad(categoria) | Una categoría sin subcategorías: vale 1 | Llamar a la función con cada subcategoría | `1 + el máximo` de las profundidades de las subcategorías |

Cómo se define la profundidad: la categoría raíz (Patitas) cuenta como nivel 1. Por eso Patitas > Consultas > Especializada da 3, Cirugías da 2 (Cirugías > Esterilización) y Vacunas da 1.

### Traza de contarServicios(Cirugías)

Cirugías no tiene servicios propios (0) y tiene dos subcategorías: Esterilización (2 servicios) y Limpieza dental (1 servicio).

```
Pila de llamadas                                    Qué ocurre
------------------------------------------------    --------------------------------------------
[Cirugías]                                          total = 0 (servicios propios). Recorre subcategorías
[Cirugías, Esterilización]                          total = 2. No tiene subcategorías: devuelve 2
[Cirugías]                                          total = 0 + 2 = 2
[Cirugías, Limpieza dental]                         total = 1. No tiene subcategorías: devuelve 1
[Cirugías]                                          total = 2 + 1 = 3
[]                                                  devuelve 3
```

### Verificación de Oftalmología

En las pruebas se hizo una copia del catálogo y se agregó la subcategoría Oftalmología (con el servicio "Consulta oftalmológica") dentro de Especializada. Sin tocar el código de las tres funciones:
- contarServicios pasó de 9 a 10.
- profundidad pasó de 3 a 4.
- listarCatalogo mostró Oftalmología con la sangría del nivel 4.

La prueba se hace sobre una copia para que el catálogo original quede con sus 9 servicios, que es lo que usan los retos siguientes.


## MiniReto 6: Búsqueda, rutas y precios en el catálogo

### Funciones recursivas y funciones auxiliares

| Función | Cómo se resolvió |
|---|---|
| buscarServicio(categoria, nombre) | Revisa primero los servicios propios y luego llama a la función con cada subcategoría. En cuanto una llamada devuelve algo distinto de `null`, se devuelve de inmediato y no se sigue recorriendo |
| rutaDeServicio(categoria, nombre) | Función principal que llama a la auxiliar `buscarRuta(categoria, nombre, ruta)`. La auxiliar arma la ruta con arreglos (`[...ruta, categoria.nombre]`) para que cada rama tenga su propia copia |
| precioPaquete(categoria) | Función principal que llama a la auxiliar `sumarPrecios(categoria)` y aplica el 10 % de descuento una sola vez |
| serviciosEnRango(categoria, minimo, maximo) | Junta los servicios propios dentro del rango y agrega con `push(...)` lo que devuelve cada subcategoría |

Por qué se separan principal y auxiliar:
- En `rutaDeServicio`, quien llama no debería tener que pasar la ruta inicial `[]`; la auxiliar lleva ese parámetro extra.
- En `precioPaquete`, la auxiliar solo suma y la principal es la única que aplica el descuento.

### Por qué el descuento no puede ir dentro de la recursión

Si cada llamada recursiva aplicara el 10 % a lo que devuelve, el descuento se aplicaría una vez por cada nivel de profundidad. Con Cirugías, cuyos servicios suman 780.000 (Esterilización 630.000 y Limpieza dental 150.000):

```
Descuento dentro de la recursión (incorrecto):
  Esterilización  = 630.000 - 10 %  = 567.000
  Limpieza dental = 150.000 - 10 %  = 135.000
  Cirugías        = 0 + 567.000 + 135.000 = 702.000, y luego otro 10 %  →  631.800

Descuento una sola vez al final (correcto):
  suma de todos los servicios = 780.000
  precioPaquete(Cirugías)     = 780.000 - 10 %  = 702.000
```

El resultado incorrecto (631.800) equivale a un 19 % de descuento y empeora cuanto más profunda es la categoría. El resultado correcto es 702.000.

### Pruebas realizadas

Cada función se probó con un servicio del primer nivel (Rabia), uno del nivel más profundo (Dermatología) y uno inexistente (Peluquería), además de una categoría vacía.

| Prueba | Resultado |
|---|---|
| rutaDeServicio("Gata") | Patitas, Cirugías, Esterilización, Gata |
| precioPaquete(Cirugías) | 702.000 |
| precioPaquete(Vacunas) | 117.000 |
| serviciosEnRango(80.000, 150.000) | Consulta a domicilio, Dermatología, Cardiología, Con anestesia, Triple felina (5 servicios) |

Para comprobar que `buscarServicio` se detiene al encontrar el servicio, se armó un árbol donde la subcategoría que viene después tiene un `servicios` que lanza un error si alguien lo lee. La búsqueda terminó sin error, así que esa rama nunca se visitó.


## MiniReto 7: Recursión sobre la lista enlazada

### Versiones recursivas añadidas a ListaEnlazada

| Método | Caso base | Reducción |
|---|---|---|
| tamanioRecursivo() | nodo `null` devuelve 0 | `1 + tamaño del resto`, avanzando con `nodo.siguiente` |
| costoTotalRecursivo() | nodo `null` devuelve 0 | `costo del nodo + costo total del resto` |
| buscarRecursivo(condicion) | nodo `null` devuelve `null` | si el nodo cumple devuelve su dato; si no, busca en el resto |
| imprimirAlReves() | nodo `null` no hace nada | primero la llamada con `nodo.siguiente` y después imprime el nodo actual |

`imprimirAlReves` funciona porque imprime después de la llamada recursiva: la llamada más profunda (el último nodo) imprime primero, y al volver hacia atrás se imprimen los demás en orden inverso. Una versión iterativa necesitaría una pila o un arreglo auxiliar.

### Resultado con 100.000 atenciones

| Caso | Resultado |
|---|---|
| tamanioRecursivo con 1.000 atenciones | Correcto: 1.000 |
| costoTotal (iterativo) con 100.000 atenciones | Correcto: 100.000.000 |
| tamanioRecursivo con 100.000 atenciones | Error: `RangeError: Maximum call stack size exceeded` |
| costoTotalRecursivo con 100.000 atenciones | Error: `RangeError` |

Qué pasa: cada llamada recursiva deja un marco en la pila de llamadas hasta que se resuelve la llamada siguiente. Para una lista de n nodos, la pila llega a tener n marcos a la vez. Node limita el tamaño de esa pila (en este entorno, unos pocos miles de marcos), así que con 100.000 nodos se desborda.

### Comparación iterativo y recursivo

| Operación | Iterativa: tiempo / memoria extra | Recursiva: tiempo / memoria extra |
|---|---|---|
| Tamaño | O(1) con la propiedad `tamanio` (recorrer sería O(n) / O(1)) | O(n) / O(n) por la pila de llamadas |
| Costo total | O(n) / O(1) | O(n) / O(n) |
| Buscar | O(n) / O(1) | O(n) / O(n) |
| Imprimir al revés | Necesita pila o arreglo auxiliar: O(n) / O(n) | O(n) / O(n) por la pila de llamadas |

### Decisión

- Para tamaño, costo total y búsqueda, la versión oficial del motor es la iterativa: tiene el mismo tiempo, no gasta pila y no falla con historiales muy largos.
- `imprimirAlReves` se mantiene recursiva porque es la forma más directa de recorrer al revés una lista de un solo sentido. Es adecuada para un historial clínico individual, que tiene pocas atenciones. Para listas de decenas de miles de nodos habría que reemplazarla por una versión con pila propia.
- En el catálogo (MiniRetos 5 y 6) la recursión sí es la mejor opción: la profundidad es pequeña (3 niveles) y la estructura es un árbol, donde la versión iterativa exigiría manejar una pila a mano.


## MiniReto 8: Integración y cierre (v1.0)

### Resumen de los MiniRetos

| MiniReto | Qué se construyó | Estructura o técnica | Por qué |
|---|---|---|---|
| 1 | Nodo y recorrido de las atenciones de Lola | Nodos enlazados | Entender cómo la cadena de referencias define qué datos se pueden alcanzar |
| 2 | ListaEnlazada con cabeza y cola | Lista enlazada | Agregar al inicio y al final en O(1) sin mover otros elementos |
| Punto de partida v0.1 | RegistroClinico, buscar, insertarEn, eliminar | Lista enlazada por mascota | Insertar y eliminar en medio sin reacomodar nada |
| 3 | Cola de turnos | Cola con `frente` y `final` | Desencolar en O(1); con arreglo y `shift` fue unas 150 a 200 veces más lento con 100.000 turnos |
| 4 | Pila y Editor | Pila de nodos, dos pilas (deshacer y rehacer) | Lo último que se hizo es lo primero que se revierte |
| 5 | Catálogo con contar, listar y profundidad | Recursión sobre categorías anidadas | La estructura se repite dentro de sí misma |
| 6 | Buscar, ruta, precio de paquete y rango | Recursión con funciones auxiliares | Las auxiliares llevan el estado extra (la ruta) y el descuento se aplica una sola vez |
| 7 | Versiones recursivas en la lista | Recursión sobre nodos | Útil para recorrer al revés; con 100.000 nodos se desborda la pila |
| 8 | Demo, Recepcion, pruebas finales y organización | Integración | Todas las piezas trabajando juntas |

### Qué se aprendió

- La estructura se elige por la operación que más se repite: sacar por el frente pide una cola, deshacer pide una pila, insertar y eliminar en medio pide una lista enlazada.
- Los casos borde (estructura vacía, un solo elemento, extremos) son donde se rompen las referencias: `cola` o `final` que quedan apuntando a un nodo ya eliminado.
- La recursión es la herramienta natural para el catálogo, pero tiene el límite de la pila de llamadas: no sirve para recorrer listas de decenas de miles de nodos.

### Recepcion y la simulación

El texto no detalla la clase Recepcion; se construyó con dos colas (urgencias y consultas generales). Siempre se llama primero a la cola de urgencias y, si está vacía, a la de consultas generales; dentro de cada cola se respeta el orden de llegada. En la simulación de `demo.js` la espera promedio fue de 27 minutos.

### Entrega

El repositorio queda sin remoto conectado ni push. El commit de lanzamiento lleva la etiqueta `v1.0`. Se verificó que el repositorio se clona y que `node demo.js` y `node pruebas/todo.js` funcionan desde la copia limpia.
