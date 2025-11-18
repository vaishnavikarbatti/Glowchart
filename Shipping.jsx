import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './InfoPages.css';

function Shipping() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('');
  const { getCartCount } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo" onClick={() => navigate('/home')}>🛒 GlowCart</div>
          
          <ul className="nav-menu">
            <li><a href="/home">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/cart">🛒 Cart {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}</a></li>
            <li className="dropdown">
              <a href="#categories">Categories ▼</a>
              <ul className="dropdown-menu">
                <li><a href="/tops">Tops & Shirts</a></li>
                <li><a href="/dresses">Dresses</a></li>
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

      {/* Shipping Content */}
      <main className="info-main">
        <div className="info-hero">
          <h1>📦 Shipping Information</h1>
          <p>Fast, reliable delivery right to your doorstep</p>
        </div>

        <div className="info-content">
          <section className="info-section">
            <h2>🚚 Shipping Methods</h2>
            <div className="info-grid">
              <div className="info-box">
                <h3>Standard Shipping</h3>
                <p className="highlight">FREE on orders above ₹999</p>
                <p>Delivery: 5-7 business days</p>
                <p>Cost: ₹99 for orders below ₹999</p>
              </div>
              <div className="info-box">
                <h3>Express Shipping</h3>
                <p className="highlight">₹199 flat rate</p>
                <p>Delivery: 2-3 business days</p>
                <p>Available in major cities</p>
              </div>
              <div className="info-box">
                <h3>Same Day Delivery</h3>
                <p className="highlight">₹299 flat rate</p>
                <p>Delivery: Same day</p>
                <p>Available in select metro areas</p>
              </div>
            </div>
          </section>

          <section className="info-section">
            <h2>🌍 Shipping Locations</h2>
            <p>We currently ship to Solapur city and surrounding areas.</p>
          </section>

          <section className="info-section">
            <h2>📋 Order Processing</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-icon">1️⃣</div>
                <div className="timeline-content">
                  <h3>Order Confirmation</h3>
                  <p>You'll receive an email confirmation immediately after placing your order.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon">2️⃣</div>
                <div className="timeline-content">
                  <h3>Processing</h3>
                  <p>Orders are processed within 1-2 business days.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon">3️⃣</div>
                <div className="timeline-content">
                  <h3>Shipping</h3>
                  <p>Once shipped, you'll receive a tracking number via email and SMS.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon">4️⃣</div>
                <div className="timeline-content">
                  <h3>Delivery</h3>
                  <p>Your order arrives at your doorstep. Happy shopping!</p>
                </div>
              </div>
            </div>
          </section>

          <section className="info-section">
            <h2>📍 Order Tracking</h2>
            <p>Track your order anytime using:</p>
            <ul>
              <li>Your tracking number sent via email</li>
              <li>Login to your account and view order history</li>
              <li>Contact our customer support: +91 98765 43210</li>
            </ul>
          </section>

          <section className="info-section highlight-box">
            <h2>💡 Important Notes</h2>
            <ul>
              <li>Delivery times may vary during sale periods and festivals</li>
              <li>Free shipping is applicable only on prepaid orders</li>
              <li>COD (Cash on Delivery) available with ₹50 additional charge</li>
              <li>Please ensure someone is available to receive the package</li>
              <li>Incorrect address may result in delivery delays</li>
            </ul>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About GlowCart</h3>
            <p>Your trusted online destination for premium women's clothing. We offer the latest trends and timeless classics.</p>
            <div className="social-icons">
              <a href="https://www.facebook.com/glowcart" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://www.instagram.com/glowcart" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://www.twitter.com/glowcart" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a href="https://www.pinterest.com/glowcart" target="_blank" rel="noopener noreferrer">Pinterest</a>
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
              <p>📍 123 Fashion Street, NY 10001</p>
              <p>📞 +1 (555) 123-4567</p>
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

export default Shipping;
