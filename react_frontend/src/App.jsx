import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Import components
import HomePage from './components/HomePage';
import ProductDetail from './components/ProductDetail';
import AddProduct from './components/AddProduct';
import Cart from './components/Cart';

const API_BASE = 'http://localhost:8080';

function App() {
  // State for different sections
  const [phones, setPhones] = useState([]);
  const [selectedPhone, setSelectedPhone] = useState(null);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Navigation state
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'product', 'add', 'cart'

  // Fetch all phones
  const fetchPhones = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get(`${API_BASE}/phones`);
      setPhones(res.data);
    } catch (err) {
      setError('Failed to fetch phones');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPhones();
  }, []);

  // Navigation handlers
  const handleProductClick = (phone) => {
    setSelectedPhone(phone);
    setCurrentPage('product');
  };

  const handleAddProductClick = () => {
    setCurrentPage('add');
  };

  const handleCartClick = () => {
    setCurrentPage('cart');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedPhone(null);
  };

  const handleBackToProducts = () => {
    setCurrentPage('home');
  };

  // Cart handlers
  const handleAddToCart = (cartItem) => {
    setCart([...cart, cartItem]);
    setCurrentPage('home');
  };

  const handleRemoveFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const handleProductAdded = () => {
    fetchPhones();
  };

  // Render different pages based on currentPage state
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage 
            phones={phones}
            onProductClick={handleProductClick}
            onAddProductClick={handleAddProductClick}
            loading={loading}
            error={error}
          />
        );
      
      case 'product':
        return (
          <ProductDetail 
            product={selectedPhone}
            onBack={handleBackToProducts}
            onAddToCart={handleAddToCart}
            loading={loading}
            error={error}
          />
        );
      
      case 'add':
        return (
          <AddProduct 
            onBack={handleBackToProducts}
            onProductAdded={handleProductAdded}
          />
        );
      
      case 'cart':
        return (
          <Cart 
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onBack={handleBackToProducts}
          />
        );
      
      default:
        return (
          <HomePage 
            phones={phones}
            onProductClick={handleProductClick}
            onAddProductClick={handleAddProductClick}
            loading={loading}
            error={error}
          />
        );
    }
  };

  return (
    <div className="app">
      {/* Navigation Header */}
      <nav className="app-nav">
        <div className="nav-content">
          <h1 className="nav-title" onClick={handleBackToHome}>
            Phono-commerce
          </h1>
          <div className="nav-actions">
            <button 
              className="nav-btn"
              onClick={handleBackToHome}
            >
              Products
            </button>
            <button 
              className="nav-btn cart-btn"
              onClick={handleCartClick}
            >
              Cart ({cart.length})
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="app-main">
        {renderCurrentPage()}
      </main>
    </div> 
  );
}

export default App;