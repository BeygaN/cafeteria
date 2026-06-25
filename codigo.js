const productos = document.querySelectorAll(".producto button");
const carritoLista = document.getElementById("cartList");
const totalGeneral = document.getElementById("totalGeneral");
const cartCount = document.getElementById("cartCount");
const clearCart = document.getElementById("clearCart");

let carrito = [];

const formatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
});

productos.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const producto = e.target.closest(".producto");
    const nombre = producto.dataset.nombre;
    const precio = Number(producto.dataset.precio);

    agregarAlCarrito(nombre, precio);
  });
});

clearCart.addEventListener("click", () => {
  carrito = [];
  renderCarrito();
});

function agregarAlCarrito(nombre, precio) {
  const existe = carrito.find((producto) => producto.nombre === nombre);

  if (existe) {
    existe.cantidad += 1;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }

  renderCarrito();
}

function cambiarCantidad(index, cantidad) {
  carrito[index].cantidad += cantidad;

  if (carrito[index].cantidad <= 0) {
    eliminarProducto(index);
    return;
  }

  renderCarrito();
}

function eliminarProducto(index) {
  carrito.splice(index, 1);
  renderCarrito();
}

function renderCarrito() {
  carritoLista.innerHTML = "";

  const totalItems = carrito.reduce((sum, producto) => sum + producto.cantidad, 0);
  const total = carrito.reduce((sum, producto) => sum + producto.precio * producto.cantidad, 0);

  cartCount.textContent = totalItems;
  totalGeneral.textContent = formatter.format(total);

  if (carrito.length === 0) {
    carritoLista.innerHTML = '<p class="empty">Carrito vacio - comience a comprar!</p>';
    return;
  }

  carrito.forEach((producto, index) => {
    const item = document.createElement("article");
    const subtotal = producto.precio * producto.cantidad;

    item.className = "cart-item";
    item.innerHTML = `
      <div>
        <h3>${producto.nombre}</h3>
        <p>${formatter.format(producto.precio)} x ${producto.cantidad}</p>
        <p>${formatter.format(subtotal)}</p>
      </div>
      <div class="cart-actions">
        <div class="qty-controls">
          <button class="qty-btn" type="button" aria-label="Restar" data-action="decrease" data-index="${index}">-</button>
          <strong>${producto.cantidad}</strong>
          <button class="qty-btn" type="button" aria-label="Sumar" data-action="increase" data-index="${index}">+</button>
        </div>
        <button class="remove-btn" type="button" data-action="remove" data-index="${index}">Eliminar</button>
      </div>
    `;

    carritoLista.appendChild(item);
  });
}

carritoLista.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  const index = Number(button.dataset.index);
  const action = button.dataset.action;

  if (action === "increase") cambiarCantidad(index, 1);
  if (action === "decrease") cambiarCantidad(index, -1);
  if (action === "remove") eliminarProducto(index);
});
