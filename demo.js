const {
  catalogo,
  listarCatalogo,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const { lola, toby, mia } = require("./src/dominio/db");

function titulo(numero, texto) {
  console.log(`\n=== ${numero}. ${texto} ===`);
}

function dinero(valor) {
  return `$${valor.toLocaleString("es-CO")}`;
}

titulo(1, "Catálogo de servicios");
listarCatalogo(catalogo, 0);

titulo(2, "Simulación de la mañana en recepción");
const recepcion = new Recepcion();
const eventos = [
  { hora: "08:00", llega: { mascota: "Lola", tutor: "Camila Restrepo", horaLlegada: "08:00", motivo: "Control de peso" }, urgente: false },
  { hora: "08:05", llega: { mascota: "Toby", tutor: "Andrés Molina", horaLlegada: "08:05", motivo: "Vacunación" }, urgente: false },
  { hora: "08:10", llega: { mascota: "Mía", tutor: "Laura Henao", horaLlegada: "08:10", motivo: "Intoxicación" }, urgente: true },
  { hora: "08:15", atiende: true },
  { hora: "08:20", llega: { mascota: "Max", tutor: "Sofía Zapata", horaLlegada: "08:20", motivo: "Fractura" }, urgente: true },
  { hora: "08:25", llega: { mascota: "Nala", tutor: "Julián Cardona", horaLlegada: "08:25", motivo: "Limpieza dental" }, urgente: false },
  { hora: "08:30", atiende: true },
  { hora: "08:40", atiende: true },
  { hora: "08:50", atiende: true },
  { hora: "09:00", atiende: true },
];
let esperaTotal = 0;
let atendidos = 0;
for (const evento of eventos) {
  if (evento.llega) {
    recepcion.registrarLlegada(evento.llega, evento.urgente);
    const tipo = evento.urgente ? "urgencia" : "consulta general";
    console.log(`${evento.hora} llega ${evento.llega.mascota} (${tipo}: ${evento.llega.motivo})`);
  } else {
    const atencion = recepcion.llamarSiguiente(evento.hora);
    console.log(`${evento.hora} se atiende a ${atencion.turno.mascota}, esperó ${atencion.esperaMinutos} min`);
    esperaTotal += atencion.esperaMinutos;
    atendidos++;
  }
}
console.log(`Espera promedio: ${esperaTotal / atendidos} min. Pendientes: ${recepcion.esperando()}`);

titulo(3, "Corrección de errores con deshacer y rehacer");
const registro = new RegistroClinico();
for (const atencion of lola) registro.agregarAtencion("Lola", atencion);
for (const atencion of toby) registro.agregarAtencion("Toby", atencion);
for (const atencion of mia) registro.agregarAtencion("Mía", atencion);
const editor = new Editor(registro);

function mostrar(mascota, etiqueta) {
  const motivos = registro.obtenerHistorial(mascota).aArreglo().map((a) => a.motivo);
  console.log(`${etiqueta}: ${mascota} -> [${motivos.join(", ")}]`);
}

editor.agregar("Lola", { fecha: "25/06", motivo: "Cirugía", veterinario: "Dr. Gómez", costo: 350000 });
mostrar("Lola", "Se registra una atención por error");
editor.deshacer();
mostrar("Lola", "Deshacer");
editor.rehacer();
mostrar("Lola", "Rehacer");
editor.deshacer();
mostrar("Lola", "Deshacer otra vez (queda corregido)");
editor.eliminar("Mía", (a) => a.motivo === "Limpieza dental");
mostrar("Mía", "Se elimina por error Limpieza dental");
editor.deshacer();
mostrar("Mía", "Deshacer (vuelve a su posición)");

titulo(4, "Historiales finales");
console.log(registro.reporte());

titulo(5, "Consulta de servicios");
const servicio = buscarServicio(catalogo, "Gata");
console.log(`Servicio: ${servicio.nombre} - ${dinero(servicio.precio)}`);
console.log(`Ruta: ${rutaDeServicio(catalogo, "Gata").join(" > ")}`);
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log(`Paquete de Cirugías con 10% de descuento: ${dinero(precioPaquete(cirugias))}`);
