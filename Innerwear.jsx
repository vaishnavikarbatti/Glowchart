import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Innerwear() {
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
    { id: 801, name: 'Lace Bralette', price: 899, img: 'https://i.pinimg.com/736x/7f/6c/92/7f6c9228a62e139210d962d0949d10da.jpg', category: 'Bras', vendor: 'UrbanSway' },
    { id: 802, name: 'Cotton Nightwear Set', price: 1499, img: 'https://i.pinimg.com/736x/19/43/6d/19436da5b746df414d03932ddceb53f5.jpg', category: 'Nightwear', vendor: 'StyleBloom' },
    { id: 803, name: 'Satin Robe', price: 1999, img: 'https://i.pinimg.com/736x/4a/35/66/4a3566c504ff5c9b8d7fa5b09abcf604.jpg', category: 'Loungewear', vendor: 'SugarThreads' },
    { id: 804, name: 'Sports Bra', price: 699, img: 'https://i.pinimg.com/736x/53/62/e8/5362e833453a8776d09a1481026fa280.jpg', category: 'Bras', vendor: 'UrbanSway' },
    { id: 805, name: 'Silk Pajama Set', price: 2499, img: 'https://i.pinimg.com/736x/ec/70/26/ec7026f5e3496e209520e203dcb990a7.jpg', category: 'Nightwear', vendor: 'StyleBloom' },
    { id: 806, name: 'Comfort Lounge Pants', price: 1299, img: 'https://i.pinimg.com/736x/64/1c/3e/641c3e44a4a64db10835600fef18cd06.jpg', category: 'Loungewear', vendor: 'SugarThreads' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `💕 Comfort First! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Feel amazing all day! 😌`,
      `☁️ Cloud-Like Comfort! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Ultimate relaxation awaits! 🛋️`,
      `✨ Cozy Essentials! ${product.name} in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

You deserve this comfort! 💤`,
      `🌙 Sweet Dreams! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Comfort meets style! 😴`,
      `🎀 Soft & Luxurious! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Pamper yourself! 💆‍♀️`,
      `💫 Everyday Comfort! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Feel fabulous inside out! 🌟`
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
    navigate('/cart');
  };

  const handleImageClick = (category) => {
    const categoryRoutes = {
      'Bras': '/bras',
      'Nightwear': '/nightwear',
      'Loungewear': '/loungewear'
    };
    navigate(categoryRoutes[category] || '/innerwear');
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
          <h1>Innerwear Collection</h1>
          <p>Comfort meets style in our intimate collection</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Innerwear ({products.length} items)</h2>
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

export default Innerwear;
