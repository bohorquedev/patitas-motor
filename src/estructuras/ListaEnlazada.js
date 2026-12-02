const Nodo = require("./Nodo");

function tamanioDesde(nodo) {
  if (nodo === null) {
    return 0;
  }
  return 1 + tamanioDesde(nodo.siguiente);
}

function costoTotalDesde(nodo) {
  if (nodo === null) {
    return 0;
  }
  return nodo.dato.costo + costoTotalDesde(nodo.siguiente);
}

function buscarDesde(nodo, condicion) {
  if (nodo === null) {
    return null;
  }
  if (condicion(nodo.dato)) {
    return nodo.dato;
  }
  return buscarDesde(nodo.siguiente, condicion);
}

function imprimirAlRevesDesde(nodo) {
  if (nodo === null) {
    return;
  }
  imprimirAlRevesDesde(nodo.siguiente);
  const atencion = nodo.dato;
  console.log(`${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`);
}

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

  agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }
    this.tamanio++;
  }

  agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);
    if (this.cabeza === null) {
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }
    this.tamanio++;
  }

  recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);
      actual = actual.siguiente;
    }
  }

  aArreglo() {
    const arreglo = [];
    this.recorrer((dato) => arreglo.push(dato));
    return arreglo;
  }

  buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;
      }
      actual = actual.siguiente;
    }
    return null;
  }

  insertarEn(posicion, dato) {
    if (posicion < 0 || posicion > this.tamanio) {
      return false;
    }
    if (posicion === 0) {
      this.agregarAlInicio(dato);
      return true;
    }
    if (posicion === this.tamanio) {
      this.agregarAlFinal(dato);
      return true;
    }
    let anterior = this.cabeza;
    let indice = 1;
    while (indice < posicion) {
      anterior = anterior.siguiente;
      indice++;
    }
    const nuevo = new Nodo(dato);
    nuevo.siguiente = anterior.siguiente;
    anterior.siguiente = nuevo;
    this.tamanio++;
    return true;
  }

  eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;
    let posicion = 0;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        if (anterior === null) {
          this.cabeza = actual.siguiente;
        } else {
          anterior.siguiente = actual.siguiente;
        }
        if (actual === this.cola) {
          this.cola = anterior;
        }
        this.tamanio--;
        return { dato: actual.dato, posicion };
      }
      anterior = actual;
      actual = actual.siguiente;
      posicion++;
    }
    return null;
  }

  costoTotal() {
    let total = 0;
    let actual = this.cabeza;
    while (actual !== null) {
      total += actual.dato.costo;
      actual = actual.siguiente;
    }
    return total;
  }

  tamanioRecursivo() {
    return tamanioDesde(this.cabeza);
  }

  costoTotalRecursivo() {
    return costoTotalDesde(this.cabeza);
  }

  buscarRecursivo(condicion) {
    return buscarDesde(this.cabeza, condicion);
  }

  imprimirAlReves() {
    imprimirAlRevesDesde(this.cabeza);
  }

  estaVacia() {
    return this.cabeza === null;
  }

  obtenerTamanio() {
    return this.tamanio;
  }
}

module.exports = ListaEnlazada;
