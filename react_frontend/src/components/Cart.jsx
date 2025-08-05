import React from 'react';
import './Cart.css';

function Cart({ cart, onRemoveFromCart, onBack }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="cart">
        <div className="cart-header">
          <button className="back-btn" onClick={onBack}>
            ← Back to Products
          </button>
          <h1>Shopping Cart</h1>
        </div>
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button className="continue-shopping-btn" onClick={onBack}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Products
        </button>
        <h1>Shopping Cart ({cart.length} items)</h1>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-details">
                <h3>{item.product.name}</h3>
                <p className="cart-item-config">
                  {item.config.ram}GB RAM, {item.config.storage}GB Storage, {item.config.color}
                </p>
                <p className="cart-item-price">₹{item.price}</p>
              </div>
              <button 
                onClick={() => onRemoveFromCart(item.id)}
                className="remove-btn"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="cart-total">
            <h3>Total: ₹{total}</h3>
          </div>
          <div className="cart-actions">
            <button className="continue-shopping-btn" onClick={onBack}>
              Continue Shopping
            </button>
            <button className="checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart; 