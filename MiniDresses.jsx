import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function MiniDresses() {
  const navigate = useNavigate();
  const { addToCart, getCartCount } = useCart();
  const handleLogout = () => { localStorage.removeItem('user'); navigate('/login'); };
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const products = [
    { id: 2101, name: 'Black Mini Dress', price: 1799, img: 'https://i.pinimg.com/736x/fb/2f/9b/fb2f9bc5b002cd973830c1e23ee51eab.jpg', category: 'Mini Dresses', vendor: 'UrbanSway' },
    { id: 2102, name: 'Sequin Mini Dress', price: 2299, img: 'https://i.pinimg.com/736x/a5/3b/4f/a53b4ffde560d61ee3c4ab3516f975af.jpg', category: 'Mini Dresses', vendor: 'StyleBloom' },
    { id: 2103, name: 'Velvet Mini Dress', price: 1999, img: 'https://i.pinimg.com/736x/43/b9/28/43b9289f3c1bee95b88a7a0c98e00711.jpg', category: 'Mini Dresses', vendor: 'SugarThreads' },
    { id: 2104, name: 'Lace Mini Dress', price: 1899, img: 'https://i.pinimg.com/1200x/c1/d5/37/c1d537768dcf6399a7bf1c004be9ad57.jpg', category: 'Mini Dresses', vendor: 'UrbanSway' },
    { id: 2105, name: 'Leather Mini Dress', price: 2499, img: 'https://i.pinimg.com/1200x/f6/a4/84/f6a484efb4d13ac3ed6501bb35f65f7c.jpg', category: 'Mini Dresses', vendor: 'StyleBloom' },
    { id: 2106, name: 'Satin Mini Dress', price: 2099, img: 'https://i.pinimg.com/1200x/a9/8b/71/a98b71a4c95d15eb1b3b891850c7017a.jpg', category: 'Mini Dresses', vendor: 'SugarThreads' },
    { id: 2107, name: 'Knit Mini Dress', price: 1699, img: 'https://i.pinimg.com/1200x/3f/31/62/3f3162bdc577dd5e5e4ac92aff49bdfb.jpg', category: 'Mini Dresses', vendor: 'UrbanSway' },
    { id: 2108, name: 'Cut-Out Mini Dress', price: 2199, img: 'https://i.pinimg.com/1200x/8b/d4/41/8bd4413a10d00298646e1a5b04b4e9b7.jpg', category: 'Mini Dresses', vendor: 'StyleBloom' },
  ];

  // State for size selection
  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeChange = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    addToCart(productWithSize);
    alert(`💃 Chic & Sexy! ${product.name} (Size: ${productWithSize.size}) added!\nPrice: ₹${product.price}\n\nShow off your style! ✨`);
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
          <h1>Mini Dresses Collection</h1>
          <p>Short and stylish mini dresses for a bold look</p>
        </div>
        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Mini Dresses ({products.length} items)</h2>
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
              <li><a href="#dresses">Dresses</a></li>
              <li><a href="#tops">Tops & Blouses</a></li>
              <li><a href="#bottoms">Bottoms & Skirts</a></li>
              <li><a href="#outerwear">Outerwear</a></li>
              <li><a href="#ethnic">Ethnic Wear</a></li>
              <li><a href="#lingerie">Lingerie & Sleepwear</a></li>
              <li><a href="#activewear">Activewear</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="#shipping">Shipping Information</a></li>
              <li><a href="#returns">Returns & Exchanges</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#size-guide">Size Guide</a></li>
              <li><a href="#track-order">Track Your Order</a></li>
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
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#shipping">Shipping Policy</a>
            <a href="#returns">Return Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default MiniDresses;
