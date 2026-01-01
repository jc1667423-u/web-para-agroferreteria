// ============================================
// CARRITO DE COMPRAS
// ============================================

const CART_KEY = 'agro_cart';

// ============================================
// FUNCIONES DEL CARRITO
// ============================================

// Obtener carrito actual
function obtenerCarrito() {
    const cartJson = localStorage.getItem(CART_KEY);
    return cartJson ? JSON.parse(cartJson) : [];
}

// Guardar carrito
function guardarCarrito(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    actualizarContadorCarrito();
}

// Agregar producto al carrito
function agregarAlCarrito(productoId) {
    const producto = obtenerProductoPorId(productoId);
    if (!producto || !producto.stock) {
        showNotification('Producto no disponible', 'error');
        return;
    }

    const carrito = obtenerCarrito();
    const itemExistente = carrito.find(item => item.id === productoId);

    if (itemExistente) {
        itemExistente.cantidad += 1;
        showNotification(`Se agregó otra unidad de ${producto.nombre}`, 'success');
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            imagen: producto.imagen,
            cantidad: 1
        });
        showNotification(`${producto.nombre} agregado al carrito`, 'success');
    }

    guardarCarrito(carrito);
}

// Eliminar producto del carrito
function eliminarDelCarrito(productoId) {
    let carrito = obtenerCarrito();
    carrito = carrito.filter(item => item.id !== productoId);
    guardarCarrito(carrito);
    renderizarCarrito();
    showNotification('Producto eliminado del carrito', 'info');
}

// Actualizar cantidad de un producto
function actualizarCantidad(productoId, cantidad) {
    const carrito = obtenerCarrito();
    const item = carrito.find(item => item.id === productoId);

    if (item) {
        if (cantidad <= 0) {
            eliminarDelCarrito(productoId);
        } else {
            item.cantidad = cantidad;
            guardarCarrito(carrito);
            renderizarCarrito();
        }
    }
}

// Vaciar carrito
function vaciarCarrito() {
    localStorage.removeItem(CART_KEY);
    actualizarContadorCarrito();
    renderizarCarrito();
    showNotification('Carrito vaciado', 'info');
}

// Calcular total del carrito
function calcularTotal() {
    const carrito = obtenerCarrito();
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
}

// Calcular cantidad total de items
function calcularCantidadTotal() {
    const carrito = obtenerCarrito();
    return carrito.reduce((total, item) => total + item.cantidad, 0);
}

// Actualizar contador del carrito en navbar
function actualizarContadorCarrito() {
    const contador = document.querySelector('.cart-count');
    if (contador) {
        const cantidad = calcularCantidadTotal();
        contador.textContent = cantidad;
        contador.style.display = cantidad > 0 ? 'block' : 'none';
    }
}

// Renderizar carrito en página de compras
function renderizarCarrito() {
    const carritoContainer = document.getElementById('carritoItems');
    const totalElement = document.getElementById('totalCarrito');
    const carrito = obtenerCarrito();

    if (!carritoContainer) return;

    if (carrito.length === 0) {
        carritoContainer.innerHTML = `
      <div class="text-center" style="padding: var(--spacing-3xl);">
        <h3>Tu carrito está vacío</h3>
        <p>Agrega productos para comenzar tu pedido</p>
        <a href="productos.html" class="btn btn-primary mt-3">Ver Productos</a>
      </div>
    `;
        if (totalElement) totalElement.textContent = formatPrice(0);
        return;
    }

    carritoContainer.innerHTML = carrito.map(item => `
    <div class="cart-item" style="display: flex; gap: var(--spacing-lg); padding: var(--spacing-lg); border-bottom: 1px solid var(--color-gray-200); align-items: center;">
      <img src="${item.imagen}" alt="${item.nombre}" style="width: 80px; height: 80px; object-fit: cover; border-radius: var(--border-radius-md);">
      <div style="flex: 1;">
        <h4>${item.nombre}</h4>
        <p class="text-primary font-bold">${formatPrice(item.precio)}</p>
      </div>
      <div style="display: flex; align-items: center; gap: var(--spacing-sm);">
        <button class="btn btn-sm btn-outline" onclick="actualizarCantidad(${item.id}, ${item.cantidad - 1})">-</button>
        <input 
          type="number" 
          value="${item.cantidad}" 
          min="1" 
          style="width: 60px; text-align: center; padding: var(--spacing-xs);"
          onchange="actualizarCantidad(${item.id}, parseInt(this.value))"
        >
        <button class="btn btn-sm btn-outline" onclick="actualizarCantidad(${item.id}, ${item.cantidad + 1})">+</button>
      </div>
      <div style="min-width: 100px; text-align: right;">
        <p class="font-bold">${formatPrice(item.precio * item.cantidad)}</p>
      </div>
      <button class="btn btn-sm btn-outline" onclick="eliminarDelCarrito(${item.id})" style="color: var(--color-danger);">
        🗑️
      </button>
    </div>
  `).join('');

    if (totalElement) {
        totalElement.textContent = formatPrice(calcularTotal());
    }
}

// Inicializar carrito al cargar la página
document.addEventListener('DOMContentLoaded', function () {
    actualizarContadorCarrito();
    renderizarCarrito();
});
