import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Pants() {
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
    { id: 5001, name: 'Yoga Pants', price: 1499, img: 'https://i.pinimg.com/1200x/a4/5b/bf/a45bbfd042f8c5002a22ea0ae3c3e7ab.jpg', category: 'Pants', vendor: 'UrbanSway' },
    { id: 5002, name: 'Leggings', price: 1299, img: 'https://i.pinimg.com/1200x/34/03/0d/34030d919c6d87238727c371195b9f99.jpg', category: 'Pants', vendor: 'StyleBloom' },
    { id: 5003, name: 'Running Tights', price: 1699, img: 'https://i.pinimg.com/736x/8a/c2/5f/8ac25f3dbb66d6c6a0aa988528e6d888.jpg', category: 'Pants', vendor: 'SugarThreads' },
    { id: 5004, name: 'High Waist Leggings', price: 1599, img: 'https://i.pinimg.com/736x/6d/7c/f0/6d7cf0ac6faddb259f0dc1aab42b3977.jpg', category: 'Pants', vendor: 'UrbanSway' },
    { id: 5005, name: 'Compression Pants', price: 1399, img: 'https://i.pinimg.com/1200x/37/60/9e/37609e6f66cd97d752e59dfa2550b456.jpg', category: 'Pants', vendor: 'StyleBloom' },
    { id: 5006, name: 'Jogger Pants', price: 1799, img: 'https://i.pinimg.com/736x/53/3d/7e/533d7ed9dd2e4561ead784c6f1d49040.jpg', category: 'Pants', vendor: 'SugarThreads' },
    { id: 5007, name: 'Cropped Leggings', price: 1199, img: 'https://i.pinimg.com/1200x/49/93/21/4993217400dca84592351c8825615ee4.jpg', category: 'Pants', vendor: 'UrbanSway' },
    { id: 5008, name: 'Wide Leg Pants', price: 1899, img: 'https://i.pinimg.com/1200x/00/d0/d3/00d0d3df037431e7e29088354c23cbf7.jpg', category: 'Pants', vendor: 'StyleBloom' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    alert(`💪 Power Move! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Flex in comfort! ✨`);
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
          <h1>Pants Collection</h1>
          <p>Flexible and comfortable pants for all your activities</p>
        </div>
        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Pants ({products.length} items)</h2>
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
            <p>Your trusted online destination for premium women's clothing. We offer the latest trends and timeless classics.</p>
            <div className="social-icons">
              <a href="#facebook">📘 Facebook</a>
              <a href="#instagram">📷 Instagram</a>
              <a href="#twitter">🐦 Twitter</a>
              <a href="#pinterest">📌 Pinterest</a>
            </div>
            <div className="payment-methods">
              <span>💳</span>
              <span>🔒</span>
              <span>🛒</span>
              <span>💳</span>
            </div>
          </div>

          <div className="footer-section">
            <h3>Shop Categories</h3>
            <ul>
              <li><a href="/dresses">Dresses</a></li>
              <li><a href="/tops">Tops & Blouses</a></li>
              <li><a href="/bottomwear">Bottoms & Skirts</a></li>
              <li><a href="/outerwear">Outerwear</a></li>
              <li><a href="/ethnicwear">Ethnic Wear</a></li>
              <li><a href="/innerwear">Lingerie & Sleepwear</a></li>
              <li><a href="/activewear">Activewear</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/shipping">Shipping Information</a></li>
              <li><a href="/returns">Returns & Exchanges</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/size-guide">Size Guide</a></li>
              <li><a href="/track-order">Track Your Order</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Stay Connected</h3>
            <p>Subscribe to our newsletter for the latest updates and offers.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button type="submit">Subscribe</button>
            </div>
            <div className="contact-info">
              <p>📍 123 Fashion Street, Solapur 413001</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ support@eshop.com</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 GlowCart. All rights reserved.</p>
          <div className="footer-links">
            <a href="/faq">Privacy Policy</a>
            <a href="/faq">Terms of Service</a>
            <a href="/shipping">Shipping Policy</a>
            <a href="/returns">Return Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Pants;
