# Ejercicio 1 — Catálogo y carrito de compras

Proyecto React que cumple el **Ejercicio 1** del examen `PROC0923_EX`: crear un proyecto React, diseñar componentes padre/hijo, listar productos con `map()`, manejar comunicación por `props` y *callbacks*, y actualizar el carrito con `this.setState({})`.

## Requisitos cumplidos

| Requisito | Dónde se implementa |
| --- | --- |
| Proyecto React con Vite | `package.json`, `vite.config.js` |
| Componentes funcionales y de clase | Todos los componentes son de clase; se usa `React` moderno con JSX |
| Padre: lista de productos | `src/components/ProductList.jsx` |
| Hijo: renderiza producto y botón | `src/components/ProductItem.jsx` |
| `map()` para listar productos | `ProductList.jsx` → `filteredProducts.map(...)` |
| Comunicación padre → hijo | `product` y `onAdd` se pasan por props |
| Comunicación hijo → padre | `ProductItem` llama a `this.props.onAdd(product)` |
| Estado del carrito con `this.setState` | `src/App.jsx` (`handleAddToCart`, `handleRemoveFromCart`, `handleChangeQuantity`) |
| Ciclo de vida | `componentDidMount`, `componentDidUpdate`, `componentWillUnmount` en `ProductList.jsx` |
| Eventos | `onClick`, `onChange` en los componentes |
| Enrutamiento | `react-router-dom`: `/productos`, `/carrito`, redirección desde `/` |
| Estilos | Bootstrap 5 + `src/styles/styles.css` |
| Imágenes | `public/images/*.svg` (incluidas en el ZIP) |

## Estructura

```
ejercicio-1-carrito/
├── public/
│   └── images/            # ilustraciones SVG de los productos
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductItem.jsx
│   │   └── Cart.jsx
│   ├── data/products.js   # catálogo + formato de precios
│   ├── styles/styles.css
│   ├── App.jsx            # estado global del carrito y rutas
│   └── main.jsx
├── index.html
├── netlify.toml
└── README.md
```

## Ejecución local

```bash
npm install
npm run dev
```

Abre http://localhost:5173. Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Despliegue en Netlify

Opción A — desde GitHub:

1. Crea un repositorio y sube esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Ejercicio 1: carrito React"
   git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
   git push -u origin main
   ```
2. En Netlify → *Add new site* → *Import an existing project* → elige el repo.
3. Netlify detecta `netlify.toml`: build `npm run build`, publicación `dist`.
4. La regla `/* → /index.html` permite que las rutas funcionen al recargar.

Opción B — arrastrar la carpeta `dist` a https://app.netlify.com/drop.

## Video de presentación (sugerencia de guion, 2–3 min)

1. Mostrar el catálogo y explicar qué hace `ProductList` (padre) y `ProductItem` (hijo).
2. Agregar productos y explicar el callback `onAdd` y el `setState` en `App`.
3. Navegar al carrito, cambiar cantidades y eliminar items.
4. Mostrar el repositorio de GitHub y la URL de Netlify.
