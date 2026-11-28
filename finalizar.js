function mostrarCarrito() {
  const carrito = obtenerCarrito();
  const lista = document.getElementById("lista-carrito");
  const total = document.getElementById("total-carrito");

  // Si el carrito esta vacio, mostramos un mensaje y salimos
  if (carrito.length === 0) {
    lista.innerHTML = `<p>Tu carrito está vacío. <a href=#products>Ver productos</a></p>`;
    total.textContent = formatearPrecio(0);
    return;
  }

  lista.innerHTML = "";

  for (let i = 0; i < carrito.length; i++) {
    const item = carrito[i];
    lista.innerHTML += `
        <div class="buybox">
        <div class="buyinnerL">
        <p>${item.nombre}</p>
        <p> In cart: ${item.cantidad}</p>
        </div>
        <div class="buyinnerR">
        <p>${formatearPrecio(item.precio * item.cantidad)}</p>
        <button class="bremove" onclick="quitarYMostrar('${item.id}')" title="Quitar">Remove</button>
        </div>
        </div>
        
    `;
  }

  total.textContent = formatearPrecio(calcularTotal());
}

// Quita el producto y vuelve a dibujar la lista
function quitarYMostrar(id) {
  eliminarProducto(id);
  mostrarCarrito();
}

function finalizarCompra() {
  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;

  if (obtenerCarrito().length === 0) {
    alert("El carrito esta vacio. Agregue un producto.");
    return;
  }

  if (nombre === "" || email === "") {
    alert("Faltan datos para confirmar la compra. Complete el campo de nombre e email.");
    return;
  }

  // Guardamos el total ANTES de vaciar el carrito
  const total = calcularTotal();
  if(confirm("Confirmar la compra?")){
    vaciarCarrito();
    window.location.href = "index.html";
  }
}

mostrarCarrito();