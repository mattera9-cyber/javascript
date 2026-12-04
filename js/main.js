// Simulador de compras con presupuesto
const presupuesto = parseFloat(prompt("Ingresá tu presupuesto disponible:"));
let total = 0;
let cantidadProductos = 0;
let entrada = prompt("Ingresá el precio del producto (o escribí ESC para terminar):");

// Bucle: repite hasta que el usuario escriba ESC
while (entrada !== "ESC") {
  const precio = parseFloat(entrada);

  // Condicionales dentro del bucle
  if (precio > 0 && total + precio <= presupuesto) {
    total = total + precio;
    cantidadProductos++;
    console.log("Producto agregado. Total actual: $" + total);
  } else if (precio > 0) {
    console.log("No te alcanza el presupuesto para este producto.");
  } else {
    console.log("Precio inválido. Ingresá un número mayor a 0.");
  }

  entrada = prompt("Ingresá el precio del producto (o escribí ESC para terminar):");
}

// Resultado final
console.log("Compraste " + cantidadProductos + " productos por $" + total + ". Te quedan $" + (presupuesto - total));
alert("Compraste " + cantidadProductos + " productos por $" + total + ". Te quedan $" + (presupuesto - total));