import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function CoverUps() {
  const navigate = useNavigate();
  const { addToCart, getCartCount } = useCart();
  const handleLogout = () => { localStorage.removeItem('user'); navigate('/login'); };
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeChange = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const products = [
    { id: 6301, name: 'Cover Up Dress', price: 999, img: 'https://i.pinimg.com/736x/8c/64/5b/8c645bb08a4b28ad86939ff9acce3354.jpg', category: 'Cover Ups', vendor: 'UrbanSway' },
    { id: 6302, name: 'Beach Kaftan', price: 1299, img: '  https://i.pinimg.com/736x/ad/8a/af/ad8aaff8076f7bbc209fc07bb3140613.jpg ', category: 'Cover Ups', vendor: 'StyleBloom' },
    { id: 6303, name: 'Lace Cover Up', price: 1199, img: 'https://i.pinimg.com/1200x/56/b0/9d/56b09dc378b3c0644b284ba531010cc1.jpg', category: 'Cover Ups', vendor: 'SugarThreads' },
    { id: 6304, name: 'Sarong Cover Up', price: 899, img: 'https://i.pinimg.com/736x/5b/62/2a/5b622a2b422b7c20cff7fdce80c178e3.jpg', category: 'Cover Ups', vendor: 'UrbanSway' },
    { id: 6305, name: 'Crochet Cover Up', price: 1399, img: 'https://i.pinimg.com/736x/8d/d0/d4/8dd0d4209edcbf89ef79c9e4e3f33829.jpg', category: 'Cover Ups', vendor: 'StyleBloom' },
    { id: 6306, name: 'Kimono Cover Up', price: 1499, img: ' https://i.pinimg.com/736x/3e/b3/f7/3eb3f750e22f6856d0e50d55a3c7cc65.jpg ', category: 'Cover Ups', vendor: 'SugarThreads' },
    { id: 6307, name: 'Tunic Cover Up', price: 1099, img: 'https://i.pinimg.com/736x/81/06/df/8106df0bd9b1172f828d051fae85bd40.jpg', category: 'Cover Ups', vendor: 'UrbanSway' },
    { id: 6308, name: 'Maxi Cover Up', price: 1599, img: 'https://i.pinimg.com/736x/21/8a/62/218a62cdfdc310ec6e160d744403b802.jpg', category: 'Cover Ups', vendor: 'StyleBloom' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    alert(`☀️ Beach Chic! ${product.name} (Size: ${productWithSize.size}) added!\nPrice: ₹${product.price}\n\nCover up in style! ✨`);
    navigate('/cart');
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo" onClick={() => navigate('/home')}>🛒 GlowCart</div>
          <ul className="nav-menu">
            <li><a href="/home">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/cart">🛒 Cart {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}</a></li>
            <li className="dropdown">
              <a href="#categories" className="active">Categories ▼</a>
              <ul className="dropdown-menu">
                <li><a href="/tops">Tops & Shirts</a></li>
                <li><a href="/dresses">Dresses</a></li>
                <li><a href="/bottomwear">Bottom Wear</a></li>
                <li><a href="/outerwear">Outerwear</a></li>
                <li><a href="/ethnicwear">Ethnic Wear</a></li>
                <li><a href="/innerwear">Innerwear</a></li>
                <li><a href="/activewear">Activewear</a></li>
                <li><a href="/swimwear">Swimwear</a></li>
              </ul>
            </li>
          </ul>
          <div className="nav-actions">
            <button className="user-btn">👤 {user.username || user.email || 'User'}</button>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </nav>

      <main className="dresses-main">
        <div className="dresses-hero">
          <h1>Cover Ups Collection</h1>
          <p>Stylish cover-ups for your beach days</p>
        </div>
        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Cover Ups ({products.length} items)</h2>
              <select className="sort-select">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>
            <div className="dresses-grid">
              {products.map(product => (
                <div key={product.id} className="dress-card">
                  <div className="dress-img">
                    <img src={product.img} alt={product.name} />
                    <span className="vendor-badge">{product.vendor}</span>
                  </div>
                  <div className="dress-info">
                    <p className="dress-category">{product.category}</p>
                    <h4>{product.name}</h4>
                    <p className="dress-price">₹{product.price}</p>
                    <div className="size-selector">
                      <label>Size:</label>
                      <select value={selectedSizes[product.id] || 'M'} onChange={(e) => handleSizeChange(product.id, e.target.value)}>
                        <option value="XS">XS</option>
                        <option value="S">S</option>
                        <option value="M">M</option>
                        <option value="L">L</option>
                        <option value="XL">XL</option>
                      </select>
                    </div>
                    <div className="dress-rating">⭐⭐⭐⭐⭐ <span>(4.5)</span></div>
                    <div className="card-buttons">
                      <button className="add-cart-btn" onClick={() => handleAddToCart(product)}>Add to Cart</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About GlowCart</h3>
            <p>Your trusted online destination for premium women's clothing.</p>
          </div>
          <div className="footer-section">
            <h3>Shop</h3>
            <ul><li><a href="#dresses">Dresses</a></li><li><a href="#tops">Tops & Shirts</a></li></ul>
          </div>
          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul><li><a href="/contact">Contact Us</a></li><li><a href="#shipping">Shipping Information</a></li></ul>
          </div>
          <div className="footer-section">
            <h3>Contact Info</h3>
            <ul className="contact-info"><li>📍 123 Fashion Street, NY 10001</li><li>📞 +1 (555) 123-4567</li></ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 GlowCart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default CoverUps;
