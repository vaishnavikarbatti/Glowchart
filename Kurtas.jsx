import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Kurtas() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('categories');
  const { addToCart, getCartCount } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const vendors = ['UrbanSway', 'StyleBloom', 'SugarThreads'];
  
  const products = [
    { id: 1, name: 'Designer Kurta', price: 1999, img: 'https://i.pinimg.com/1200x/6c/2c/83/6c2c83696d20c54c9fc30721fc3091af.jpg', category: 'Kurtas', vendor: 'UrbanSway' },
    { id: 2, name: 'Printed Kurta', price: 1499, img: 'https://i.pinimg.com/736x/6b/3c/32/6b3c3249c37f98430baa0323b17dd678.jpg', category: 'Kurtas', vendor: 'SugarThreads' },
    { id: 3, name: 'Anarkali Kurta', price: 2499, img: ' https://i.pinimg.com/736x/ac/9f/c2/ac9fc24eb6b079ba1cb45097ec8d2dd2.jpg', category: 'Kurtas', vendor: 'StyleBloom' },
    { id: 4, name: 'Straight Cut Kurta', price: 1799, img: 'https://i.pinimg.com/1200x/5e/a7/c3/5ea7c35a1da3d79c3714d8e24f0b4313.jpg', category: 'Kurtas', vendor: 'UrbanSway' },
    { id: 5, name: 'A-line Kurta', price: 2199, img: 'https://i.pinimg.com/1200x/51/70/c4/5170c4eb342ce8ce35067edd0d0a9710.jpg', category: 'Kurtas', vendor: 'SugarThreads' },
    { id: 6, name: 'Cotton Kurta', price: 1299, img: 'https://i.pinimg.com/736x/8f/04/de/8f04de9486c43ca678102ad9090208ae.jpg', category: 'Kurtas', vendor: 'StyleBloom' },
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    const messages = [
      `🪔 Traditional Elegance! ${product.name} added!\nPrice: ₹${product.price}\n\nCelebrate in style! 🎊`,
      `🌺 Desi Chic! ${product.name} is yours!\nPrice: ₹${product.price}\n\nEmbrace your culture! 💃`,
      `✨ Festive Ready! ${product.name} in your cart!\nPrice: ₹${product.price}\n\nLook radiant! 🌟`,
      `🎨 Cultural Beauty! ${product.name} added!\nPrice: ₹${product.price}\n\nTimeless tradition meets modern fashion! 🙏`,
      `💫 Graceful Choice! ${product.name} is yours!\nPrice: ₹${product.price}\n\nStun at every event! 👗`,
      `🪷 Heritage Meets Style! ${product.name} added!\nPrice: ₹${product.price}\n\nOwn your roots! 🌸`
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
    navigate('/cart');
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
              <a href="/contact">Contact Us</a>
            </li>
            <li>
              <a href="/cart">🛒 Cart {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}</a>
            </li>
            <li className="dropdown">
              <a href="#categories" className="active">Categories ▼</a>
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

      {/* Kurtas Content */}
      <main className="dresses-main">
        <div className="dresses-hero">
          <h1>Kurtas Collection</h1>
          <p>Comfortable and stylish kurtas for everyday wear</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>Kurtas ({products.length} items)</h2>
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

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About GlowCart</h3>
            <p>Your trusted online destination for premium women's clothing.</p>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook">📘 Facebook</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram">📷 Instagram</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" title="Twitter">🐦 Twitter</a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" title="Pinterest">📌 Pinterest</a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Shop</h3>
            <ul>
              <li><a href="#dresses">Dresses</a></li>
              <li><a href="#lingerie">Lingerie & Sleepwear</a></li>
              <li><a href="#shoes">Shoes</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#shipping">Shipping Information</a></li>
              <li><a href="#returns">Returns & Exchanges</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Info</h3>
            <ul className="contact-info">
              <li>📍 123 Fashion Street, NY 10001</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>✉️ support@eshop.com</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 GlowCart. All rights reserved.</p>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Kurtas;