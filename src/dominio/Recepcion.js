const Cola = require("../estructuras/Cola");

function aMinutos(hora) {
  const [horas, minutos] = hora.split(":");
  return Number(horas) * 60 + Number(minutos);
}

class Recepcion {
  constructor() {
    this.urgencias = new Cola();
    this.generales = new Cola();
  }

  registrarLlegada(turno, esUrgencia) {
    if (esUrgencia) {
      this.urgencias.encolar(turno);
    } else {
      this.generales.encolar(turno);
    }
  }

  verSiguiente() {
    return this.urgencias.estaVacia() ? this.generales.verFrente() : this.urgencias.verFrente();
  }

  llamarSiguiente(horaAtencion) {
    const cola = this.urgencias.estaVacia() ? this.generales : this.urgencias;
    const turno = cola.desencolar();
    if (turno === null) {
      return null;
    }
    return { turno, esperaMinutos: aMinutos(horaAtencion) - aMinutos(turno.horaLlegada) };
  }

  esperando() {
    return this.urgencias.tamanio() + this.generales.tamanio();
  }
}

module.exports = Recepcion;
