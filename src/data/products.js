// Datos estáticos del catálogo. En un proyecto real vendrían de una API/Firestore.
export const PRODUCTS = [
  {
    id: 1,
    name: 'Laptop Educativa',
    category: 'Tecnología',
    description: 'Portátil ligero ideal para clases y proyectos.',
    price: 649900,
    image: '/images/laptop.jpg',
  },
  {
    id: 2,
    name: 'Mochila Escolar',
    category: 'Accesorios',
    description: 'Compartimento acolchado para notebook de 15".',
    price: 24990,
    image: '/images/mochila.jpg',
  },
  {
    id: 3,
    name: 'Cuaderno A5',
    category: 'Papelería',
    description: '120 hojas, tapas duras y banda elástica.',
    price: 6990,
    image: '/images/cuaderno.jpg',
  },
  {
    id: 4,
    name: 'Auriculares Bluetooth',
    category: 'Tecnología',
    description: 'Sonido claro y 20 horas de autonomía.',
    price: 39990,
    image: '/images/auriculares.jpg',
  },
  {
    id: 5,
    name: 'Botella Reutilizable',
    category: 'Accesorios',
    description: 'Acero inoxidable, 750 ml, tapa deportiva.',
    price: 12990,
    image: '/images/botella.jpg',
  },
  {
    id: 6,
    name: 'Set de Lápices',
    category: 'Papelería',
    description: 'Paquete de 12 lápices de grafito HB.',
    price: 8990,
    image: '/images/lapices.jpg',
  },
];

export const formatPrice = (value) =>
  new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
  }).format(value);
