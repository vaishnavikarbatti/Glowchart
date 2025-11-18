import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function BodyconDresses() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('categories');
  const [selectedSizes, setSelectedSizes] = useState({});
  const { addToCart, getCartCount } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const vendors = ['UrbanSway', 'StyleBloom', 'SugarThreads'];
  
  const dressProducts = [
    { id: 1, name: 'Red Bodycon Dress', price: 2199, img: 'https://i.pinimg.com/1200x/b0/84/96/b0849682c25fa7a38ec21f5d446afffe.jpg', category: 'Bodycon Dresses', vendor: 'UrbanSway' },
    { id: 2, name: 'Black Bodycon Dress', price: 2399, img: ' https://i.pinimg.com/1200x/1d/22/f6/1d22f631ec9b1b2f0f32c80212e3eedf.jpg ', category: 'Bodycon Dresses', vendor: 'StyleBloom' },
    { id: 3, name: 'Blue Bodycon Dress', price: 2299, img: 'https://i.pinimg.com/1200x/dc/c1/93/dcc19398a68151c4bb7e8f322f543ad5.jpg', category: 'Bodycon Dresses', vendor: 'SugarThreads' },
    { id: 4, name: 'Green Bodycon Dress', price: 2099, img: 'https://i.pinimg.com/736x/25/43/1b/25431b005e1700ef279cd3f21e9068a9.jpg', category: 'Bodycon Dresses', vendor: 'UrbanSway' },
    { id: 5, name: 'White Bodycon Dress', price: 2499, img: 'https://i.pinimg.com/1200x/2e/71/b7/2e71b751a64b17414324fb9fe20ae088.jpg', category: 'Bodycon Dresses', vendor: 'StyleBloom' },
    { id: 6, name: 'Pink Bodycon Dress', price: 1999, img: 'https://i.pinimg.com/1200x/e8/c2/32/e8c232131548e45c552dc3625753763b.jpg', category: 'Bodycon Dresses', vendor: 'SugarThreads' },
  ];

  const handleSizeChange = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `🌸 Gorgeous! ${product.name} is now in your cart!
Price: ₹${product.price}
Size: ${productWithSize.size}

You'll turn heads in this beauty! 💃`,
      `✨ Stunning Choice! ${product.name} added!
Price: ₹${product.price}
Size: ${productWithSize.size}

Perfect for your special moments! 🌟`,
      `💕 Love it! ${product.name} is yours!
Price: ₹${product.price}
Size: ${productWithSize.size}

Get ready to shine! ✨`,
      `🎀 Beautiful Selection! ${product.name} added!
Price: ₹${product.price}
Size: ${productWithSize.size}

You're going to look fabulous! 😍`,
      `🌹 Elegant! ${product.name} in your cart!
Price: ₹${product.price}
Size: ${productWithSize.size}

A timeless piece! 👗`,
      `💐 Perfect Pick! ${product.name} added!
Price: ₹${product.price}
Size: ${productWithSize.size}

Make every moment memorable! 🎉`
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

      {/* Dresses Content */}
      <main className="dresses-main">
        <div className="dresses-hero">
          <h1>Bodycon Dresses Collection</h1>
          <p>Sleek and figure-hugging bodycon dresses for a bold look</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>Bodycon Dresses ({dressProducts.length} items)</h2>
              <select className="sort-select">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>

            <div className="dresses-grid">
              {dressProducts.map(product => (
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

export default BodyconDresses;