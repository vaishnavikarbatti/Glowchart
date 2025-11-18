import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function ActiveTops() {
  const navigate = useNavigate();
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
    { id: 601, name: 'Sports Bra', price: 899, img: 'https://i.pinimg.com/736x/58/9b/47/589b472da8d0c172c06884199f4d1762.jpg', category: 'Active Tops', vendor: 'StyleBloom' },
    { id: 602, name: 'Gym Tank Top', price: 599, img: 'https://i.pinimg.com/1200x/4f/c3/8b/4fc38b5c09e6acbc06b2bbebcfd04e48.jpg', category: 'Active Tops', vendor: 'UrbanSway' },
    { id: 603, name: 'Workout Crop Top', price: 799, img: 'https://i.pinimg.com/736x/5c/8e/15/5c8e15b8fcdae0a2d607f71909b30569.jpg', category: 'Active Tops', vendor: 'SugarThreads' },
    { id: 604, name: 'Longline Sports Bra', price: 999, img: 'https://i.pinimg.com/736x/16/ac/d9/16acd9a205f936970b22edcf35859a58.jpg', category: 'Active Tops', vendor: 'StyleBloom' },
    { id: 605, name: 'Racerback Tank', price: 699, img: 'https://i.pinimg.com/736x/f7/bf/2b/f7bf2b8339ef5c7cf4882391d52b5873.jpg', category: 'Active Tops', vendor: 'UrbanSway' },
    { id: 606, name: 'Compression Top', price: 1099, img: 'https://i.pinimg.com/1200x/64/5e/4e/645e4e148511faa6176cd55c5ab8d145.jpg', category: 'Active Tops', vendor: 'SugarThreads' },
    { id: 607, name: 'Mesh Panel Top', price: 1199, img: 'https://i.pinimg.com/736x/b1/e0/f0/b1e0f0ac16a55b34f7d58acce29f5ba7.jpg', category: 'Active Tops', vendor: 'StyleBloom' },
    { id: 608, name: 'Hooded Workout Top', price: 1299, img: 'https://i.pinimg.com/736x/86/4a/7c/864a7c7425bdc388a20471a470aa7162.jpg', category: 'Active Tops', vendor: 'UrbanSway' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `💪 Fitness Goals! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Crush your workout! 🏋️‍♀️`,
      `🔥 Beast Mode ON! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

No excuses, just results! 💯`,
      `⚡ Power Up! ${product.name} in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

You got this! 🎯`,
      `🏃‍♀️ Move with Style! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Performance meets fashion! ✨`,
      `💥 Train Hard! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Reach new heights! 🚀`,
      `🎖️ Champion's Choice! ${product.name} added!\nSize: ${productWithSize.size}\nPrice: ₹${product.price}\n\nBe unstoppable! 🌟`
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
    navigate('/cart');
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
          <h1>Active Tops Collection</h1>
          <p>Performance tops for your active lifestyle</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Active Tops ({products.length} items)</h2>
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
              <li><a href="#shipping">Shipping Information</a></li>
              <li><a href="#returns">Returns & Exchanges</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#size-guide">Size Guide</a></li>
              <li><a href="#track-order">Track Your Order</a></li>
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
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#shipping">Shipping Policy</a>
            <a href="#returns">Return Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ActiveTops;