import React from 'react';
import './HomePage.css';

function HomePage({ phones, onProductClick, onAddProductClick, loading, error }) {
  return (
    <div className="home-page">
      <div className="home-header">
        <h1>Phono-commerce</h1>
        <button className="add-product-btn" onClick={onAddProductClick}>
          Add New Product
        </button>
      </div>
      
      <div className="products-section">
        <h2>Available Products</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <div className="products-list">
            {phones.length === 0 ? (
              <p className="no-products">No products available</p>
            ) : (
              phones.map(phone => (
                <div 
                  key={phone.id} 
                  className="product-item"
                  onClick={() => onProductClick(phone)}
                >
                  <h3>{phone.name}</h3>
                  <p className="product-description">{phone.description}</p>
                  <div className="product-price">
                    Starting from ₹{phone.basePrice}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage; 