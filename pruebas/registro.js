const assert = require("assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const { lola, toby, mia } = require("../src/dominio/db");

function contarNodos(lista) {
  let cantidad = 0;
  let actual = lista.cabeza;
  while (actual !== null) {
    cantidad++;
    actual = actual.siguiente;
  }
  return cantidad;
}

function verificar(lista, esperado) {
  assert.deepStrictEqual(lista.aArreglo(), esperado);
  assert.strictEqual(lista.tamanio, esperado.length);
  assert.strictEqual(contarNodos(lista), esperado.length);
  if (esperado.length === 0) {
    assert.strictEqual(lista.cabeza, null);
    assert.strictEqual(lista.cola, null);
  } else {
    assert.strictEqual(lista.cabeza.dato, esperado[0]);
    assert.strictEqual(lista.cola.dato, esperado[esperado.length - 1]);
    assert.strictEqual(lista.cola.siguiente, null);
  }
}

function listaDe(...datos) {
  const lista = new ListaEnlazada();
  for (const dato of datos) {
    lista.agregarAlFinal(dato);
  }
  return lista;
}

function ok(nombre) {
  console.log(`OK - ${nombre}`);
}

let lista = listaDe("A", "B", "C");
assert.strictEqual(lista.buscar((d) => d === "B"), "B");
assert.strictEqual(lista.buscar((d) => d === "Z"), null);
assert.strictEqual(new ListaEnlazada().buscar((d) => d === "A"), null);
ok("buscar: encontrado, inexistente y lista vacía");

lista = listaDe("A", "B", "C");
assert.deepStrictEqual(lista.eliminar((d) => d === "A"), { dato: "A", posicion: 0 });
verificar(lista, ["B", "C"]);
ok("eliminar la cabeza");

lista = listaDe("A", "B", "C");
assert.deepStrictEqual(lista.eliminar((d) => d === "B"), { dato: "B", posicion: 1 });
verificar(lista, ["A", "C"]);
ok("eliminar un nodo del medio");

lista = listaDe("A", "B", "C");
assert.deepStrictEqual(lista.eliminar((d) => d === "C"), { dato: "C", posicion: 2 });
verificar(lista, ["A", "B"]);
lista.agregarAlFinal("D");
verificar(lista, ["A", "B", "D"]);
ok("eliminar la cola y seguir agregando al final");

lista = listaDe("A");
assert.deepStrictEqual(lista.eliminar((d) => d === "A"), { dato: "A", posicion: 0 });
verificar(lista, []);
assert.ok(lista.estaVacia());
ok("eliminar el único nodo deja cabeza y cola en null");

lista = listaDe("A", "B");
assert.strictEqual(lista.eliminar((d) => d === "Z"), null);
verificar(lista, ["A", "B"]);
assert.strictEqual(new ListaEnlazada().eliminar((d) => d === "A"), null);
ok("eliminar un elemento inexistente y en lista vacía");

lista = listaDe("A", "B");
assert.strictEqual(lista.insertarEn(0, "X"), true);
verificar(lista, ["X", "A", "B"]);
assert.strictEqual(lista.insertarEn(3, "Y"), true);
verificar(lista, ["X", "A", "B", "Y"]);
assert.strictEqual(lista.insertarEn(2, "M"), true);
verificar(lista, ["X", "A", "M", "B", "Y"]);
assert.strictEqual(lista.insertarEn(-1, "Z"), false);
assert.strictEqual(lista.insertarEn(6, "Z"), false);
verificar(lista, ["X", "A", "M", "B", "Y"]);
lista = new ListaEnlazada();
assert.strictEqual(lista.insertarEn(0, "A"), true);
verificar(lista, ["A"]);
ok("insertarEn: inicio, medio, final, posiciones inválidas y lista vacía");

const registro = new RegistroClinico();
for (const atencion of lola) registro.agregarAtencion("Lola", atencion);
for (const atencion of toby) registro.agregarAtencion("Toby", atencion);
for (const atencion of mia) registro.agregarAtencion("Mía", atencion);
assert.strictEqual(registro.costoTotal("Lola"), 275000);
assert.strictEqual(registro.costoTotal("Toby"), 105000);
assert.strictEqual(registro.costoTotal("Mía"), 250000);
assert.strictEqual(registro.costoTotal("Rocky"), 0);
assert.strictEqual(registro.obtenerHistorial("Rocky"), null);
assert.strictEqual(registro.eliminarAtencion("Rocky", () => true), null);
assert.strictEqual(registro.buscarAtencion("Lola", (a) => a.motivo === "Limpieza dental").fecha, "20/05");
ok("RegistroClinico: historiales de Lola, Toby y Mía, costos y mascota inexistente");

console.log(registro.reporte());
