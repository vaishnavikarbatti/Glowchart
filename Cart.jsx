import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, getCartCount, clearCart } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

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
              <a href="/cart" className="active">🛒 Cart {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}</a>
            </li>
            <li className="dropdown">
              <a href="#categories">Categories ▼</a>
              <ul className="dropdown-menu">
                <li><a href="#tops">Tops & Shirts</a></li>
                <li><a href="#dresses">Dresses</a></li>
                <li><a href="#bottom">Bottom Wear</a></li>
                <li><a href="#outerwear">Outerwear</a></li>
                <li><a href="#ethnic">Ethnic Wear</a></li>
                <li><a href="#innerwear">Innerwear & Loungewear</a></li>
                <li><a href="#activewear">Activewear</a></li>
                <li><a href="#swimwear">Swimwear</a></li>
              </ul>
            </li>
          </ul>

          <div className="nav-actions">
            <button className="user-btn">👤 {user.username || user.email || 'User'}</button>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </nav>

      {/* Cart Content */}
      <main className="cart-main">
        <div className="cart-container">
          <div className="cart-header">
            <h1>Shopping Cart</h1>
            <div className="cart-header-info">
              <div className="items-badge">
                <span className="items-count">{getCartCount()} items</span>
              </div>
              <div className="cart-actions">
                <button className="continue-shopping-btn" onClick={() => navigate('/home')}>
                  ← Continue Shopping
                </button>
                <button className="clear-cart-btn" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            </div>
          </div>
          
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-icon">🛒</div>
              <h2>Your Cart is Empty</h2>
              <p>Add some amazing products to your cart and come back!</p>
              <button className="continue-shopping-btn" onClick={() => navigate('/home')}>
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="cart-content-wrapper">
              <div className="cart-items-section">
                {cartItems.map(item => (
                  <div key={item.id} className="cart-item">
                    <div className="item-image">
                      <img src={item.img} alt={item.name} />
                    </div>
                    <div className="item-details">
                      <h3>{item.name}</h3>
                      <p className="item-category">{item.category}</p>
                      {item.size && <p className="item-size">Size: {item.size}</p>}
                      <p className="item-price">₹{item.price}</p>
                    </div>
                    <div className="item-quantity">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <div className="item-total">
                      <p>₹{item.price * item.quantity}</p>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>×</button>
                  </div>
                ))}
              </div>
              
              <div className="cart-summary">
                <div className="summary-header">
                  <h2>Order Summary</h2>
                  <div className="items-count">{getCartCount()} items</div>
                </div>
                
                <div className="summary-simple">
                  <div className="summary-item">
                    <span className="label">Subtotal</span>
                    <span className="value">₹{getCartTotal()}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Total Discount</span>
                    <span className="value">-₹{Math.round(getCartTotal() * 0)}</span>
                  </div>
                  <div className="summary-item">
                    <span className="label">Shipping</span>
                    <span className="value free">FREE</span>
                  </div>
                  <div className="summary-item total">
                    <span className="label">Total</span>
                    <span className="value">₹{getCartTotal() - Math.round(getCartTotal() * 0)}</span>
                  </div>
                </div>
                
                <div className="summary-actions">
                  <button className="checkout-btn" onClick={() => navigate('/checkout')}>
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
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

export default Cart;
