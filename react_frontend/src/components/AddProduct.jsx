import React, { useState } from 'react';
import './AddProduct.css';

function AddProduct({ onBack, onProductAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    baseRam: 4,
    baseStorage: 64,
    basePrice: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (!formData.name || !formData.description || !formData.basePrice) {
      setError('All fields are required');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8080/phones', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          baseRam: formData.baseRam,
          baseStorage: formData.baseStorage,
          basePrice: parseInt(formData.basePrice)
        })
      });

      if (response.ok) {
        setSuccess('Product added successfully!');
        setFormData({
          name: '',
          description: '',
          baseRam: 4,
          baseStorage: 64,
          basePrice: ''
        });
        if (onProductAdded) {
          onProductAdded();
        }
      } else {
        setError('Failed to add product');
      }
    } catch (err) {
      setError('Failed to add product');
    }
    setLoading(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="add-product">
      <div className="add-product-header">
        <button className="back-btn" onClick={onBack}>
          ← Back to Products
        </button>
        <h1>Add New Product</h1>
      </div>

      <div className="add-product-content">
        <form className="add-product-form" onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="form-group">
            <label htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter product name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter product description"
              rows="4"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="baseRam">Base RAM</label>
              <select
                id="baseRam"
                name="baseRam"
                value={formData.baseRam}
                onChange={handleInputChange}
              >
                <option value={4}>4GB RAM</option>
                <option value={6}>6GB RAM</option>
                <option value={8}>8GB RAM</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="baseStorage">Base Storage</label>
              <select
                id="baseStorage"
                name="baseStorage"
                value={formData.baseStorage}
                onChange={handleInputChange}
              >
                <option value={64}>64GB Storage</option>
                <option value={128}>128GB Storage</option>
                <option value={256}>256GB Storage</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="basePrice">Base Price (₹) *</label>
            <input
              type="number"
              id="basePrice"
              name="basePrice"
              value={formData.basePrice}
              onChange={handleInputChange}
              placeholder="Enter base price"
              min="0"
              required
            />
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="cancel-btn" 
              onClick={onBack}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="submit-btn"
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProduct; 