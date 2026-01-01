// ============================================
// GESTIÃ“N DE PRODUCTOS
// ============================================

// Base de datos de productos (simulada)
const productos = [
  // Fertilizantes
  {
    id: 1,
    nombre: 'Alicate',
    categoria: 'ferreteria',
    marca: 'Truper',
    precio: 10,
    descripcion: 'Alicate multi-uso',
    uso: 'Multiple',
    stock: true,
    imagen: 'productos/ferreteria/alicate.jpg',
    destacado: true
  },
  {
    id: 2,
    nombre: 'Cerrucho',
    categoria: 'ferreteria',
    marca: 'Truper',
    precio: 15,
    descripcion: 'Serrucho multi-uso',
    uso: 'Multiple',
    stock: true,
    imagen: 'productos/ferreteria/cerrucho.webp',
    destacado: false
  },
  {
    id: 3,
    nombre: 'Palana derecha',
    categoria: 'ferreteria',
    marca: 'Truper',
    precio: 20,
    descripcion: 'Palana derecha',
    uso: 'multiple',
    stock: true,
    imagen: 'productos/ferreteria/palana.web.jpg',
    destacado: false
  },

  // Herramientas
  {
    id: 4,
    nombre: 'Taladro inalámbrico',
    categoria: 'Herramientas',
    marca: 'Total',
    precio: 120.00,
    descripcion: 'Taladro inalambrico de 24 voltios',
    uso: 'Multiple',
    stock: true,
    imagen: 'productos/ferreteria/taladro_inalambrico 24 voltios.webp',
    destacado: true
  },
  {
    id: 5,
    nombre: 'Taladro alambrico',
    categoria: 'herramientas-agro',
    marca: 'Tatal',
    precio: 32.00,
    descripcion: 'Taladro alambrico de 220 voltios ',
    uso: 'multiple',
    stock: true,
    imagen: 'productos/ferreteria/taladro alambrico.webp',
    destacado: false
  },
  {
    id: 6,
    nombre: ' Profesional',
    categoria: 'herramientas-agro',
    marca: 'ToolMaster',
    precio: 38.00,
    descripcion: 'mango de acero templado',
    uso: 'Para remover tierra y eliminar maleza',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },
  {
    id: 7,
    nombre: 'Tijera de Podar Premium',
    categoria: 'herramientas-agro',
    marca: 'GardenPro',
    precio: 55.00,
    descripcion: 'Tijera de podar con hoja de acero inoxidable',
    uso: 'Para poda de ramas hasta 2cm',
    stock: false,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },

  // Semillas
  {
    id: 8,
    nombre: 'Semillas de Tomate HÃ­brido',
    categoria: 'semillas',
    marca: 'SeedPlus',
    precio: 12.00,
    descripcion: 'Semillas de tomate de alto rendimiento',
    uso: 'Germinar en almacenes antes de trasplantar',
    stock: true,
    imagen: 'assets/images/category_seeds_1767212522468.png',
    destacado: true
  },
  {
    id: 9,
    nombre: 'Semillas de Lechuga Crespa',
    categoria: 'semillas',
    marca: 'SeedPlus',
    precio: 8.00,
    descripcion: 'Variedad de lechuga de rÃ¡pido crecimiento',
    uso: 'Siembra directa o en almÃ¡cigo',
    stock: true,
    imagen: 'assets/images/category_seeds_1767212522468.png',
    destacado: false
  },
  {
    id: 10,
    nombre: 'Semillas de Maiz Amarillo',
    categoria: 'semillas',
    marca: 'AgroSeed',
    precio: 15.00,
    descripcion: 'Maiz de grano grande y alto rendimiento',
    uso: 'Siembra directa en surcos',
    stock: true,
    imagen: 'assets/images/category_seeds_1767212522468.png',
    destacado: false
  },

  // Pesticidas
  {
    id: 11,
    nombre: 'Insecticida OrgÃ¡nico',
    categoria: 'pesticidas',
    marca: 'BioPro',
    precio: 42.00,
    descripcion: 'Insecticida natural a base de neem',
    uso: 'Aplicar en horas de baja radiaciÃ³n solar',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 12,
    nombre: 'Fungicida SistÃ©mico',
    categoria: 'pesticidas',
    marca: 'CropProtect',
    precio: 68.00,
    descripcion: 'Fungicida de amplio espectro',
    uso: 'Preventivo y curativo de hongos',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
  },

  // MÃ¡s Fertilizantes
  {
    id: 13,
    nombre: 'Abono Organico Compost',
    categoria: 'fertilizantes',
    marca: 'EcoGrow',
    precio: 35.00,
    descripcion: 'Abono 100% orgÃ¡nico rico en nutrientes',
    uso: 'Mezclar con tierra antes de sembrar',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 14,
    nombre: 'Fertilizante Foliar Completo',
    categoria: 'fertilizantes',
    marca: 'AgroMax',
    precio: 52.00,
    descripcion: 'Fertilizante li­quido para aplicaciÃ³n foliar',
    uso: 'Diluir 10ml por litro de agua',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: true
  },
  {
    id: 15,
    nombre: 'Sulfato de Potasio',
    categoria: 'fertilizantes',
    marca: 'FertiPro',
    precio: 68.00,
    descripcion: 'Fertilizante psico para mejorar calidad de frutos',
    uso: 'Aplicar en etapa de fructificacion',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },

  // MÃ¡s Herramientas
  {
    id: 16,
    nombre: 'Manguera de Riego 30m',
    categoria: 'herramientas-agro',
    marca: 'WaterPro',
    precio: 89.00,
    descripcion: 'Manguera reforzada de 3 capas',
    uso: 'Sistema de riego para jardi­n y cultivos',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: true
  },
  {
    id: 17,
    nombre: 'Pulverizador Manual 5L',
    categoria: 'herramientas-agro',
    marca: 'SprayMaster',
    precio: 65.00,
    descripcion: 'Pulverizador de presion con lanza ajustable',
    uso: 'Para aplicaciÃ³n de pesticidas y fertilizantes',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },
  {
    id: 18,
    nombre: 'Carretilla de Jardi­n',
    categoria: 'herramientas-agro',
    marca: 'ToolMaster',
    precio: 185.00,
    descripcion: 'Carretilla metalica con rueda neumatica',
    uso: 'Transporte de tierra, abono y materiales',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },
  {
    id: 19,
    nombre: 'Guantes de Jardineri­a',
    categoria: 'herramientas-agro',
    marca: 'GardenPro',
    precio: 18.00,
    descripcion: 'Guantes resistentes con palma antideslizante',
    uso: 'ProtecciÃ³n para trabajos de jardineri­a',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },
  {
    id: 20,
    nombre: 'Machete Agricola',
    categoria: 'herramientas-agro',
    marca: 'ToolMaster',
    precio: 42.00,
    descripcion: 'Machete de acero al carbono con funda',
    uso: 'Corte de maleza y vegetacion',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },

  // MÃ¡s Semillas
  {
    id: 21,
    nombre: 'Semillas de Zanahoria',
    categoria: 'semillas',
    marca: 'SeedPlus',
    precio: 9.00,
    descripcion: 'Zanahoria tipo Nantes de raÃ­z cilÃ­ndrica',
    uso: 'Siembra directa en suelo suelto',
    stock: true,
    imagen: 'assets/images/category_seeds_1767212522468.png',
    destacado: false
  },
  {
    id: 22,
    nombre: 'Semillas de Pepino',
    categoria: 'semillas',
    marca: 'AgroSeed',
    precio: 11.00,
    descripcion: 'Pepino hÃ­brido de alto rendimiento',
    uso: 'Siembra en almÃ¡cigo o directa',
    stock: true,
    imagen: 'assets/images/category_seeds_1767212522468.png',
    destacado: false
  },
  {
    id: 23,
    nombre: 'Semillas de Cilantro',
    categoria: 'semillas',
    marca: 'SeedPlus',
    precio: 6.00,
    descripcion: 'Cilantro de hoja ancha y aromÃ¡tica',
    uso: 'Siembra directa cada 15 dÃ­as',
    stock: true,
    imagen: 'assets/images/category_seeds_1767212522468.png',
    destacado: false
  },
  {
    id: 24,
    nombre: 'Semillas de Pimiento',
    categoria: 'semillas',
    marca: 'AgroSeed',
    precio: 13.00,
    descripcion: 'Pimiento dulce tipo California',
    uso: 'Germinar en almÃ¡cigo protegido',
    stock: true,
    imagen: 'assets/images/category_seeds_1767212522468.png',
    destacado: true
  },
  {
    id: 25,
    nombre: 'Semillas de Rabanito',
    categoria: 'semillas',
    marca: 'SeedPlus',
    precio: 7.00,
    descripcion: 'Rabanito redondo de crecimiento rÃ¡pido',
    uso: 'Siembra directa, cosecha en 30 dÃ­as',
    stock: true,
    imagen: 'assets/images/category_seeds_1767212522468.png',
    destacado: false
  },

  // MÃ¡s Pesticidas
  {
    id: 26,
    nombre: 'Herbicida Selectivo',
    categoria: 'pesticidas',
    marca: 'CropProtect',
    precio: 75.00,
    descripcion: 'Herbicida para control de maleza de hoja ancha',
    uso: 'Aplicar sobre maleza activa',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 27,
    nombre: 'Acaricida Natural',
    categoria: 'pesticidas',
    marca: 'BioPro',
    precio: 48.00,
    descripcion: 'Control de Ã¡caros y araÃ±ita roja',
    uso: 'Aplicar cada 7 dÃ­as en infestaciones',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 28,
    nombre: 'Bactericida CÃºprico',
    categoria: 'pesticidas',
    marca: 'CropProtect',
    precio: 55.00,
    descripcion: 'Fungicida y bactericida a base de cobre',
    uso: 'Preventivo de enfermedades bacterianas',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 29,
    nombre: 'Insecticida Piretroide',
    categoria: 'pesticidas',
    marca: 'CropProtect',
    precio: 62.00,
    descripcion: 'Insecticida de contacto e ingestiÃ³n',
    uso: 'Control de lepidÃ³pteros y coleÃ³pteros',
    stock: false,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 30,
    nombre: 'Adherente AgrÃ­cola',
    categoria: 'pesticidas',
    marca: 'BioPro',
    precio: 28.00,
    descripcion: 'Coadyuvante para mejorar adherencia de pesticidas',
    uso: 'Mezclar con pesticidas y fertilizantes foliares',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },

  // ============================================
  // PRODUCTOS DE CONSTRUCCIÓN
  // ============================================

  // Materiales de Construcción
  {
    id: 31,
    nombre: 'Cemento Portland Tipo I x 42.5kg',
    categoria: 'materiales',
    marca: 'Sol',
    precio: 28.00,
    descripcion: 'Cemento de alta resistencia para construcción',
    uso: 'Mezclar con arena y agua para concreto',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: true
  },
  {
    id: 32,
    nombre: 'Ladrillo King Kong 18 Huecos',
    categoria: 'materiales',
    marca: 'Lark',
    precio: 0.85,
    descripcion: 'Ladrillo de arcilla para muros portantes',
    uso: 'Construcción de muros y tabiques',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 33,
    nombre: 'Arena Gruesa x m³',
    categoria: 'materiales',
    marca: 'Agregados',
    precio: 85.00,
    descripcion: 'Arena gruesa para mezcla de concreto',
    uso: 'Mezclar con cemento para mortero',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 34,
    nombre: 'Fierro Corrugado 1/2" x 9m',
    categoria: 'materiales',
    marca: 'Aceros Arequipa',
    precio: 32.00,
    descripcion: 'Varilla de acero corrugado para estructuras',
    uso: 'Refuerzo de columnas y vigas',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: true
  },
  {
    id: 35,
    nombre: 'Alambre Negro #16 x kg',
    categoria: 'materiales',
    marca: 'Nacional',
    precio: 4.50,
    descripcion: 'Alambre para amarrar fierro',
    uso: 'Amarre de estructuras de fierro',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 36,
    nombre: 'Yeso en Bolsa x 20kg',
    categoria: 'materiales',
    marca: 'Inca',
    precio: 12.00,
    descripcion: 'Yeso para acabados y tarrajeos',
    uso: 'Acabados de muros y cielos rasos',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },

  // Herramientas de Construcción
  {
    id: 37,
    nombre: 'Combo de Fierro 6 libras',
    categoria: 'herramientas-construccion',
    marca: 'Truper',
    precio: 45.00,
    descripcion: 'Combo con mango de fibra de vidrio',
    uso: 'Demolición y trabajos pesados',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },
  {
    id: 38,
    nombre: 'Nivel de Aluminio 24"',
    categoria: 'herramientas-construccion',
    marca: 'Stanley',
    precio: 38.00,
    descripcion: 'Nivel de burbuja profesional',
    uso: 'Nivelación de superficies',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },
  {
    id: 39,
    nombre: 'Badilejo de Acero 4"',
    categoria: 'herramientas-construccion',
    marca: 'Tramontina',
    precio: 15.00,
    descripcion: 'Badilejo para acabados',
    uso: 'Aplicación de yeso y masilla',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },
  {
    id: 40,
    nombre: 'Cizalla para Fierro',
    categoria: 'herramientas-construccion',
    marca: 'Truper',
    precio: 85.00,
    descripcion: 'Cizalla manual para cortar fierro',
    uso: 'Corte de varillas hasta 1/2"',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: true
  },
  {
    id: 41,
    nombre: 'Wincha Metálica 5m',
    categoria: 'herramientas-construccion',
    marca: 'Stanley',
    precio: 22.00,
    descripcion: 'Cinta métrica con freno automático',
    uso: 'Medición de longitudes',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },
  {
    id: 42,
    nombre: 'Plomada de Bronce 500g',
    categoria: 'herramientas-construccion',
    marca: 'Pretul',
    precio: 18.00,
    descripcion: 'Plomada con cordel de 3m',
    uso: 'Verificación de verticalidad',
    stock: true,
    imagen: 'assets/images/category_tools_1767212497416.png',
    destacado: false
  },

  // Pintura y Acabados
  {
    id: 43,
    nombre: 'Pintura Látex Blanco x 5 Galones',
    categoria: 'pintura',
    marca: 'Vencedor',
    precio: 145.00,
    descripcion: 'Pintura látex lavable para interiores',
    uso: 'Pintura de muros interiores',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: true
  },
  {
    id: 44,
    nombre: 'Esmalte Sintético Azul x 1 Galón',
    categoria: 'pintura',
    marca: 'Tekno',
    precio: 55.00,
    descripcion: 'Esmalte brillante para metal y madera',
    uso: 'Pintura de puertas y ventanas',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 45,
    nombre: 'Imprimante Blanco x 1 Galón',
    categoria: 'pintura',
    marca: 'Vencedor',
    precio: 42.00,
    descripcion: 'Imprimante sellador para muros nuevos',
    uso: 'Sellado antes de pintar',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 46,
    nombre: 'Brocha 4" Cerda Natural',
    categoria: 'pintura',
    marca: 'Condor',
    precio: 12.00,
    descripcion: 'Brocha profesional para pintura',
    uso: 'Aplicación de pintura en muros',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 47,
    nombre: 'Rodillo con Bandeja 9"',
    categoria: 'pintura',
    marca: 'Condor',
    precio: 18.00,
    descripcion: 'Set de rodillo con bandeja plástica',
    uso: 'Pintura rápida de grandes superficies',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },

  // Electricidad
  {
    id: 48,
    nombre: 'Cable THW 2.5mm x 100m',
    categoria: 'electricidad',
    marca: 'Indeco',
    precio: 125.00,
    descripcion: 'Cable eléctrico para instalaciones',
    uso: 'Instalaciones eléctricas residenciales',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 49,
    nombre: 'Interruptor Termomagnético 20A',
    categoria: 'electricidad',
    marca: 'Schneider',
    precio: 28.00,
    descripcion: 'Breaker de protección 20 amperios',
    uso: 'Protección de circuitos eléctricos',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: false
  },
  {
    id: 50,
    nombre: 'Foco LED 9W Luz Blanca',
    categoria: 'electricidad',
    marca: 'Philips',
    precio: 8.50,
    descripcion: 'Foco LED de bajo consumo',
    uso: 'Iluminación eficiente',
    stock: true,
    imagen: 'assets/images/category_fertilizers_1767212472116.png',
    destacado: true
  }
];

// CategorÃ­as principales y subcategorÃ­as
const categoriasPrincipales = [
  { id: 'todos', nombre: 'Todos los Productos', icono: '' },
  { id: 'agro', nombre: 'Agro', icono: '' },
  { id: 'construccion', nombre: 'ConstrucciÃ³n', icono: '' }
];

const categorias = [
  { id: 'todos', nombre: 'Todos los Productos', icono: '', principal: null },

  // CategorÃ­as AGRO
  { id: 'agro', nombre: 'Agro', icono: '', principal: true },
  { id: 'fertilizantes', nombre: 'Fertilizantes', icono: '', principal: 'agro' },
  { id: 'semillas', nombre: 'Semillas', icono: '', principal: 'agro' },
  { id: 'pesticidas', nombre: 'Pesticidas', icono: '', principal: 'agro' },
  { id: 'herramientas-agro', nombre: 'Herramientas AgrÃ­colas', icono: '', principal: 'agro' },

  // CategorÃ­as CONSTRUCCIÃ“N
  { id: 'construccion', nombre: 'ConstrucciÃ³n', icono: '', principal: true },
  { id: 'materiales', nombre: 'Materiales de ConstrucciÃ³n', icono: '', principal: 'construccion' },
  { id: 'herramientas-construccion', nombre: 'Herramientas', icono: '', principal: 'construccion' },
  { id: 'pintura', nombre: 'Pintura y Acabados', icono: '', principal: 'construccion' },
  { id: 'electricidad', nombre: 'Electricidad', icono: '', principal: 'construccion' }
];

// ============================================
// FUNCIONES DE PRODUCTOS
// ============================================

// Obtener todos los productos
function obtenerProductos() {
  return productos;
}

// Obtener productos destacados
function obtenerProductosDestacados() {
  return productos.filter(p => p.destacado);
}

// Obtener producto por ID
function obtenerProductoPorId(id) {
  return productos.find(p => p.id === parseInt(id));
}

// Filtrar productos por categoria
function filtrarPorCategoria(categoria) {
  if (categoria === 'todos') {
    return productos;
  }

  // Si es una categoria principal (agro o construccion)
  if (categoria === 'agro' || categoria === 'construccion') {
    // Obtener todas las subcategorias de esta categoria principal
    const subcategorias = categorias
      .filter(cat => cat.principal === categoria)
      .map(cat => cat.id);

    // Filtrar productos que pertenezcan a cualquiera de las subcategorias
    return productos.filter(p => subcategorias.includes(p.categoria));
  }

  // Filtrado normal por subcategoria
  return productos.filter(p => p.categoria === categoria);
}

// Buscar productos
function buscarProductos(query) {
  const searchTerm = query.toLowerCase();
  return productos.filter(p =>
    p.nombre.toLowerCase().includes(searchTerm) ||
    p.descripcion.toLowerCase().includes(searchTerm) ||
    p.marca.toLowerCase().includes(searchTerm)
  );
}

// Renderizar productos en grid
function renderizarProductos(productosArray, contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  if (productosArray.length === 0) {
    contenedor.innerHTML = '<p class="text-center">No se encontraron productos.</p>';
    return;
  }

  contenedor.innerHTML = productosArray.map(producto => `
    <div class="card product-card">
      <div class="product-badge ${producto.stock ? 'badge-stock' : 'badge-out-of-stock'}">
        ${producto.stock ? 'Disponible' : 'Agotado'}
      </div>
      <img src="${producto.imagen}" alt="${producto.nombre}" class="card-img">
      <div class="card-body">
        <p class="product-brand">${producto.marca}</p>
        <h3 class="card-title">${producto.nombre}</h3>
        <p class="card-text">${producto.descripcion}</p>
        <p class="product-price">${formatPrice(producto.precio)}</p>
      </div>
      <div class="card-footer">
        <button 
          class="btn btn-primary btn-sm" 
          onclick="agregarAlCarrito(${producto.id})"
          ${!producto.stock ? 'disabled' : ''}
        >
          ${producto.stock ? 'ðŸ›’ Comprar' : 'Sin Stock'}
        </button>
        <button 
          class="btn btn-outline btn-sm" 
          onclick="verDetalleProducto(${producto.id})"
        >
          Ver Detalles
        </button>
      </div>
    </div>
  `).join('');
}

// Ver detalle de producto en modal
function verDetalleProducto(id) {
  const producto = obtenerProductoPorId(id);
  if (!producto) return;

  const modalContent = `
    <div class="modal-header">
      <h2 class="modal-title">${producto.nombre}</h2>
      <button class="modal-close" onclick="closeModal('productoModal')">&times;</button>
    </div>
    <div class="modal-body">
      <img src="${producto.imagen}" alt="${producto.nombre}" style="width: 100%; border-radius: var(--border-radius-md); margin-bottom: var(--spacing-lg);">
      <p><strong>Marca:</strong> ${producto.marca}</p>
      <p><strong>CategorÃ­a:</strong> ${producto.categoria}</p>
      <p><strong>DescripciÃ³n:</strong> ${producto.descripcion}</p>
      <p><strong>Uso recomendado:</strong> ${producto.uso}</p>
      <p class="product-price">${formatPrice(producto.precio)}</p>
      <p class="badge ${producto.stock ? 'badge-success' : 'badge-danger'}">
        ${producto.stock ? 'En Stock' : 'Agotado'}
      </p>
    </div>
    <div class="modal-footer">
      <button class="btn btn-outline" onclick="closeModal('productoModal')">Cerrar</button>
      <button 
        class="btn btn-primary" 
        onclick="agregarAlCarrito(${producto.id}); closeModal('productoModal');"
        ${!producto.stock ? 'disabled' : ''}
      >
        Agregar al Carrito
      </button>
    </div>
  `;

  let modal = document.getElementById('productoModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'productoModal';
    modal.className = 'modal';
    modal.innerHTML = '<div class="modal-content"></div>';
    document.body.appendChild(modal);
  }

  modal.querySelector('.modal-content').innerHTML = modalContent;
  openModal('productoModal');
}

// Inicializar filtros de categorÃ­a
function initFiltrosCategoria() {
  const filtrosContainer = document.getElementById('filtrosCategoria');
  if (!filtrosContainer) return;

  filtrosContainer.innerHTML = categorias.map(cat => `
    <button 
      class="btn btn-outline filter-btn ${cat.id === 'todos' ? 'active' : ''}" 
      data-categoria="${cat.id}"
      onclick="filtrarProductos('${cat.id}')"
    >
      ${cat.icono} ${cat.nombre}
    </button>
  `).join('');
}

// Filtrar productos (llamada desde botones)
function filtrarProductos(categoria) {
  const productosFiltrados = filtrarPorCategoria(categoria);
  renderizarProductos(productosFiltrados, 'productosGrid');

  // Actualizar botones activos
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.categoria === categoria);
  });
}

// Inicializar bÃºsqueda
function initBusqueda() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  searchInput.addEventListener('input', debounce(function (e) {
    const resultados = buscarProductos(e.target.value);
    renderizarProductos(resultados, 'productosGrid');
  }, 300));
}


