import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './InfoPages.css';

function Returns() {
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

      {/* Returns Content */}
      <main className="info-main">
        <div className="info-hero">
          <h1>🔄 Returns & Exchanges</h1>
          <p>Hassle-free returns within 7 days</p>
        </div>

        <div className="info-content">
          <section className="info-section highlight-box">
            <h2>✨ Our Return Policy</h2>
            <p className="intro-text">We want you to love your purchase! If you're not completely satisfied, we offer easy returns and exchanges within 7 days of delivery.</p>
          </section>

          <section className="info-section">
            <h2>✅ Eligible Items</h2>
            <div className="info-grid">
              <div className="info-box success">
                <h3>✓ Returnable</h3>
                <ul>
                  <li>Unopened packages</li>
                  <li>Items with original tags</li>
                  <li>Unworn and unwashed items</li>
                  <li>Original packaging intact</li>
                  <li>No damage or stains</li>
                </ul>
              </div>
              <div className="info-box error">
                <h3>✗ Non-Returnable</h3>
                <ul>
                  <li>Innerwear & Lingerie</li>
                  <li>Swimwear</li>
                  <li>Sale/Clearance items</li>
                  <li>Customized products</li>
                  <li>Opened beauty products</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="info-section">
            <h2>🔄 How to Return or Exchange</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-icon">1️⃣</div>
                <div className="timeline-content">
                  <h3>Request Return</h3>
                  <p>Login to your account and go to "My Orders". Click on "Return" next to the item you want to return.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon">2️⃣</div>
                <div className="timeline-content">
                  <h3>Select Reason</h3>
                  <p>Choose the reason for return (wrong size, color mismatch, defective product, etc.).</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon">3️⃣</div>
                <div className="timeline-content">
                  <h3>Schedule Pickup</h3>
                  <p>We'll arrange a free pickup from your location within 1-2 business days.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon">4️⃣</div>
                <div className="timeline-content">
                  <h3>Quality Check</h3>
                  <p>Once we receive the item, our team will verify its condition within 2-3 days.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-icon">5️⃣</div>
                <div className="timeline-content">
                  <h3>Refund/Exchange</h3>
                  <p>Refund will be processed to your original payment method or exchange item will be shipped.</p>
                </div>
              </div>
            </div>
          </section>
          <section className="info-section">
            <h2>💰 Refund Process</h2>
            <div className="refund-info">
              <div className="refund-method">
                <h3>💳 Online Payment</h3>
                <p>Refund within 5-7 business days to your bank account/card</p>
              </div>
              <div className="refund-method">
                <h3>💵 Cash on Delivery</h3>
                <p>Refund via bank transfer (provide bank details) within 7-10 days</p>
              </div>
              <div className="refund-method">
                <h3>🎁 Store Credit</h3>
                <p>Get instant GlowCart credits to shop again (optional)</p>
              </div>
            </div>
          </section>
          <section className="info-section">
            <h2>🔁 Exchange Policy</h2>
            <ul>
              <li>Free exchange for size/color within 7 days</li>
              <li>Subject to availability of requested size/color</li>
              <li>Exchange item shipped within 3-5 days after quality check</li>
              <li>Only one exchange allowed per order</li>
            </ul>
          </section>

          <section className="info-section highlight-box">
            <h2>📝 Important Notes</h2>
            <ul>
              <li>Return window: 7 days from delivery date</li>
              <li>Free pickup for returns above ₹999</li>
              <li>Return shipping fee of ₹99 for orders below ₹999</li>
              <li>Damaged/defective items get full refund with free pickup</li>
              <li>Keep invoice and order confirmation for reference</li>
              <li>Sale items: Store credit only, no cash refund</li>
            </ul>
          </section>

          <section className="info-section">
            <h2>📞 Need Help?</h2>
            <p>Contact our customer support team:</p>
            <div className="contact-buttons">
              <a href="/contact" className="contact-btn">📧 Email Us</a>
              <a href="tel:+919876543210" className="contact-btn">📱 Call: +91 98765 43210</a>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About GlowCart</h3>
            <p>Your trusted online destination for premium women's clothing.</p>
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
            <h3>Contact Info</h3>
            <ul className="contact-info">
              <li>📍 123 Fashion Street, New Delhi 110001</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ support@glowcart.com</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 GlowCart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Returns;
