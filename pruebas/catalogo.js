const assert = require("assert");
const {
  catalogo,
  listarCatalogo,
  contarServicios,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
} = require("../src/dominio/catalogo");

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

function buscarCategoria(categoria, nombre) {
  return categoria.subcategorias.find((c) => c.nombre === nombre);
}

const consultas = buscarCategoria(catalogo, "Consultas");
const cirugias = buscarCategoria(catalogo, "Cirugías");
const vacunas = buscarCategoria(catalogo, "Vacunas");
const especializada = buscarCategoria(consultas, "Especializada");

assert.strictEqual(contarServicios(catalogo), 9);
assert.strictEqual(contarServicios(consultas), 4);
assert.strictEqual(contarServicios(cirugias), 3);
assert.strictEqual(contarServicios(vacunas), 2);
assert.strictEqual(contarServicios({ nombre: "Vacía", servicios: [], subcategorias: [] }), 0);
console.log("OK - contarServicios: catálogo completo 9, ramas 4, 3 y 2, categoría vacía 0");

assert.strictEqual(profundidad(catalogo), 3);
assert.strictEqual(profundidad(consultas), 2);
assert.strictEqual(profundidad(cirugias), 2);
assert.strictEqual(profundidad(vacunas), 1);
console.log("OK - profundidad: catálogo 3, Consultas 2, Cirugías 2, Vacunas 1");

const lineas = capturar(() => listarCatalogo(catalogo, 0));
assert.strictEqual(lineas[0], "Patitas");
assert.strictEqual(lineas[1], "  Consultas");
assert.strictEqual(lineas[2], "    - Consulta general: $60.000");
assert.strictEqual(lineas.includes("    Especializada"), true);
assert.strictEqual(lineas.includes("      - Dermatología: $110.000"), true);
assert.strictEqual(lineas.includes("    Esterilización"), true);
assert.strictEqual(lineas.includes("      - Gata: $280.000"), true);
assert.strictEqual(lineas.includes("  Vacunas"), true);
assert.strictEqual(lineas.includes("    - Rabia: $45.000"), true);
console.log("OK - listarCatalogo: sangría correcta en cada nivel");

const copia = structuredClone(catalogo);
const especializadaCopia = buscarCategoria(buscarCategoria(copia, "Consultas"), "Especializada");
especializadaCopia.subcategorias.push({
  nombre: "Oftalmología",
  servicios: [{ nombre: "Consulta oftalmológica", precio: 120000 }],
  subcategorias: [],
});
assert.strictEqual(contarServicios(copia), 10);
assert.strictEqual(profundidad(copia), 4);
const lineasCopia = capturar(() => listarCatalogo(copia, 0));
assert.strictEqual(lineasCopia.includes("      Oftalmología"), true);
assert.strictEqual(lineasCopia.includes("        - Consulta oftalmológica: $120.000"), true);
assert.strictEqual(contarServicios(catalogo), 9);
assert.strictEqual(profundidad(catalogo), 3);
console.log("OK - al agregar Oftalmología las tres funciones se actualizan sin cambiar su código");

const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };

assert.deepStrictEqual(buscarServicio(catalogo, "Rabia"), { nombre: "Rabia", precio: 45000 });
assert.deepStrictEqual(buscarServicio(catalogo, "Dermatología"), { nombre: "Dermatología", precio: 110000 });
assert.strictEqual(buscarServicio(catalogo, "Peluquería"), null);
assert.strictEqual(buscarServicio(vacia, "Rabia"), null);
console.log("OK - buscarServicio: primer nivel, nivel más profundo, inexistente y categoría vacía");

const trampa = {
  nombre: "Trampa",
  get servicios() {
    throw new Error("se siguió recorriendo después de encontrar el servicio");
  },
  subcategorias: [],
};
const arbolConTrampa = {
  nombre: "Raíz",
  servicios: [],
  subcategorias: [
    { nombre: "Rama", servicios: [{ nombre: "X", precio: 1 }], subcategorias: [] },
    trampa,
  ],
};
assert.deepStrictEqual(buscarServicio(arbolConTrampa, "X"), { nombre: "X", precio: 1 });
assert.deepStrictEqual(rutaDeServicio(arbolConTrampa, "X"), ["Raíz", "Rama", "X"]);
console.log("OK - la búsqueda se detiene en cuanto encuentra el servicio");

assert.deepStrictEqual(rutaDeServicio(catalogo, "Rabia"), ["Patitas", "Vacunas", "Rabia"]);
assert.deepStrictEqual(rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
assert.deepStrictEqual(rutaDeServicio(catalogo, "Dermatología"), ["Patitas", "Consultas", "Especializada", "Dermatología"]);
assert.strictEqual(rutaDeServicio(catalogo, "Peluquería"), null);
console.log("OK - rutaDeServicio: primer nivel, nivel más profundo e inexistente");

assert.strictEqual(precioPaquete(cirugias), 702000);
assert.strictEqual(precioPaquete(vacunas), 117000);
assert.strictEqual(precioPaquete(consultas), 351000);
assert.strictEqual(precioPaquete(vacia), 0);
console.log("OK - precioPaquete: Cirugías 702.000, Vacunas 117.000, Consultas 351.000, categoría vacía 0");

const enRango = serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre);
assert.deepStrictEqual(enRango, ["Consulta a domicilio", "Dermatología", "Cardiología", "Con anestesia", "Triple felina"]);
assert.strictEqual(serviciosEnRango(catalogo, 80000, 150000).length, 5);
assert.deepStrictEqual(serviciosEnRango(catalogo, 1, 2), []);
assert.deepStrictEqual(serviciosEnRango(vacia, 0, 999999), []);
console.log("OK - serviciosEnRango(80.000, 150.000) devuelve los cinco servicios correctos");

listarCatalogo(catalogo, 0);
