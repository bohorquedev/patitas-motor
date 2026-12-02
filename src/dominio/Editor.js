const Pila = require("../estructuras/Pila");
const RegistroClinico = require("./RegistroClinico");

class Editor {
  constructor(registro = new RegistroClinico()) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  registrarAccion(accion) {
    this.pilaDeshacer.apilar(accion);
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.agregarAtencion(mascota, atencion);
    this.registrarAccion({
      descripcion: `agregar ${atencion.motivo}`,
      revertir: () => this.registro.eliminarAtencion(mascota, (a) => a === atencion),
      reaplicar: () => this.registro.agregarAtencion(mascota, atencion),
    });
    return true;
  }

  eliminar(mascota, condicion) {
    const eliminado = this.registro.eliminarAtencion(mascota, condicion);
    if (eliminado === null) {
      return false;
    }
    this.registrarAccion({
      descripcion: `eliminar ${eliminado.dato.motivo}`,
      revertir: () => this.registro.insertarAtencion(mascota, eliminado.posicion, eliminado.dato),
      reaplicar: () => this.registro.eliminarAtencion(mascota, (a) => a === eliminado.dato),
    });
    return true;
  }

  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (accion === null) {
      return false;
    }
    accion.revertir();
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (accion === null) {
      return false;
    }
    accion.reaplicar();
    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;
