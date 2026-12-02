# patitas-motor

Motor para la clínica veterinaria Patitas, hecho en JavaScript con estructuras de datos construidas desde cero. Gestiona los historiales clínicos de las mascotas, los turnos de recepción con prioridad para urgencias, la corrección de errores con deshacer y rehacer, y el catálogo jerárquico de servicios.

## Estructuras y para qué se usa cada una

| Estructura | Archivo | Uso en la clínica |
|---|---|---|
| Nodo | src/estructuras/Nodo.js | Pieza básica que guarda un dato y la referencia al siguiente |
| ListaEnlazada | src/estructuras/ListaEnlazada.js | Historial clínico de cada mascota: agregar al inicio o al final en O(1), insertar, buscar y eliminar |
| Cola | src/estructuras/Cola.js | Turnos de recepción: el primero que llega es el primero que se atiende |
| Pila | src/estructuras/Pila.js | Acciones del editor: lo último que se hizo es lo primero que se deshace |
| Árbol de categorías (recursión) | src/dominio/catalogo.js | Catálogo de servicios con categorías dentro de categorías |

Clases del dominio: `RegistroClinico` (historiales por mascota), `Recepcion` (dos colas, urgencias y consultas generales), `Editor` (deshacer y rehacer sobre el registro) y `db.js` (datos de ejemplo de Lola, Toby y Mía).

## Cómo ejecutarlo

Requiere Node.js. No tiene dependencias.

```
node demo.js
node pruebas/todo.js
```

- `demo.js` recorre una mañana en Patitas: catálogo, simulación de recepción con urgencias, corrección de errores con deshacer y rehacer, historiales finales y consulta de servicios.
- `pruebas/todo.js` ejecuta las pruebas de todas las estructuras y muestra OK o FALLA en cada una.

Pruebas individuales: `pruebas/nodos.js`, `pruebas/lista.js`, `pruebas/registro.js`, `pruebas/cola.js`, `pruebas/editor.js`, `pruebas/catalogo.js` y `pruebas/recursivas.js`.

## Organización

```
patitas-motor/
  demo.js
  bitacora.md
  src/
    estructuras/   Nodo, ListaEnlazada, Cola, Pila
    dominio/       RegistroClinico, Recepcion, Editor, catalogo, db
  pruebas/
```
