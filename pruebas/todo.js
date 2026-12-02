const assert = require("assert");
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");
const Recepcion = require("../src/dominio/Recepcion");
const { catalogo, contarServicios, profundidad, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango } = require("../src/dominio/catalogo");
const { lola } = require("../src/dominio/db");

let fallas = 0;
let total = 0;

function probar(nombre, comprobacion) {
  total++;
  try {
    comprobacion();
    console.log(`OK - ${nombre}`);
  } catch (error) {
    fallas++;
    console.log(`FALLA - ${nombre}: ${error.message}`);
  }
}

probar("Nodo: guarda su dato y empieza sin siguiente", () => {
  const nodo = new Nodo(lola[0]);
  assert.strictEqual(nodo.dato, lola[0]);
  assert.strictEqual(nodo.siguiente, null);
});
probar("Nodo (borde): acepta null como dato", () => {
  const nodo = new Nodo(null);
  assert.strictEqual(nodo.dato, null);
  assert.strictEqual(nodo.siguiente, null);
});

probar("ListaEnlazada: agregarAlFinal y agregarAlInicio conservan el orden", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("B");
  lista.agregarAlFinal("C");
  lista.agregarAlInicio("A");
  assert.deepStrictEqual(lista.aArreglo(), ["A", "B", "C"]);
  assert.strictEqual(lista.obtenerTamanio(), 3);
  assert.strictEqual(lista.cola.dato, "C");
});
probar("ListaEnlazada (borde): lista vacía", () => {
  const lista = new ListaEnlazada();
  assert.ok(lista.estaVacia());
  assert.deepStrictEqual(lista.aArreglo(), []);
  assert.strictEqual(lista.eliminar(() => true), null);
});
probar("ListaEnlazada (borde): eliminar el único nodo deja cabeza y cola en null", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("A");
  lista.eliminar((d) => d === "A");
  assert.strictEqual(lista.cabeza, null);
  assert.strictEqual(lista.cola, null);
  assert.strictEqual(lista.obtenerTamanio(), 0);
});
probar("ListaEnlazada: insertarEn en el medio", () => {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal("A");
  lista.agregarAlFinal("C");
  assert.strictEqual(lista.insertarEn(1, "B"), true);
  assert.deepStrictEqual(lista.aArreglo(), ["A", "B", "C"]);
});

probar("Cola: los turnos salen en orden de llegada", () => {
  const cola = new Cola();
  cola.encolar("Lola");
  cola.encolar("Toby");
  cola.encolar("Mía");
  assert.strictEqual(cola.desencolar(), "Lola");
  assert.strictEqual(cola.verFrente(), "Toby");
  assert.strictEqual(cola.tamanio(), 2);
});
probar("Cola (borde): desencolar en cola vacía devuelve null y sigue siendo válida", () => {
  const cola = new Cola();
  assert.strictEqual(cola.desencolar(), null);
  assert.strictEqual(cola.verFrente(), null);
  cola.encolar("A");
  assert.strictEqual(cola.desencolar(), "A");
  assert.strictEqual(cola.final, null);
  assert.ok(cola.estaVacia());
});

probar("Pila: el último en entrar es el primero en salir", () => {
  const pila = new Pila();
  pila.apilar(1);
  pila.apilar(2);
  assert.strictEqual(pila.verTope(), 2);
  assert.strictEqual(pila.desapilar(), 2);
  assert.strictEqual(pila.desapilar(), 1);
});
probar("Pila (borde): desapilar en pila vacía devuelve null", () => {
  const pila = new Pila();
  assert.strictEqual(pila.desapilar(), null);
  assert.strictEqual(pila.verTope(), null);
  assert.strictEqual(pila.tamanio(), 0);
});

probar("RegistroClinico: costo total de un historial", () => {
  const registro = new RegistroClinico();
  for (const atencion of lola) registro.agregarAtencion("Lola", atencion);
  assert.strictEqual(registro.costoTotal("Lola"), 275000);
});
probar("RegistroClinico (borde): mascota sin historial", () => {
  const registro = new RegistroClinico();
  assert.strictEqual(registro.obtenerHistorial("Rocky"), null);
  assert.strictEqual(registro.costoTotal("Rocky"), 0);
  assert.strictEqual(registro.eliminarAtencion("Rocky", () => true), null);
});

probar("Editor: deshacer y rehacer una eliminación en el medio", () => {
  const registro = new RegistroClinico();
  for (const atencion of lola) registro.agregarAtencion("Lola", atencion);
  const editor = new Editor(registro);
  editor.eliminar("Lola", (a) => a.motivo === "Control de peso");
  assert.strictEqual(registro.obtenerHistorial("Lola").obtenerTamanio(), 2);
  editor.deshacer();
  assert.deepStrictEqual(registro.obtenerHistorial("Lola").aArreglo(), lola);
  editor.rehacer();
  assert.strictEqual(registro.obtenerHistorial("Lola").obtenerTamanio(), 2);
});
probar("Editor (borde): deshacer y rehacer sin acciones no fallan", () => {
  const editor = new Editor();
  assert.strictEqual(editor.deshacer(), false);
  assert.strictEqual(editor.rehacer(), false);
});

probar("Recepcion: las urgencias se atienden antes y cada cola respeta su orden", () => {
  const recepcion = new Recepcion();
  recepcion.registrarLlegada({ mascota: "Lola", horaLlegada: "08:00" }, false);
  recepcion.registrarLlegada({ mascota: "Toby", horaLlegada: "08:05" }, false);
  recepcion.registrarLlegada({ mascota: "Mía", horaLlegada: "08:10" }, true);
  assert.strictEqual(recepcion.llamarSiguiente("08:15").turno.mascota, "Mía");
  assert.strictEqual(recepcion.llamarSiguiente("08:20").turno.mascota, "Lola");
  const ultimo = recepcion.llamarSiguiente("08:30");
  assert.strictEqual(ultimo.turno.mascota, "Toby");
  assert.strictEqual(ultimo.esperaMinutos, 25);
});
probar("Recepcion (borde): llamar sin turnos devuelve null", () => {
  const recepcion = new Recepcion();
  assert.strictEqual(recepcion.llamarSiguiente("08:00"), null);
  assert.strictEqual(recepcion.verSiguiente(), null);
});

probar("catálogo: conteo, profundidad, búsqueda, ruta, paquete y rango", () => {
  assert.strictEqual(contarServicios(catalogo), 9);
  assert.strictEqual(profundidad(catalogo), 3);
  assert.strictEqual(buscarServicio(catalogo, "Rabia").precio, 45000);
  assert.deepStrictEqual(rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
  assert.strictEqual(precioPaquete(catalogo.subcategorias[1]), 702000);
  assert.strictEqual(serviciosEnRango(catalogo, 80000, 150000).length, 5);
});
probar("catálogo (borde): servicio inexistente y categoría vacía", () => {
  const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };
  assert.strictEqual(buscarServicio(catalogo, "Peluquería"), null);
  assert.strictEqual(rutaDeServicio(catalogo, "Peluquería"), null);
  assert.strictEqual(contarServicios(vacia), 0);
  assert.strictEqual(precioPaquete(vacia), 0);
});

console.log(`\n${total - fallas} de ${total} pruebas en OK`);
if (fallas > 0) {
  process.exitCode = 1;
}
