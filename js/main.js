// Valor que no cambia
const anioActual = 2026;

// Datos que ingresa el usuario (cambian según la persona)
let nombre = prompt("¿Cómo te llamás?");
let anioNacimiento = parseInt(prompt("¿En qué año naciste?"));
let altura = parseFloat(prompt("¿Cuánto medís en metros? (ej: 1.75)"));

// Operaciones matemáticas
const edad = anioActual - anioNacimiento;

// Salida de datos
console.log("Hola, " + nombre + "! Tenés " + edad + " años.");
alert("Hola, " + nombre + "! Tenés " + edad + " años y medís " + altura * 100 + " cm.");