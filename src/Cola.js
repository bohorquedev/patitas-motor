const Nodo = require("./Nodo");

class Cola {
  constructor() {
    this.frente = null;
    this.final = null;
    this.cantidad = 0;
  }

  encolar(dato) {
    const nuevo = new Nodo(dato);
    if (this.final === null) {
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }
    this.cantidad++;
  }

  desencolar() {
    if (this.frente === null) {
      return null;
    }
    const nodo = this.frente;
    this.frente = nodo.siguiente;
    if (this.frente === null) {
      this.final = null;
    }
    this.cantidad--;
    return nodo.dato;
  }

  verFrente() {
    return this.frente === null ? null : this.frente.dato;
  }

  estaVacia() {
    return this.frente === null;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;
