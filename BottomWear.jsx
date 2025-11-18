import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function BottomWear() {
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
    { id: 201, name: 'Denim Jeans', price: 1999, img: 'https://i.pinimg.com/1200x/4d/71/20/4d7120d3892b7a1a60d69b99b5fbdb47.jpg', category: 'Jeans', vendor: 'UrbanSway' },
    { id: 202, name: 'Black Skirt', price: 1299, img: 'https://i.pinimg.com/736x/3c/c6/b1/3cc6b14f97e6fe5c5bec6a0f55a5ee90.jpg', category: 'Skirts', vendor: 'StyleBloom' },
    { id: 203, name: 'Palazzo Pants', price: 1499, img: 'https://i.pinimg.com/736x/a4/5b/bf/a45bbfd042f8c5002a22ea0ae3c3e7ab.jpg', category: 'Pants', vendor: 'SugarThreads' },
    { id: 204, name: 'Pleated Skirt', price: 1599, img: 'https://i.pinimg.com/736x/dd/b2/a7/ddb2a7e90ac63d40c9f8074440c07b08.jpg', category: 'Skirts', vendor: 'UrbanSway' },
    { id: 205, name: 'Wide Leg Trousers', price: 1799, img: 'https://i.pinimg.com/736x/64/1c/3e/641c3e44a4a64db10835600fef18cd06.jpg', category: 'Trousers', vendor: 'StyleBloom' },
    { id: 206, name: 'Denim Shorts', price: 999, img: 'https://i.pinimg.com/736x/af/1b/a8/af1ba8ac48cae54ce98b86d50c569bfb.jpg', category: 'Shorts', vendor: 'SugarThreads' },
    { id: 207, name: 'Mini Skirt', price: 1199, img: 'https://i.pinimg.com/736x/59/f2/a1/59f2a1d364c30019d6e7643c6af8e9d0.jpg', category: 'Skirts', vendor: 'UrbanSway' },
    { id: 208, name: 'Cargo Pants', price: 1699, img: 'https://i.pinimg.com/736x/ec/70/26/ec7026f5e3496e209520e203dcb990a7.jpg', category: 'Pants', vendor: 'StyleBloom' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `👖 Perfect Fit! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Style from the waist down! ✨`,
      `🌟 Bottom's Up! ${product.name} is yours!\nSize: ${productWithSize.size}\nPrice: ₹${product.price}\n\nLook good, feel great! 💃`,
      `💫 Wardrobe Essential! ${product.name} in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

Complete your outfit! 👗`,
      `✨ Fashion Forward! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Step out in style! 🔥`,
      `👌 Smart Choice! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Versatile & chic! 😍`,
      `🎯 Trendy Pick! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Elevate your look! 🌸`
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
          <h1>Bottom Wear Collection</h1>
          <p>Discover our stylish collection of skirts, pants & shorts</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Bottom Wear ({products.length} items)</h2>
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

export default BottomWear;
