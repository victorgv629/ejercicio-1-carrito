import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/products.js';

/**
 * Componente hijo del carrito.
 * Recibe `items` y los callbacks `onRemove` / `onChangeQuantity` por props.
 * No modifica el estado directamente: notifica al padre (App), que usa this.setState.
 */
export default class Cart extends Component {
  render() {
    const { items, onRemove, onChangeQuantity } = this.props;
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    if (items.length === 0) {
      return (
        <div className="container py-5 text-center">
          <div className="display-1">🛍️</div>
          <h1 className="h3 mt-3">Tu carrito está vacío</h1>
          <p className="text-muted">Agrega productos desde el catálogo para verlos aquí.</p>
          <Link className="btn btn-primary mt-2" to="/productos">
            Ir a productos
          </Link>
        </div>
      );
    }

    return (
      <div className="container py-5">
        <h1 className="h2 mb-4">Tu carrito ({itemCount} {itemCount === 1 ? 'producto' : 'productos'})</h1>
        <div className="row g-4">
          <div className="col-lg-8">
            <ul className="list-group shadow-sm">
              {items.map((item) => (
                <li key={item.id} className="list-group-item d-flex align-items-center gap-3 py-3">
                  <img src={item.image} alt={item.name} className="cart-thumb rounded" />
                  <div className="flex-grow-1">
                    <h6 className="mb-1">{item.name}</h6>
                    <small className="text-muted">{formatPrice(item.price)} c/u</small>
                  </div>
                  <div className="btn-group btn-group-sm" role="group" aria-label={`Cantidad de ${item.name}`}>
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => onChangeQuantity(item.id, -1)}
                      aria-label="Disminuir cantidad"
                    >
                      −
                    </button>
                    <span className="btn btn-light disabled px-3">{item.quantity}</span>
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => onChangeQuantity(item.id, 1)}
                      aria-label="Aumentar cantidad"
                    >
                      +
                    </button>
                  </div>
                  <strong className="ms-2 text-nowrap">{formatPrice(item.price * item.quantity)}</strong>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Eliminar ${item.name}`}
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-4">
            <aside className="card shadow-sm">
              <div className="card-body">
                <h2 className="h5 card-title">Resumen</h2>
                <dl className="row mb-0">
                  <dt className="col-7">Productos</dt>
                  <dd className="col-5 text-end">{itemCount}</dd>
                  <dt className="col-7 fw-bold">Total</dt>
                  <dd className="col-5 text-end fw-bold text-primary">{formatPrice(total)}</dd>
                </dl>
                <button type="button" className="btn btn-success w-100 mt-3" onClick={() => alert('¡Compra simulada con éxito!')}>
                  Finalizar compra
                </button>
                <Link to="/productos" className="btn btn-link w-100 mt-2">
                  Seguir comprando
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </div>
    );
  }
}
