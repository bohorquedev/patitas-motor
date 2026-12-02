const assert = require("assert");
const { catalogo, listarCatalogo, contarServicios, profundidad } = require("../src/catalogo");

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

listarCatalogo(catalogo, 0);
