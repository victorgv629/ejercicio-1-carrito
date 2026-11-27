import React, { Component } from 'react';
import ProductItem from './ProductItem.jsx';
import { PRODUCTS } from '../data/products.js';

/**
 * Componente PADRE de la lista de productos.
 * - Carga los productos con un retardo simulado en `componentDidMount`.
 * - Usa map() para renderizar cada producto con el componente hijo ProductItem.
 * - Filtra los resultados usando el estado local `search` (eventos onChange).
 * - Pasa el callback `onAdd` al hijo para comunicarse hacia arriba.
 * - El carrito vive en App y llega por props, por lo que se mantiene al cambiar de ruta.
 */
export default class ProductList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      products: [],
      search: '',
      loading: true,
      loadedAt: null,
    };

    this.handleSearchChange = this.handleSearchChange.bind(this);
  }

  // ---- Ciclo de vida ----
  componentDidMount() {
    // Simulamos una petición asíncrona para demostrar el ciclo de vida.
    this.loadTimer = setTimeout(() => {
      this.setState({
        products: PRODUCTS,
        loading: false,
        loadedAt: new Date().toLocaleTimeString('es-CL'),
      });
    }, 450);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.search !== this.state.search) {
      console.log('[ProductList] filtro actualizado:', this.state.search);
    }
  }

  componentWillUnmount() {
    clearTimeout(this.loadTimer);
  }
  // -----------------------

  handleSearchChange(event) {
    // Evento del formulario de búsqueda -> actualiza el estado con setState.
    this.setState({ search: event.target.value });
  }

  render() {
    const { products, search, loading, loadedAt } = this.state;
    const { onAdd } = this.props;
    const normalizedSearch = search.trim().toLowerCase();
    const filteredProducts = products.filter(
      (product) =>
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch)
    );

    return (
      <div className="container py-5">
        <header className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-3">
          <div>
            <h1 className="h2 mb-1">Catálogo de productos</h1>
            <p className="text-muted mb-0">
              {loading
                ? 'Cargando productos…'
                : `${filteredProducts.length} productos disponibles · cargados a las ${loadedAt}`}
            </p>
          </div>
          <div className="w-100" style={{ maxWidth: '22rem' }}>
            <label htmlFor="search" className="form-label small text-muted mb-1">
              Buscar por nombre o categoría
            </label>
            <input
              id="search"
              type="search"
              className="form-control"
              placeholder="Ej. tecnología"
              value={search}
              onChange={this.handleSearchChange}
            />
          </div>
        </header>

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando…</span>
            </div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="alert alert-info">No se encontraron productos con ese filtro.</div>
        ) : (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
            {/* map() para renderizar la lista de hijos */}
            {filteredProducts.map((product) => (
              <ProductItem key={product.id} product={product} onAdd={onAdd} />
            ))}
          </div>
        )}
      </div>
    );
  }
}
