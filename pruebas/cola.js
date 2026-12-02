const assert = require("assert");
const Cola = require("../src/estructuras/Cola");

const turnos = [
  { mascota: "Lola", tutor: "Camila Restrepo", horaLlegada: "08:00", motivo: "Control de peso" },
  { mascota: "Toby", tutor: "Andrés Molina", horaLlegada: "08:05", motivo: "Vacunación" },
  { mascota: "Mía", tutor: "Laura Henao", horaLlegada: "08:10", motivo: "Consulta general" },
  { mascota: "Max", tutor: "Sofía Zapata", horaLlegada: "08:20", motivo: "Revisión de heridas" },
  { mascota: "Nala", tutor: "Julián Cardona", horaLlegada: "08:25", motivo: "Limpieza dental" },
];

const cola = new Cola();
assert.ok(cola.estaVacia());
assert.strictEqual(cola.tamanio(), 0);
assert.strictEqual(cola.verFrente(), null);
assert.strictEqual(cola.desencolar(), null);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);
assert.strictEqual(cola.tamanio(), 0);
console.log("OK - desencolar en cola vacía devuelve null y deja el estado válido");

for (const turno of turnos) {
  cola.encolar(turno);
}
assert.strictEqual(cola.tamanio(), 5);
assert.strictEqual(cola.verFrente(), turnos[0]);
assert.strictEqual(cola.tamanio(), 5);
assert.strictEqual(cola.final.dato, turnos[4]);
console.log("OK - encolar cinco turnos; verFrente no extrae");

const salida = [];
while (!cola.estaVacia()) {
  salida.push(cola.desencolar());
}
assert.deepStrictEqual(salida, turnos);
console.log("OK - los turnos salen en el mismo orden en que llegaron");

assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);
assert.strictEqual(cola.tamanio(), 0);
console.log("OK - al vaciarse, frente y final quedan en null");

cola.encolar(turnos[0]);
assert.strictEqual(cola.verFrente(), turnos[0]);
assert.strictEqual(cola.final.dato, turnos[0]);
assert.strictEqual(cola.tamanio(), 1);
assert.strictEqual(cola.desencolar(), turnos[0]);
assert.ok(cola.estaVacia());
console.log("OK - la cola funciona al volver a llenarse después de vaciarse");

const cantidad = 100000;

const colaGrande = new Cola();
console.time("Cola encolar 100.000");
for (let i = 0; i < cantidad; i++) {
  colaGrande.encolar(i);
}
console.timeEnd("Cola encolar 100.000");
console.time("Cola desencolar 100.000");
for (let i = 0; i < cantidad; i++) {
  colaGrande.desencolar();
}
console.timeEnd("Cola desencolar 100.000");

const arreglo = [];
console.time("Arreglo push 100.000");
for (let i = 0; i < cantidad; i++) {
  arreglo.push(i);
}
console.timeEnd("Arreglo push 100.000");
console.time("Arreglo shift 100.000");
for (let i = 0; i < cantidad; i++) {
  arreglo.shift();
}
console.timeEnd("Arreglo shift 100.000");
