const ListaEnlazada = require("../estructuras/ListaEnlazada");

function formatearAtencion(atencion) {
  return `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString("es-CO")}`;
}

class RegistroClinico {
  constructor() {
    this.historiales = new Map();
  }

  obtenerHistorial(mascota) {
    return this.historiales.has(mascota) ? this.historiales.get(mascota) : null;
  }

  agregarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    this.historiales.get(mascota).agregarAlFinal(atencion);
  }

  insertarAtencion(mascota, posicion, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    return this.historiales.get(mascota).insertarEn(posicion, atencion);
  }

  eliminarAtencion(mascota, condicion) {
    const historial = this.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }
    return historial.eliminar(condicion);
  }

  buscarAtencion(mascota, condicion) {
    const historial = this.obtenerHistorial(mascota);
    if (historial === null) {
      return null;
    }
    return historial.buscar(condicion);
  }

  costoTotal(mascota) {
    const historial = this.obtenerHistorial(mascota);
    return historial === null ? 0 : historial.costoTotal();
  }

  reporte() {
    const lineas = [];
    for (const [mascota, historial] of this.historiales) {
      lineas.push(mascota);
      historial.recorrer((atencion) => lineas.push(`  ${formatearAtencion(atencion)}`));
      lineas.push(`  Total: $${historial.costoTotal().toLocaleString("es-CO")}`);
    }
    return lineas.join("\n");
  }
}

module.exports = RegistroClinico;
