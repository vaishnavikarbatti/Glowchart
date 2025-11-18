import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Tops() {
  const navigate = useNavigate();
  const { addToCart, getCartCount } = useCart();
  const handleLogout = () => { localStorage.removeItem('user'); navigate('/login'); };
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeChange = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const products = [
    // View All Collections
    { id: 9000, name: 'View All Tops Collection', price: 1499, img: 'https://i.pinimg.com/736x/58/9b/47/589b472da8d0c172c06884199f4d1762.jpg', category: 'Tops', vendor: 'StyleBloom' },
    // Shirts collection link
    { id: 5109, name: 'View All Shirts', price: 1499, img: 'https://i.pinimg.com/736x/8e/cc/ef/8eccefa4b71b2ff72346607c3e9d3e6f.jpg', category: 'Shirts', vendor: 'StyleBloom' },
  ];

  const handleAddToCart = (product) => {
    // If it's the "View All Shirts" product, navigate to shirts collection
    if (product.category === 'Shirts' && product.name === 'View All Shirts') {
      navigate('/shirts');
      return;
    }
    
    // If it's the "View All Tops Collection" product, navigate to top collection
    if (product.category === 'Tops' && product.name === 'View All Tops Collection') {
      navigate('/topcollection');
      return;
    }
    
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    if (product.category === 'Shirts') {
      alert(`👔 Classic Style! ${product.name} (Size: ${productWithSize.size}) added to cart!\nPrice: ₹${product.price}\n\nTimeless elegance! ✨`);
    } else {
      alert(`🔥 Beast Mode! ${product.name} (Size: ${productWithSize.size}) added!\nPrice: ₹${product.price}\n\nTrain like a champion! 💪`);
    }
    navigate('/cart');
  };

  const handleImageClick = (product) => {
    if (product.category === 'Shirts' && product.name === 'View All Shirts') {
      navigate('/shirts');
    } else if (product.category === 'Tops' && product.name === 'View All Tops Collection') {
      navigate('/topcollection');
    }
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
                <li><a href="/topcollection">Tops & Shirts</a></li>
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
          <h1>Tops & Shirts Collection</h1>
          <p>Performance tops and stylish shirts for every occasion</p>
        </div>
        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Tops & Shirts ({products.length} items)</h2>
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
                    onClick={() => (product.category === 'Shirts' && product.name === 'View All Shirts') || (product.category === 'Tops' && product.name === 'View All Tops Collection') ? handleImageClick(product) : null}
                    style={{ cursor: (product.category === 'Shirts' && product.name === 'View All Shirts') || (product.category === 'Tops' && product.name === 'View All Tops Collection') ? 'pointer' : 'default' }}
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
                          <button className="add-cart-btn" onClick={() => handleAddToCart(product)}>
                            Add to Cart
                          </button>
                        </div>
                      </>
                    ) : (
                      <p className="dress-price" style={{ fontStyle: 'italic' }}>Click image to view collection</p>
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

export default Tops;
