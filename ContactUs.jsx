import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './ContactUs.css';

function ContactUs() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('contact');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [id]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send the data to a server
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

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
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/contact" className="active">Contact Us</a>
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

      {/* Contact Us Content */}
      <main className="contact-main">
        <div className="contact-hero">
          <h1>Get In Touch</h1>
          <p>We're here to help and answer any questions you might have</p>
        </div>

        <div className="contact-content">
          <div className="contact-info-section">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Our Location</h3>
              <p>123 Fashion Street<br/>New Delhi, India 110001</p>
              <button className="map-btn">View on Map</button>
            </div>

            <div className="info-card">
              <div className="info-icon">📞</div>
              <h3>Call Us</h3>
              <p>+91 98765 43210<br/>Mon-Sat: 9AM - 8PM</p>
              <button className="call-btn">Call Now</button>
            </div>

            <div className="info-card">
              <div className="info-icon">✉️</div>
              <h3>Email Us</h3>
              <p>support@eshop.com<br/>info@eshop.com</p>
              <button className="email-btn">Send Email</button>
            </div>
          </div>

          <div className="contact-form-section">
            <div className="form-header">
              <h2>Send Us a Message</h2>
              <p>Fill out the form below and we'll get back to you as soon as possible</p>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" placeholder="Enter your full name" required value={formData.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" placeholder="Enter your email address" required value={formData.email} onChange={handleChange} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" placeholder="Enter your phone number" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" placeholder="What is this regarding?" required value={formData.subject} onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" rows="6" placeholder="Please enter your message here..." required value={formData.message} onChange={handleChange}></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </main>

      {/* Enhanced Footer */}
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

export default ContactUs;