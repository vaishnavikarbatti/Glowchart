import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function TopCollection() {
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
    // T-Shirts
    { id: 1001, name: 'Classic White T-Shirt', price: 599, img: 'https://i.pinimg.com/1200x/fb/60/a0/fb60a0dd0decb2360d3f91170fe72ec2.jpg', category: 'T-Shirts', vendor: 'UrbanSway' },
    { id: 1002, name: 'Graphic Print Tee', price: 799, img: 'https://i.pinimg.com/736x/6e/d1/66/6ed1662e845a4ee476d7279d0d712d07.jpg', category: 'T-Shirts', vendor: 'StyleBloom' },
    // Crop Tops
    { id: 2001, name: 'Basic Crop Top', price: 699, img: 'https://i.pinimg.com/736x/d4/53/03/d45303e2e48e91dd2f473c480bf70023.jpg', category: 'Crop Tops', vendor: 'StyleBloom' },
    { id: 2002, name: 'Ruched Crop Top', price: 899, img: 'https://i.pinimg.com/736x/4f/c3/8b/4fc38b5c09e6acbc06b2bbebcfd04e48.jpg', category: 'Crop Tops', vendor: 'UrbanSway' },
    // Blouses
    { id: 3001, name: 'Off-Shoulder Blouse', price: 1299, img: 'https://i.pinimg.com/736x/f7/bf/2b/f7bf2b8339ef5c7cf4882391d52b5873.jpg', category: 'Blouses', vendor: 'SugarThreads' },
    { id: 3002, name: 'Button-Up Blouse', price: 1099, img: 'https://i.pinimg.com/736x/5c/8e/15/5c8e15b8fcdae0a2d607f71909b30569.jpg', category: 'Blouses', vendor: 'StyleBloom' },
    // Tank Tops
    { id: 4001, name: 'Basic Tank Top', price: 499, img: 'https://i.pinimg.com/736x/16/ac/d9/16acd9a205f936970b22edcf35859a58.jpg', category: 'Tank Tops', vendor: 'UrbanSway' },
    { id: 4002, name: 'Racerback Tank', price: 599, img: 'https://i.pinimg.com/736x/b1/e0/f0/b1e0f0ac16a55b34f7d58acce29f5ba7.jpg', category: 'Tank Tops', vendor: 'SugarThreads' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    
    // Different messages based on category
    let message;
    switch(product.category) {
      case 'T-Shirts':
        message = `👕 Perfect Tee! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Classic & comfy! ✨`;
        break;
      case 'Crop Tops':
        message = `👗 Cute Crop! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Trendy & stylish! 💃`;
        break;
      case 'Blouses':
        message = `👔 Elegant Blouse! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Sophisticated look! ✨`;
        break;
      case 'Tank Tops':
        message = `🎽 Cool Tank! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Perfect for layering! 🌟`;
        break;
      default:
        message = `🔥 Top Choice! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Great style pick! 💪`;
    }
    
    alert(message);
    navigate('/cart');
  };

  const handleImageClick = (product) => {
    // No action needed for regular products
  };

  return (
    <div className="home-container">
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
          <h1>Top Collection</h1>
          <p>Discover our wide range of stylish tops for every occasion</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Tops ({products.length} items)</h2>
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
                  <div 
                    className="dress-img" 
                    onClick={() => handleImageClick(product)}
                    style={{ cursor: 'default' }}
                  >
                    <img src={product.img} alt={product.name} />
                    <span className="vendor-badge">{product.vendor}</span>
                  </div>
                  <div className="dress-info">
                    <p className="dress-category">{product.category}</p>
                    <h4>{product.name}</h4>
                    {product.price > 0 ? (
                      <>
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
                      </>
                    ) : (
                      <p className="dress-price" style={{ fontStyle: 'italic' }}>Click to view collection</p>
                    )}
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

export default TopCollection;