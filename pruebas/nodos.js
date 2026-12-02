const Nodo = require("../src/estructuras/Nodo");

const lola = [
  { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 },
  { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 },
  { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 },
];

const vacunacion = new Nodo(lola[0]);
const controlDePeso = new Nodo(lola[1]);
const limpiezaDental = new Nodo(lola[2]);

vacunacion.siguiente = controlDePeso;
controlDePeso.siguiente = limpiezaDental;

const cabeza = vacunacion;

let actual = cabeza;
while (actual !== null) {
  const atencion = actual.dato;
  console.log(
    `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`
  );
  actual = actual.siguiente;
}

let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
  costoTotal += actual.dato.costo;
  actual = actual.siguiente;
}

console.log(`Costo total: $${costoTotal.toLocaleString("es-CO")}`);
