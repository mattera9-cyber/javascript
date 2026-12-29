// Simulador de compras con presupuesto

// ENTRADA: función declarada, recibe el texto a mostrar y retorna lo que ingresa el usuario
function pedirDato(texto) {
  return prompt(texto);
}

// PROCESAMIENTO: función flecha, recibe dos números y retorna la suma
const sumarPrecio = (totalActual, precioNuevo) => totalActual + precioNuevo;

// SALIDA: función expresada, recibe los datos finales y los muestra
const mostrarResumen = function (cantidad, gastado, dinero) {
  console.log("Compraste " + cantidad + " productos por $" + gastado + ". Te quedan $" + (dinero - gastado));
  alert("Compraste " + cantidad + " productos por $" + gastado + ". Te quedan $" + (dinero - gastado));
};

// REPORTE: función que recorre el array con for...of y muestra cada elemento
function listarCarrito(lista) {
  console.log("--- Carrito actual ---");
  for (const producto of lista) {
    console.log("Producto: " + producto);
  }
  console.log("Total: " + lista.length + " productos");
}

// Programa principal
const presupuesto = parseFloat(pedirDato("Ingresá tu presupuesto disponible:"));
let total = 0;
let cantidadProductos = 0;
let entrada = pedirDato("Ingresá el precio del producto (o escribí ESC para terminar):");

// Bucle: repite hasta que el usuario escriba ESC
while (entrada !== "ESC") {
  const precio = parseFloat(entrada);

  // Condicionales dentro del bucle
  if (precio > 0 && sumarPrecio(total, precio) <= presupuesto) {
    total = sumarPrecio(total, precio);
    cantidadProductos++;
    console.log("Producto agregado. Total actual: $" + total);
  } else if (precio > 0) {
    console.log("No te alcanza el presupuesto para este producto.");
  } else {
    console.log("Precio inválido. Ingresá un número mayor a 0.");
  }

  entrada = pedirDato("Ingresá el precio del producto (o escribí ESC para terminar):");
}

// Llamada a la función de salida
mostrarResumen(cantidadProductos, total, presupuesto);

// ARRAY: el carrito con los productos
const productosEnCarrito = ["Yerba", "Pan", "Leche", "Fideos", "Arroz"];

// Manipulación de extremos
productosEnCarrito.push("Café");
productosEnCarrito.unshift("Azúcar");
const productoEliminado = productosEnCarrito.pop();
console.log("Se ha eliminado el elemento: " + productoEliminado);

// Búsqueda y validación
const productoBuscado = pedirDato("¿Qué producto querés buscar en el carrito?");
if (productosEnCarrito.includes(productoBuscado)) {
  console.log(productoBuscado + " está en el carrito, en la posición " + productosEnCarrito.indexOf(productoBuscado));
} else {
  console.log(productoBuscado + " no está en el carrito");
}

// Actualización por índice
productosEnCarrito.splice(2, 1, "Pan integral");

// Reporte iterativo
listarCarrito(productosEnCarrito);