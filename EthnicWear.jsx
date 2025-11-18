import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function EthnicWear() {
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
    { id: 401, name: 'Anarkali Suit', price: 4999, img: '  https://i.pinimg.com/1200x/23/75/3b/23753ba93e437449bedbff49290c2934.jpg', category: 'Suits', vendor: 'UrbanSway' },
    { id: 402, name: 'Embroidered Lehenga', price: 7999, img: 'https://i.pinimg.com/1200x/4e/e9/b6/4ee9b6282aba474de3402ab2784697fd.jpg', category: 'Lehengas', vendor: 'StyleBloom' },
    { id: 403, name: 'Silk Saree', price: 5499, img: 'https://i.pinimg.com/1200x/7b/47/32/7b473214a0a8d8a469d36c8f6f8d54df.jpg', category: 'Sarees', vendor: 'SugarThreads' },
    { id: 404, name: 'Designer Kurti', price: 1999, img: 'https://i.pinimg.com/736x/50/6c/a3/506ca3c26f4d68e144ff4027a8fead2c.jpg', category: 'Kurtis', vendor: 'UrbanSway' },
    { id: 405, name: 'Palazzo Suit', price: 2499, img: 'https://i.pinimg.com/736x/13/d6/79/13d6792340cb1253331d5decafa700f7.jpg', category: 'Suits', vendor: 'StyleBloom' },
    { id: 406, name: 'Printed Kurta', price: 1499, img: 'https://i.pinimg.com/736x/fc/c9/bc/fcc9bc4760a05963b188fc24d8749979.jpg', category: 'Kurtis', vendor: 'SugarThreads' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `🪔 Traditional Elegance! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Celebrate in style! 🎊`,
      `🌺 Desi Chic! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Embrace your culture! 💃`,
      `✨ Festive Ready! ${product.name} in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

Look radiant! 🌟`,
      `🎨 Cultural Beauty! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Timeless tradition meets modern fashion! 🙏`,
      `💫 Graceful Choice! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Stun at every event! 👗`,
      `🪷 Heritage Meets Style! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Own your roots! 🌸`
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
    navigate('/cart');
  };

  const handleImageClick = (category) => {
    const categoryRoutes = {
      'Suits': '/suits',
      'Lehengas': '/lehengas',
      'Sarees': '/sarees',
      'Kurtis': '/kurtas'
    };
    navigate(categoryRoutes[category] || '/ethnicwear');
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
          <h1>Ethnic Wear Collection</h1>
          <p>Embrace tradition with our beautiful ethnic collection</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Ethnic Wear ({products.length} items)</h2>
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

export default EthnicWear;
