const assert = require("assert");
const Pila = require("../src/estructuras/Pila");
const Editor = require("../src/dominio/Editor");

const pila = new Pila();
assert.ok(pila.estaVacia());
assert.strictEqual(pila.desapilar(), null);
assert.strictEqual(pila.verTope(), null);
assert.strictEqual(pila.tamanio(), 0);
pila.apilar(1);
pila.apilar(2);
pila.apilar(3);
assert.strictEqual(pila.verTope(), 3);
assert.strictEqual(pila.tamanio(), 3);
assert.strictEqual(pila.desapilar(), 3);
assert.strictEqual(pila.desapilar(), 2);
assert.strictEqual(pila.desapilar(), 1);
assert.strictEqual(pila.desapilar(), null);
assert.ok(pila.estaVacia());
console.log("OK - Pila: orden LIFO y desapilar en pila vacía devuelve null");

function contenido(unaPila) {
  const descripciones = [];
  let actual = unaPila.tope;
  while (actual !== null) {
    descripciones.push(actual.dato.descripcion);
    actual = actual.siguiente;
  }
  return descripciones;
}

function motivos(editor) {
  const historial = editor.registro.obtenerHistorial("Lola");
  return historial === null ? [] : historial.aArreglo().map((a) => a.motivo);
}

const A = { fecha: "01/07", motivo: "A", veterinario: "Dra. Ríos", costo: 10000 };
const B = { fecha: "02/07", motivo: "B", veterinario: "Dr. Gómez", costo: 20000 };
const C = { fecha: "03/07", motivo: "C", veterinario: "Dra. Ríos", costo: 30000 };

const editor = new Editor();

function paso(descripcion, hacer, deshacer, rehacer, historial) {
  hacer();
  assert.deepStrictEqual(contenido(editor.pilaDeshacer), deshacer);
  assert.deepStrictEqual(contenido(editor.pilaRehacer), rehacer);
  assert.deepStrictEqual(motivos(editor), historial);
  console.log(`OK - ${descripcion}`);
  console.log(`     deshacer: [${deshacer.join(", ")}]  rehacer: [${rehacer.join(", ")}]  historial: [${historial.join(", ")}]`);
}

assert.strictEqual(editor.deshacer(), false);
assert.strictEqual(editor.rehacer(), false);
console.log("OK - deshacer y rehacer con pilas vacías no producen errores");

paso("1. agregar A", () => editor.agregar("Lola", A), ["agregar A"], [], ["A"]);
paso("2. agregar B", () => editor.agregar("Lola", B), ["agregar B", "agregar A"], [], ["A", "B"]);
paso("3. eliminar A", () => editor.eliminar("Lola", (a) => a === A), ["eliminar A", "agregar B", "agregar A"], [], ["B"]);
paso("4. deshacer", () => editor.deshacer(), ["agregar B", "agregar A"], ["eliminar A"], ["A", "B"]);
paso("5. deshacer", () => editor.deshacer(), ["agregar A"], ["agregar B", "eliminar A"], ["A"]);
paso("6. rehacer", () => editor.rehacer(), ["agregar B", "agregar A"], ["eliminar A"], ["A", "B"]);
paso("7. agregar C", () => editor.agregar("Lola", C), ["agregar C", "agregar B", "agregar A"], [], ["A", "B", "C"]);
paso("8. rehacer", () => assert.strictEqual(editor.rehacer(), false), ["agregar C", "agregar B", "agregar A"], [], ["A", "B", "C"]);

assert.strictEqual(editor.eliminar("Lola", (a) => a.motivo === "Z"), false);
assert.deepStrictEqual(contenido(editor.pilaDeshacer), ["agregar C", "agregar B", "agregar A"]);
console.log("OK - eliminar algo inexistente no registra ninguna acción");
