import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Swimwear() {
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
    { id: 601, name: 'One Piece Swimsuit', price: 1999, img: 'https://i.pinimg.com/1200x/f5/80/34/f58034b7245ba333c5294437881f4f08.jpg', category: 'One Piece' },
    { id: 602, name: 'Bikini Set', price: 1499, img: 'https://i.pinimg.com/1200x/f8/5d/8c/f85d8cefbfe61786514326330ee74156.jpg', category: 'Bikini' },
    { id: 603, name: 'High Waist Bikini', price: 1699, img: 'https://i.pinimg.com/736x/32/c6/ba/32c6bace83b503a85cd14aea5d893df4.jpg', category: 'Bikini' },
    { id: 604, name: 'Tankini Set', price: 1799, img: 'https://i.pinimg.com/1200x/83/5c/a7/835ca76b6012e213cfb6ecdf4edf7121.jpg', category: 'Tankini' },
    { id: 605, name: 'Cover Up Dress', price: 999, img: 'https://i.pinimg.com/736x/8c/64/5b/8c645bb08a4b28ad86939ff9acce3354.jpg', category: 'Cover Ups' },
    { id: 606, name: 'Swim Shorts', price: 799, img: 'https://i.pinimg.com/1200x/ec/26/c3/ec26c3e470bebb7ccae8f3f69f1552e8.jpg', category: 'Shorts' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `🏖️ Beach Ready! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Sun, sand & style! ☀️`,
      `🌊 Make a Splash! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Dive into summer! 🏊‍♀️`,
      `☀️ Summer Vibes! ${product.name} in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

Pool party perfection! 🍹`,
      `🐚 Coastal Chic! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Beach babe approved! 😎`,
      `🌴 Tropical Style! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Vacation mode ON! 🥥`,
      `💦 Swim in Style! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Make waves! 🌊`
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
    navigate('/cart');
  };

  const handleImageClick = (category) => {
    const categoryRoutes = {
      'One Piece': '/onepiece',
      'Bikini': '/bikini',
      'Tankini': '/tankini',
      'Cover Ups': '/coverups',
      'Shorts': '/swimshorts'
    };
    navigate(categoryRoutes[category] || '/swimwear');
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
          <h1>Swimwear Collection</h1>
          <p>Make a splash with our stunning swimwear collection</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Swimwear ({products.length} items)</h2>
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

export default Swimwear;
