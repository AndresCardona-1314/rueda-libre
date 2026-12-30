// Tarifas bicicleta urbana

const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDiaCompleto = 50000;

// Tarifas bicicleta de montaña

const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDiaCompleto = 70000;

// Tarifas bicicleta Eléctrica

const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDiaCompleto = 110000;


// tabla de tarifas

const tarifas = [{
    Bicicleta: "Urbana",
    "1 Hora": tarifaUrbanaHora,
    "Medio día (4 horas)": tarifaUrbanaMedioDia,
    "Día completo": tarifaUrbanaDiaCompleto,
},
{
    Bicicleta: "Montaña",
    "1 Hora": tarifaMontanaHora,
    "Medio día (4 horas)": tarifaMontanaMedioDia,
    "Día completo": tarifaMontanaDiaCompleto,
},
{
    Bicicleta: "Eléctrica",
    "1 Hora": tarifaElectricaHora,
    "Medio día (4 horas)": tarifaElectricaMedioDia,
    "Día completo": tarifaElectricaDiaCompleto,
}];

// cotización ejemplo

const cantidad = 2;

const total = tarifaElectricaMedioDia * cantidad;

// Impresión de la cotización y tabla de tarifas

console.log("Rueda Libre JS v0.1 cargado");

console.table(tarifas);

console.log(`
    
    Rueda Libre - Cotización
    
    Tipo de bicicleta: Eléctrica
    Plan: Medio día
    Cantidad: ${cantidad}
    Total: ${total.toLocaleString("es-CO")}
    
    `);