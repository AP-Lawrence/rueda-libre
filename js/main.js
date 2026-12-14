console.log("Rueda Libre JS v0.1 cargado");


const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDia = 50000;
const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDia = 70000;
const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDia = 110000;

const tablaTarifas = [
  { tipo: "Urbana", "1 hora": tarifaUrbanaHora, "Medio día (4h)": tarifaUrbanaMedioDia, "Día completo": tarifaUrbanaDia },
  { tipo: "Montaña", "1 hora": tarifaMontanaHora, "Medio día (4h)": tarifaMontanaMedioDia, "Día completo": tarifaMontanaDia },
  { tipo: "Eléctrica", "1 hora": tarifaElectricaHora, "Medio día (4h)": tarifaElectricaMedioDia, "Día completo": tarifaElectricaDia },
];

console.table(tablaTarifas);

const tipoBicicleta = "eléctricas";
const planAlquiler = "medio día";
const cantidad = 2;
const totalCotizacion = tarifaElectricaMedioDia * cantidad;

const resumenCotizacion = `Cotización de ejemplo: ${cantidad} bicicletas ${tipoBicicleta} por ${planAlquiler} = $${totalCotizacion.toLocaleString("es-CO")}`;
console.log(resumenCotizacion);