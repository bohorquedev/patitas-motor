const assert = require("assert");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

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
  assert.strictEqual(lista.obtenerTamanio(), esperado.length);
  assert.strictEqual(contarNodos(lista), esperado.length);
  assert.strictEqual(lista.estaVacia(), esperado.length === 0);
  if (esperado.length === 0) {
    assert.strictEqual(lista.cabeza, null);
    assert.strictEqual(lista.cola, null);
  } else {
    assert.strictEqual(lista.cabeza.dato, esperado[0]);
    assert.strictEqual(lista.cola.dato, esperado[esperado.length - 1]);
    assert.strictEqual(lista.cola.siguiente, null);
  }
  if (esperado.length === 1) {
    assert.strictEqual(lista.cabeza, lista.cola);
  }
}

function crear(metodo, ...datos) {
  const lista = new ListaEnlazada();
  const esperado = [];
  verificar(lista, esperado);
  for (const dato of datos) {
    lista[metodo](dato);
    if (metodo === "agregarAlFinal") {
      esperado.push(dato);
    } else {
      esperado.unshift(dato);
    }
    verificar(lista, esperado);
  }
  return lista;
}

function caso(nombre, lista, operacion, esperado) {
  operacion(lista);
  verificar(lista, esperado);
  console.log(`OK - ${nombre}`);
}

caso("1. agregarAlFinal en lista vacía", crear("agregarAlFinal"), (l) => l.agregarAlFinal("A"), ["A"]);
caso("2. agregarAlFinal en lista con un nodo", crear("agregarAlFinal", "A"), (l) => l.agregarAlFinal("B"), ["A", "B"]);
caso("3. agregarAlFinal en lista con varios nodos", crear("agregarAlFinal", "A", "B"), (l) => l.agregarAlFinal("C"), ["A", "B", "C"]);
caso("4. agregarAlInicio en lista vacía", crear("agregarAlInicio"), (l) => l.agregarAlInicio("A"), ["A"]);
caso("5. agregarAlInicio en lista con un nodo", crear("agregarAlInicio", "A"), (l) => l.agregarAlInicio("B"), ["B", "A"]);
caso("6. agregarAlInicio en lista con varios nodos", crear("agregarAlInicio", "A", "B"), (l) => l.agregarAlInicio("C"), ["C", "B", "A"]);

const lista = crear("agregarAlFinal", "A", "B", "C");
const visitados = [];
lista.recorrer((dato) => visitados.push(dato));
assert.deepStrictEqual(visitados, ["A", "B", "C"]);
console.log("OK - recorrer ejecuta el callback por cada dato en orden");
