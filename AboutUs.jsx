import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './AboutUs.css';

function AboutUs() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('about');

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
            <li>
              <a href="/home">Home</a>
            </li>
            <li>
              <a href="/about" className="active">About Us</a>
            </li>
            <li>
              <a href="/contact">Contact Us</a>
            </li>
            <li>
              <a href="/cart">🛒 Cart</a>
            </li>
            <li className="dropdown">
              <a href="#categories">Categories ▼</a>
              <ul className="dropdown-menu">
                <li><a href="#tops">Tops & Shirts</a></li>
                <li><a href="#dresses">Dresses</a></li>
                <li><a href="#bottom">Bottom Wear</a></li>
                <li><a href="#outerwear">Outerwear</a></li>
                <li><a href="#ethnic">Ethnic Wear</a></li>
                <li><a href="#innerwear">Innerwear & Loungewear</a></li>
                <li><a href="#activewear">Activewear</a></li>
                <li><a href="#swimwear">Swimwear</a></li>
              </ul>
            </li>
          </ul>

          <div className="nav-actions">
            <button className="user-btn">👤 {user.username || user.email || 'User'}</button>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </nav>

      {/* About Us Content */}
      <main className="about-main">
        <div className="about-hero">
          <h1>About GlowCart</h1>
          <p>Your Trusted Partner in Fashion</p>
        </div>

        <div className="about-content">
          <section className="about-story">
            <h2>Our Story</h2>
            <div className="story-content">
              <p className="story-intro">In 2025, GlowCart was born from a simple yet powerful vision: to revolutionize the way women shop for fashion online. We recognized that modern women deserve more than just another shopping website – they deserve an experience that celebrates their unique style, values their time, and respects their choices.</p>
              
              <div className="story-highlight">
                <span className="highlight-icon">✨</span>
                <p>What started as a small team of fashion enthusiasts has blossomed into India's most beloved online destination for women's fashion, serving thousands of happy customers across the country.</p>
              </div>
              
              <p>At GlowCart, we believe fashion is more than fabric and thread – it's confidence, expression, and empowerment. Every piece in our curated collection is handpicked with care, ensuring the perfect blend of quality, style, and affordability. We've partnered with trusted brands and emerging designers to bring you the latest trends alongside timeless classics.</p>
              
              <p>Our mission goes beyond selling clothes. We're committed to making fashion accessible, sustainable, and joyful for women of all ages, sizes, and styles. With lightning-fast delivery, hassle-free returns, and a customer support team that genuinely cares, we're not just building a business – we're building relationships and creating unforgettable shopping experiences.</p>
              
              <div className="story-quote">
                <p>"Fashion is the armor to survive the reality of everyday life."</p>
                <span>- GlowCart Team</span>
              </div>
            </div>
          </section>

          <section className="values-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">✨</div>
                <h3>Quality First</h3>
                <p>We handpick every item to ensure the highest quality standards for our customers.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">🚚</div>
                <h3>Fast Delivery</h3>
                <p>Get your orders delivered quickly and safely right to your doorstep.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">💰</div>
                <h3>Best Prices</h3>
                <p>Affordable fashion without compromising on quality or style.</p>
              </div>
              
              <div className="value-card">
                <div className="value-icon">🤝</div>
                <h3>Customer Care</h3>
                <p>Dedicated support team ready to help you with any questions or concerns.</p>
              </div>
            </div>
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

export default AboutUs;
