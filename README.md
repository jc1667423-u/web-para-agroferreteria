# 🌾 Sitio Web Agroferretería

Sitio web profesional para agroferretería con catálogo de productos, carrito de compras e integración con WhatsApp.

## 🚀 Características

- **Catálogo de Productos**: 50+ productos organizados en categorías Agro y Construcción
- **Carrito de Compras**: Sistema completo de gestión de pedidos
- **Integración WhatsApp**: Envío directo de pedidos por WhatsApp
- **Autenticación**: Sistema de registro y login de usuarios
- **Diseño Responsive**: Optimizado para todos los dispositivos
- **Búsqueda y Filtros**: Encuentra productos fácilmente

## 📁 Estructura del Proyecto

```
Agro_Ferreteria/
├── index.html              # Página principal
├── productos.html          # Catálogo de productos
├── compras.html           # Carrito y checkout
├── login.html             # Autenticación
├── nosotros.html          # Sobre nosotros
├── contacto.html          # Contacto
├── css/
│   ├── styles.css         # Estilos base
│   ├── components.css     # Componentes reutilizables
│   └── responsive.css     # Media queries
├── js/
│   ├── main.js           # Funcionalidad principal
│   ├── productos.js      # Gestión de productos
│   ├── carrito.js        # Carrito de compras
│   ├── auth.js           # Autenticación
│   └── whatsapp.js       # Integración WhatsApp
└── assets/
    └── images/           # Imágenes del sitio
```

## 🛠️ Tecnologías

- HTML5
- CSS3 (Vanilla)
- JavaScript (Vanilla)
- LocalStorage para persistencia

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/jc1667423-u/web-para-agroferreteria.git
```

2. Abre el proyecto en tu navegador:
```bash
cd web-para-agroferreteria
# Abre index.html en tu navegador
# O usa un servidor local como:
python -m http.server 8000
```

3. Visita `http://localhost:8000`

## ⚙️ Configuración

### WhatsApp
Edita el número de WhatsApp en `js/whatsapp.js`:
```javascript
const WHATSAPP_NUMBER = '51994206261'; // Cambia por tu número
```

### Productos
Los productos se gestionan en `js/productos.js`. Puedes agregar, editar o eliminar productos modificando el array `productos`.

## 🎨 Personalización

- **Colores**: Modifica las variables CSS en `css/styles.css`
- **Logo**: Reemplaza las imágenes en `assets/images/`
- **Contenido**: Edita los archivos HTML según tus necesidades

## 📱 Características Destacadas

### Categorías
- 🌾 **Agro**: Fertilizantes, Semillas, Pesticidas, Herramientas Agrícolas
- 🏗️ **Construcción**: Materiales, Herramientas, Pintura, Electricidad

### Funcionalidades
- ✅ Sistema de filtrado jerárquico
- ✅ Búsqueda en tiempo real
- ✅ Carrito persistente
- ✅ Envío de pedidos por WhatsApp
- ✅ Autenticación de usuarios
- ✅ Diseño responsive

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👤 Autor

Desarrollado para Agroferretería

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, abre un issue o pull request.
