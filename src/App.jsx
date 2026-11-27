import React, { Component } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProductList from './components/ProductList.jsx';
import Cart from './components/Cart.jsx';

/**
 * Componente raíz (clase).
 * Mantiene el estado del carrito con this.setState y lo comparte con las rutas
 * mediante props. Así el carrito no se pierde al navegar entre páginas.
 */
export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cart: [],
    };

    // Enlazamos los callbacks que se pasarán a los componentes hijos.
    this.handleAddToCart = this.handleAddToCart.bind(this);
    this.handleRemoveFromCart = this.handleRemoveFromCart.bind(this);
    this.handleChangeQuantity = this.handleChangeQuantity.bind(this);
  }

  handleAddToCart(product) {
    // Comunicación hijo -> padre: ProductItem llama a este método.
    this.setState((prevState) => {
      const existingItem = prevState.cart.find((item) => item.id === product.id);
      const cart = existingItem
        ? prevState.cart.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...prevState.cart, { ...product, quantity: 1 }];

      return { cart };
    });
  }

  handleRemoveFromCart(id) {
    this.setState((prevState) => ({
      cart: prevState.cart.filter((item) => item.id !== id),
    }));
  }

  handleChangeQuantity(id, delta) {
    this.setState((prevState) => {
      const cart = prevState.cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0);

      return { cart };
    });
  }

  render() {
    const { cart } = this.state;
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">
          <Navbar itemCount={itemCount} />
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Navigate to="/productos" replace />} />
              <Route
                path="/productos"
                element={<ProductList cart={cart} onAdd={this.handleAddToCart} />}
              />
              <Route
                path="/carrito"
                element={
                  <Cart
                    items={cart}
                    onRemove={this.handleRemoveFromCart}
                    onChangeQuantity={this.handleChangeQuantity}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/productos" replace />} />
            </Routes>
          </main>
          <footer className="bg-dark text-white-50 py-3 text-center small">
            Ejercicio 1 · Programación de Componentes · React + Bootstrap
          </footer>
        </div>
      </BrowserRouter>
    );
  }
}
