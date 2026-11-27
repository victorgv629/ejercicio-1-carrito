import React, { Component } from 'react';
import { formatPrice } from '../data/products.js';

/**
 * Componente HIJO.
 * Recibe un producto por props y notifica al padre mediante el callback `onAdd`.
 * Es un componente presentacional (no tiene estado propio).
 */
export default class ProductItem extends Component {
  handleClick = () => {
    // Comunicación hijo -> padre: se llama la función recibida por props.
    this.props.onAdd(this.props.product);
  };

  render() {
    const { product } = this.props;

    return (
      <div className="col">
        <article className="card h-100 product-card shadow-sm">
          <img src={product.image} className="card-img-top" alt={product.name} />
          <div className="card-body d-flex flex-column">
            <span className="badge bg-info text-dark align-self-start mb-2">{product.category}</span>
            <h5 className="card-title">{product.name}</h5>
            <p className="card-text text-muted flex-grow-1">{product.description}</p>
            <p className="card-text fw-bold text-primary fs-5">{formatPrice(product.price)}</p>
            <button type="button" className="btn btn-primary w-100" onClick={this.handleClick}>
              Agregar al carrito
            </button>
          </div>
        </article>
      </div>
    );
  }
}
