import React, { useState } from 'react';
import './ProductDetail.css';

function ProductDetail({ product, onBack, onAddToCart, loading, error }) {
  const [customizeConfig, setCustomizeConfig] = useState({
    ram: product.baseRam || 4,
    storage: product.baseStorage || 64,
    color: 'black'
  });
  const [finalPrice, setFinalPrice] = useState(null);
  const [priceLoading, setPriceLoading] = useState(false);

  const handleCheckPrice = async () => {
    setPriceLoading(true);
    setFinalPrice(null);
    
    try {
      const response = await fetch(`http://localhost:8080/phones/${product.id}/variant?ram=${customizeConfig.ram}&storage=${customizeConfig.storage}&color=${customizeConfig.color}`);
      const data = await response.json();
      console.log('API Response:', data); // Debug log
      
      // The backend returns an object with finalPrice property
      if (data && typeof data.finalPrice === 'number') {
        setFinalPrice(data.finalPrice);
      } else {
        console.error('Unexpected response format:', data);
        setFinalPrice(null);
      }
    } catch (err) {
      console.error('Failed to get price:', err);
      setFinalPrice(null);
    } finally {
      setPriceLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (finalPrice) {
      console.log('Adding to cart:', {
        id: Date.now(),
        product: product,
        config: { ...customizeConfig },
        price: finalPrice
      });
      onAddToCart({
        id: Date.now(),
        product: product,
        config: { ...customizeConfig },
        price: finalPrice
      });
    } else {
      console.error('Cannot add to cart: finalPrice is null');
    }
  };

  return (
    <div className="product-detail">
      <div className="product-detail-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Products
        </button>
        <h1>{product.name}</h1>
      </div>

      <div className="product-detail-content">
        <div className="product-info">
          <h2>Product Information</h2>
          <p className="product-description">{product.description}</p>
          <div className="product-specs">
            <div className="spec-item">
              <span className="spec-label">Base RAM:</span>
              <span className="spec-value">{product.baseRam}GB</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Base Storage:</span>
              <span className="spec-value">{product.baseStorage}GB</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Base Price:</span>
              <span className="spec-value">₹{product.basePrice}</span>
            </div>
          </div>
        </div>

        <div className="customization-section">
          <h2>Customize Your {product.name}</h2>
          
          <div className="customization-options">
            <div className="option-group">
              <label>RAM:</label>
              <select
                value={customizeConfig.ram}
                onChange={e => setCustomizeConfig({...customizeConfig, ram: parseInt(e.target.value)})}
              >
                {[4, 6, 8].map(ram => (
                  ram >= product.baseRam && (
                    <option key={ram} value={ram}>
                      {ram}GB RAM {ram === product.baseRam ? '(Base)' : ''}
                    </option>
                  )
                ))}
              </select>
            </div>

            <div className="option-group">
              <label>Storage:</label>
              <select
                value={customizeConfig.storage}
                onChange={e => setCustomizeConfig({...customizeConfig, storage: parseInt(e.target.value)})}
              >
                {[64, 128, 256].map(storage => (
                  storage >= product.baseStorage && (
                    <option key={storage} value={storage}>
                      {storage}GB Storage {storage === product.baseStorage ? '(Base)' : ''}
                    </option>
                  )
                ))}
              </select>
            </div>

            <div className="option-group">
              <label>Color:</label>
              <select
                value={customizeConfig.color}
                onChange={e => setCustomizeConfig({...customizeConfig, color: e.target.value})}
              >
                <option value="black">Black</option>
                <option value="white">White</option>
                <option value="blue">Blue</option>
                <option value="red">Red</option>
              </select>
            </div>
          </div>

          <button 
            className="check-price-btn" 
            onClick={handleCheckPrice}
            disabled={priceLoading}
          >
            {priceLoading ? 'Calculating...' : 'Calculate Price'}
          </button>

          {error && <div className="error-message">{error}</div>}

          {priceLoading && (
            <div className="loading-message">Calculating price...</div>
          )}

          {finalPrice && (
            <div className="price-result">
              <h3>Final Price: ₹{finalPrice}</h3>
              <div className="selected-config">
                <p>Selected Configuration:</p>
                <ul>
                  <li>RAM: {customizeConfig.ram}GB</li>
                  <li>Storage: {customizeConfig.storage}GB</li>
                  <li>Color: {customizeConfig.color}</li>
                </ul>
              </div>
              <button 
                className="add-to-cart-btn" 
                onClick={handleAddToCart}
              >
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail; 