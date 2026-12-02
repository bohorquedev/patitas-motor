const assert = require("assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const { lola, toby, mia } = require("../src/dominio/db");

function capturar(funcion) {
  const original = console.log;
  const lineas = [];
  console.log = (linea) => lineas.push(linea);
  try {
    funcion();
  } finally {
    console.log = original;
  }
  return lineas;
}

function construir(atenciones) {
  const lista = new ListaEnlazada();
  for (const atencion of atenciones) {
    lista.agregarAlFinal(atencion);
  }
  return lista;
}

const historiales = { Lola: lola, Toby: toby, Mía: mia };

for (const [mascota, atenciones] of Object.entries(historiales)) {
  const lista = construir(atenciones);
  assert.strictEqual(lista.tamanioRecursivo(), lista.obtenerTamanio());
  assert.strictEqual(lista.costoTotalRecursivo(), lista.costoTotal());
  const condicion = (a) => a.motivo === "Limpieza dental";
  assert.strictEqual(lista.buscarRecursivo(condicion), lista.buscar(condicion));
  const inexistente = (a) => a.motivo === "Peluquería";
  assert.strictEqual(lista.buscarRecursivo(inexistente), null);
  assert.strictEqual(lista.buscarRecursivo(inexistente), lista.buscar(inexistente));
  console.log(`OK - ${mascota}: tamaño, costo total y búsqueda coinciden con la versión iterativa`);
}

const vacia = new ListaEnlazada();
assert.strictEqual(vacia.tamanioRecursivo(), 0);
assert.strictEqual(vacia.costoTotalRecursivo(), 0);
assert.strictEqual(vacia.buscarRecursivo(() => true), null);
assert.deepStrictEqual(capturar(() => vacia.imprimirAlReves()), []);
console.log("OK - lista vacía: tamaño 0, costo 0, búsqueda null y nada que imprimir");

for (const [mascota, atenciones] of Object.entries(historiales)) {
  const lista = construir(atenciones);
  const alReves = capturar(() => lista.imprimirAlReves());
  const esperado = lista
    .aArreglo()
    .reverse()
    .map((a) => `${a.fecha} | ${a.motivo} | ${a.veterinario} | $${a.costo.toLocaleString("es-CO")}`);
  assert.deepStrictEqual(alReves, esperado);
}
console.log("OK - imprimirAlReves muestra el historial de la última atención a la primera");
construir(lola).imprimirAlReves();

const mediana = new ListaEnlazada();
for (let i = 0; i < 1000; i++) {
  mediana.agregarAlFinal({ fecha: "01/01", motivo: "Control", veterinario: "Dr. Gómez", costo: 1000 });
}
assert.strictEqual(mediana.tamanioRecursivo(), 1000);
assert.strictEqual(mediana.costoTotalRecursivo(), 1000000);
console.log("OK - con 1.000 atenciones las versiones recursivas funcionan");

const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  grande.agregarAlFinal({ fecha: "01/01", motivo: "Control", veterinario: "Dr. Gómez", costo: 1000 });
}
assert.strictEqual(grande.obtenerTamanio(), 100000);
assert.strictEqual(grande.costoTotal(), 100000000);
console.log("OK - con 100.000 atenciones las versiones iterativas funcionan");

let error = null;
try {
  grande.tamanioRecursivo();
} catch (e) {
  error = e;
}
assert.ok(error instanceof RangeError);
console.log(`OK - con 100.000 atenciones tamanioRecursivo falla: ${error.name}: ${error.message}`);

error = null;
try {
  grande.costoTotalRecursivo();
} catch (e) {
  error = e;
}
assert.ok(error instanceof RangeError);
console.log(`OK - con 100.000 atenciones costoTotalRecursivo falla: ${error.name}`);
