const Nodo = require("./Nodo");

class Pila {
  constructor() {
    this.tope = null;
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;
    this.tope = nuevo;
    this.cantidad++;
  }

  desapilar() {
    if (this.tope === null) {
      return null;
    }
    const nodo = this.tope;
    this.tope = nodo.siguiente;
    this.cantidad--;
    return nodo.dato;
  }

  verTope() {
    return this.tope === null ? null : this.tope.dato;
  }

  estaVacia() {
    return this.tope === null;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Pila;
