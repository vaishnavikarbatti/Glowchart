import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Outerwear() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('categories');
  const { addToCart, getCartCount } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeChange = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const products = [
    { id: 301, name: 'Winter Jacket', price: 3499, img: 'https://i.pinimg.com/736x/ee/8e/df/ee8edfe7a2669dfafdb299c08d0a3abd.jpg', category: 'Jackets', vendor: 'UrbanSway' },
    { id: 302, name: 'Denim Jacket', price: 2499, img: 'https://i.pinimg.com/1200x/64/37/2e/64372ed2ec86f87d95dbd4dd8a225e93.jpg ', category: 'Jackets', vendor: 'StyleBloom' },
    { id: 303, name: 'Leather Coat', price: 5999, img: ' https://i.pinimg.com/1200x/44/2e/50/442e506b4ed1d990ca677e6faefc7f32.jpg', category: 'Coats', vendor: 'SugarThreads' },
    { id: 304, name: 'Trench Coat', price: 4499, img: ' https://i.pinimg.com/1200x/ff/97/ae/ff97ae9fd32bdeb4832e651a83ef7a29.jpg', category: 'Coats', vendor: 'UrbanSway' },
    { id: 305, name: 'Wool Blazer', price: 3499, img: ' https://i.pinimg.com/1200x/44/f9/73/44f973203ec8122a0f7b7a7a400d4103.jpg', category: 'Blazers', vendor: 'StyleBloom' },
    { id: 306, name: 'Puffer Jacket', price: 2999, img: ' https://i.pinimg.com/1200x/5f/3b/85/5f3b85996afb14e7d6fe301af59048ac.jpg', category: 'Jackets', vendor: 'SugarThreads' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `🧥 Bundle Up in Style! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Warm, cozy & fashionable! ❄️`,
      `☃️ Winter Ready! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Stay chic in the cold! 🌨️`,
      `🔥 Hot Pick! ${product.name} in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

Beat the chill with style! 💨`,
      `⛄ Cozy Vibes! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Perfect layering piece! 🧣`,
      `🌬️ Weather Proof Style! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Look good, feel good! ✨`,
      `❄️ Frost & Fashion! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Your new favorite jacket! 😍`
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
    navigate('/cart');
  };

  const handleImageClick = (category) => {
    const categoryRoutes = {
      'Jackets': '/jackets',
      'Coats': '/coats',
      'Blazers': '/blazers'
    };
    navigate(categoryRoutes[category] || '/outerwear');
  };

  return (
    <div className="home-container">
      {/* Navbar - Same as Dresses */}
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
          <h1>Outerwear Collection</h1>
          <p>Stay warm and stylish with our outerwear collection</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Outerwear ({products.length} items)</h2>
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
                  <div className="dress-img" onClick={() => handleImageClick(product.category)} style={{ cursor: 'pointer' }}>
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

export default Outerwear;
