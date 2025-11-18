import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './InfoPages.css';

function SizeGuide() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('');
  const { getCartCount } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Size charts data
  const sizeCharts = [
    {
      category: "Tops & Blouses",
      measurements: [
        { size: "XS", chest: "32", waist: "24", hips: "34", length: "24" },
        { size: "S", chest: "34", waist: "26", hips: "36", length: "25" },
        { size: "M", chest: "36", waist: "28", hips: "38", length: "26" },
        { size: "L", chest: "38", waist: "30", hips: "40", length: "27" },
        { size: "XL", chest: "40", waist: "32", hips: "42", length: "28" },
        { size: "XXL", chest: "42", waist: "34", hips: "44", length: "29" }
      ],
      headers: ["Size", "Chest (in)", "Waist (in)", "Hips (in)", "Length (in)"]
    },
    {
      category: "Dresses",
      measurements: [
        { size: "XS", chest: "32", waist: "24", hips: "34", length: "34" },
        { size: "S", chest: "34", waist: "26", hips: "36", length: "35" },
        { size: "M", chest: "36", waist: "28", hips: "38", length: "36" },
        { size: "L", chest: "38", waist: "30", hips: "40", length: "37" },
        { size: "XL", chest: "40", waist: "32", hips: "42", length: "38" },
        { size: "XXL", chest: "42", waist: "34", hips: "44", length: "39" }
      ],
      headers: ["Size", "Chest (in)", "Waist (in)", "Hips (in)", "Length (in)"]
    },
    {
      category: "Bottoms & Skirts",
      measurements: [
        { size: "XS", waist: "24", hips: "34", length: "38" },
        { size: "S", waist: "26", hips: "36", length: "39" },
        { size: "M", waist: "28", hips: "38", length: "40" },
        { size: "L", waist: "30", hips: "40", length: "41" },
        { size: "XL", waist: "32", hips: "42", length: "42" },
        { size: "XXL", waist: "34", hips: "44", length: "43" }
      ],
      headers: ["Size", "Waist (in)", "Hips (in)", "Length (in)"]
    },
    {
      category: "Outerwear",
      measurements: [
        { size: "XS", chest: "34", waist: "26", length: "26" },
        { size: "S", chest: "36", waist: "28", length: "27" },
        { size: "M", chest: "38", waist: "30", length: "28" },
        { size: "L", chest: "40", waist: "32", length: "29" },
        { size: "XL", chest: "42", waist: "34", length: "30" },
        { size: "XXL", chest: "44", waist: "36", length: "31" }
      ],
      headers: ["Size", "Chest (in)", "Waist (in)", "Length (in)"]
    },
    {
      category: "Ethnic Wear",
      measurements: [
        { size: "XS", chest: "32", waist: "24", hips: "34", length: "36" },
        { size: "S", chest: "34", waist: "26", hips: "36", length: "37" },
        { size: "M", chest: "36", waist: "28", hips: "38", length: "38" },
        { size: "L", chest: "38", waist: "30", hips: "40", length: "39" },
        { size: "XL", chest: "40", waist: "32", hips: "42", length: "40" },
        { size: "XXL", chest: "42", waist: "34", hips: "44", length: "41" }
      ],
      headers: ["Size", "Chest (in)", "Waist (in)", "Hips (in)", "Length (in)"]
    },
    {
      category: "Innerwear & Lingerie",
      measurements: [
        { size: "XS", band: "28", bust: "30" },
        { size: "S", band: "30", bust: "32" },
        { size: "M", band: "32", bust: "34" },
        { size: "L", band: "34", bust: "36" },
        { size: "XL", band: "36", bust: "38" },
        { size: "XXL", band: "38", bust: "40" }
      ],
      headers: ["Size", "Band (in)", "Bust (in)"]
    },
    {
      category: "Activewear",
      measurements: [
        { size: "XS", chest: "30", waist: "22", hips: "32" },
        { size: "S", chest: "32", waist: "24", hips: "34" },
        { size: "M", chest: "34", waist: "26", hips: "36" },
        { size: "L", chest: "36", waist: "28", hips: "38" },
        { size: "XL", chest: "38", waist: "30", hips: "40" },
        { size: "XXL", chest: "40", waist: "32", hips: "42" }
      ],
      headers: ["Size", "Chest (in)", "Waist (in)", "Hips (in)"]
    }
  ];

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

      {/* Size Guide Content */}
      <main className="info-main">
        <div className="info-hero">
          <h1>📏 Size Guide</h1>
          <p>Find your perfect fit with our detailed size charts</p>
        </div>

        <div className="info-content">
          <section className="info-section highlight-box">
            <h2>✨ How to Measure</h2>
            <div className="measuring-guide">
              <div className="measure-item">
                <h3>1. Bust/Chest</h3>
                <p>Measure around the fullest part of your bust/chest, keeping the tape parallel to the floor.</p>
              </div>
              <div className="measure-item">
                <h3>2. Waist</h3>
                <p>Measure around your natural waistline, keeping the tape comfortably loose.</p>
              </div>
              <div className="measure-item">
                <h3>3. Hips</h3>
                <p>Measure around the fullest part of your hips, keeping the tape parallel to the floor.</p>
              </div>
              <div className="measure-item">
                <h3>4. Length</h3>
                <p>Measure from the shoulder to the desired length of the garment.</p>
              </div>
            </div>
          </section>

          <section className="info-section">
            <p className="intro-text">Use our size charts below to find the best fit for your body measurements. All measurements are in inches.</p>
          </section>

          {/* Size Charts */}
          {sizeCharts.map((chart, index) => (
            <section key={index} className="info-section">
              <h2 className="category-title">📌 {chart.category}</h2>
              <div className="size-chart">
                <table>
                  <thead>
                    <tr>
                      {chart.headers.map((header, i) => (
                        <th key={i}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {chart.measurements.map((row, i) => (
                      <tr key={i}>
                        <td>{row.size}</td>
                        {chart.headers.slice(1).map((header, j) => {
                          const key = header.split(" ")[0].toLowerCase();
                          return <td key={j}>{row[key] || '-'}</td>;
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}

          <section className="info-section highlight-box">
            <h2>💡 Important Notes</h2>
            <ul>
              <li>Measurements are approximate and may vary by 0.5-1 inch due to fabric stretch</li>
              <li>Refer to product-specific size charts as some items may have unique sizing</li>
              <li>When in between sizes, we recommend choosing the larger size</li>
              <li>Fabric type and style can affect fit - check product descriptions</li>
              <li>For best results, measure yourself while wearing minimal clothing</li>
            </ul>
          </section>

          <section className="info-section">
            <h2>📞 Need Help?</h2>
            <p>Still unsure about your size? Our styling experts are here to help!</p>
            <div className="contact-buttons">
              <a href="/contact" className="contact-btn">📧 Contact Us</a>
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

export default SizeGuide;