import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function PartyDresses() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('categories');
  const { addToCart, getCartCount } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const vendors = ['UrbanSway', 'StyleBloom', 'SugarThreads'];
  
  const dressProducts = [
    { id: 1, name: 'Purple Party Dress', price: 3499, img: 'https://i.pinimg.com/1200x/fa/8a/dc/fa8adc6516c30c8de72b269c8bc0408b.jpg', category: 'Party Dresses', vendor: 'UrbanSway' },
    { id: 2, name: 'Red Party Dress', price: 3299, img: 'https://i.pinimg.com/1200x/1f/45/bc/1f45bcce622770b4861f27530dc5fd77.jpg', category: 'Party Dresses', vendor: 'StyleBloom' },
    { id: 3, name: 'Black Party Dress', price: 3699, img: 'https://i.pinimg.com/1200x/9a/d9/9f/9ad99f4125d6c6ed47383282a05548ed.jpg', category: 'Party Dresses', vendor: 'SugarThreads' },
    { id: 4, name: 'Gold Party Dress', price: 3999, img: 'https://i.pinimg.com/1200x/54/cb/0b/54cb0b46e8c7d59e8dae2319b322ec28.jpg', category: 'Party Dresses', vendor: 'UrbanSway' },
    { id: 5, name: 'Blue Party Dress', price: 3199, img: 'https://i.pinimg.com/1200x/15/c9/84/15c9843e38ebe801652569521cd74986.jpg', category: 'Party Dresses', vendor: 'StyleBloom' },
    { id: 6, name: 'Green Party Dress', price: 3399, img: 'https://i.pinimg.com/1200x/ca/17/40/ca174020316327011771992c2a5fe0c6.jpg', category: 'Party Dresses', vendor: 'SugarThreads' },
    { id: 7, name: 'Pink Party Dress', price: 2999, img: 'https://i.pinimg.com/1200x/22/40/c7/2240c7251e6efcf38cc2754e0dc2814c.jpg', category: 'Party Dresses', vendor: 'UrbanSway' },
    { id: 8, name: 'Silver Party Dress', price: 3799, img: 'https://i.pinimg.com/736x/53/e8/2f/53e82fe9d3130975492c69aaf2ce4ab9.jpg', category: 'Party Dresses', vendor: 'StyleBloom' },
  ];

  const handleAddToCart = (product) => {
    addToCart(product);
    const messages = [
      `🌸 Gorgeous! ${product.name} is now in your cart!\nPrice: ₹${product.price}\n\nYou'll turn heads in this beauty! 💃`,
      `✨ Stunning Choice! ${product.name} added!\nPrice: ₹${product.price}\n\nPerfect for your special moments! 🌟`,
      `💕 Love it! ${product.name} is yours!\nPrice: ₹${product.price}\n\nGet ready to shine! ✨`,
      `🎀 Beautiful Selection! ${product.name} added!\nPrice: ₹${product.price}\n\nYou're going to look fabulous! 😍`,
      `🌹 Elegant! ${product.name} in your cart!\nPrice: ₹${product.price}\n\nA timeless piece! 👗`,
      `💐 Perfect Pick! ${product.name} added!\nPrice: ₹${product.price}\n\nMake every moment memorable! 🎉`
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
          <h1>Party Dresses Collection</h1>
          <p>Stunning party dresses to make you the center of attention</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>Party Dresses ({dressProducts.length} items)</h2>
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

export default PartyDresses;