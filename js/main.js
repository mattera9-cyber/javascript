// ===== Mi Primer Script Interactivo =====

// 1. Constante: valor que no cambia durante el programa
const ANIO_ACTUAL = 2026;

// 2. Captura de datos (prompt siempre devuelve strings)
const nombre = prompt("¿Cómo te llamás?");
const anioNacimientoTexto = prompt("¿En qué año naciste? (ej: 1995)");
const alturaTexto = prompt("¿Cuánto medís en metros? (ej: 1.75)");

// 3. Conversión de tipos: de string a number
const anioNacimiento = parseInt(anioNacimientoTexto);
const altura = parseFloat(alturaTexto);

// 4. Validación básica de los datos numéricos
if (isNaN(anioNacimiento) || isNaN(altura)) {
  console.log("Los datos ingresados no son válidos. Recargá la página e intentá de nuevo.");
  alert("Los datos ingresados no son válidos. Recargá la página e intentá de nuevo.");
} else {
  // 5. Operaciones matemáticas (valores que no cambian, por eso const)
  const edad = ANIO_ACTUAL - anioNacimiento;
  const alturaEnCentimetros = altura * 100;
  const anioDeLosCien = anioNacimiento + 100;

  // 6. Concatenación de strings con let (el mensaje va cambiando)
  let mensaje = "Hola, " + nombre + "! ";
  mensaje += "Este año cumplís o cumpliste " + edad + " años. ";
  mensaje += "Medís " + alturaEnCentimetros + " cm. ";
  mensaje += "Llegarás a los 100 años en " + anioDeLosCien + ".";

  // 7. Salida de datos
  console.log("Nombre:", nombre);
  console.log("Edad aproximada:", edad);
  console.log("Altura en cm:", alturaEnCentimetros);
  console.log(mensaje);
  alert(mensaje);
}