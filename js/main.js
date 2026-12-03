// Valor que no cambia
const añoActual = 2026;

// Datos que ingresa el usuario (cambian según la persona)
let nombre = prompt("¿Cómo te llamás?");
let añoNacimiento = parseInt(prompt("¿En qué año naciste?"));
let altura = parseFloat(prompt("¿Cuánto medís en metros? (ej: 1.75)"));

// Operaciones matemáticas
const edad = añoActual - añoNacimiento;

// Salida de datos
console.log("Hola, " + nombre + "! Tenés " + edad + " años.");
alert("Hola, " + nombre + "! Tenés " + edad + " años y medís " + altura * 100 + " cm.");