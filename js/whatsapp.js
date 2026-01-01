// ============================================
// INTEGRACIÓN CON WHATSAPP
// ============================================

// Número de WhatsApp del negocio (CAMBIAR POR EL NÚMERO REAL)
const WHATSAPP_NUMBER = '51994206261'; // Formato: código de país + número sin espacios ni símbolos

// ============================================
// FUNCIONES DE WHATSAPP
// ============================================

// Enviar pedido por WhatsApp
function enviarPedidoPorWhatsApp(datosPedido) {
    const { nombre, telefono, direccion, tipoEntrega, mensaje, carrito, total } = datosPedido;

    // Construir mensaje
    let mensajeWhatsApp = `*NUEVO PEDIDO - AGROFERRETERÍA*\n\n`;
    mensajeWhatsApp += `*Cliente:* ${nombre}\n`;
    mensajeWhatsApp += `*Teléfono:* ${telefono}\n`;
    mensajeWhatsApp += `*Tipo de Entrega:* ${tipoEntrega === 'envio' ? 'Envío a domicilio' : 'Recojo en tienda'}\n`;

    if (tipoEntrega === 'envio' && direccion) {
        mensajeWhatsApp += `*Dirección:* ${direccion}\n`;
    }

    mensajeWhatsApp += `\n*PRODUCTOS:*\n`;
    mensajeWhatsApp += `━━━━━━━━━━━━━━━━\n`;

    carrito.forEach(item => {
        mensajeWhatsApp += `• ${item.nombre}\n`;
        mensajeWhatsApp += `  Cantidad: ${item.cantidad}\n`;
        mensajeWhatsApp += `  Precio: S/ ${item.precio.toFixed(2)}\n`;
        mensajeWhatsApp += `  Subtotal: S/ ${(item.precio * item.cantidad).toFixed(2)}\n\n`;
    });

    mensajeWhatsApp += `━━━━━━━━━━━━━━━━\n`;
    mensajeWhatsApp += `*TOTAL: S/ ${total.toFixed(2)}*\n`;

    if (mensaje) {
        mensajeWhatsApp += `\n*Mensaje adicional:*\n${mensaje}`;
    }

    // Codificar mensaje para URL
    const mensajeCodificado = encodeURIComponent(mensajeWhatsApp);

    // Crear enlace de WhatsApp
    const enlaceWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;

    // Abrir WhatsApp
    window.open(enlaceWhatsApp, '_blank');

    return true;
}

// Contacto rápido por WhatsApp
function contactarPorWhatsApp(mensaje = '') {
    const mensajePredeterminado = mensaje || 'Hola, me gustaría obtener más información sobre sus productos.';
    const mensajeCodificado = encodeURIComponent(mensajePredeterminado);
    const enlaceWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${mensajeCodificado}`;
    window.open(enlaceWhatsApp, '_blank');
}

// Consultar sobre un producto específico
function consultarProducto(productoId) {
    const producto = obtenerProductoPorId(productoId);
    if (!producto) return;

    const mensaje = `Hola, me interesa el producto:\n\n*${producto.nombre}*\n${producto.descripcion}\nPrecio: S/ ${producto.precio.toFixed(2)}\n\n¿Está disponible?`;
    contactarPorWhatsApp(mensaje);
}

// ============================================
// FORMULARIO DE PEDIDO
// ============================================

function initFormularioPedido() {
    const pedidoForm = document.getElementById('pedidoForm');
    if (!pedidoForm) return;

    // Prellenar datos si el usuario está logueado
    const usuario = obtenerUsuarioActual();
    if (usuario) {
        document.getElementById('nombreCliente').value = usuario.nombre || '';
        document.getElementById('telefonoCliente').value = usuario.telefono || '';
        document.getElementById('direccionCliente').value = usuario.direccion || '';
    }

    // Mostrar/ocultar campo de dirección según tipo de entrega
    const tipoEntregaRadios = document.querySelectorAll('input[name="tipoEntrega"]');
    const direccionGroup = document.getElementById('direccionGroup');

    tipoEntregaRadios.forEach(radio => {
        radio.addEventListener('change', function () {
            if (direccionGroup) {
                direccionGroup.style.display = this.value === 'envio' ? 'block' : 'none';
            }
        });
    });

    // Manejar envío del formulario
    pedidoForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const carrito = obtenerCarrito();
        if (carrito.length === 0) {
            showNotification('El carrito está vacío', 'error');
            return;
        }

        const nombre = document.getElementById('nombreCliente').value;
        const telefono = document.getElementById('telefonoCliente').value;
        const tipoEntrega = document.querySelector('input[name="tipoEntrega"]:checked').value;
        const direccion = document.getElementById('direccionCliente').value;
        const mensaje = document.getElementById('mensajeAdicional').value;

        // Validaciones
        if (!nombre || !telefono) {
            showNotification('Por favor completa todos los campos obligatorios', 'error');
            return;
        }

        if (!validatePhone(telefono)) {
            showNotification('Teléfono inválido', 'error');
            return;
        }

        if (tipoEntrega === 'envio' && !direccion) {
            showNotification('Por favor ingresa tu dirección de entrega', 'error');
            return;
        }

        // Preparar datos del pedido
        const datosPedido = {
            nombre,
            telefono,
            direccion,
            tipoEntrega,
            mensaje,
            carrito,
            total: calcularTotal()
        };

        // Enviar por WhatsApp
        const enviado = enviarPedidoPorWhatsApp(datosPedido);

        if (enviado) {
            showNotification('Redirigiendo a WhatsApp...', 'success');

            // Vaciar carrito después de enviar
            setTimeout(() => {
                vaciarCarrito();
                window.location.href = 'index.html';
            }, 2000);
        }
    });
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function () {
    initFormularioPedido();
});
