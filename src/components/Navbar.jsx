import React, { Component } from 'react';
import { NavLink, Link } from 'react-router-dom';

/**
 * Componente de clase que muestra la navegación principal.
 * Demo de props: recibe `itemCount` desde el componente padre (App).
 */
export default class Navbar extends Component {
  render() {
    const { itemCount } = this.props;

    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/productos">
            🛒 Tienda React
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-lg-center">
              <li className="nav-item">
                <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/productos">
                  Productos
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/carrito">
                  Carrito{' '}
                  <span className="badge rounded-pill bg-primary" aria-label={`${itemCount} productos en el carrito`}>
                    {itemCount}
                  </span>
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}
