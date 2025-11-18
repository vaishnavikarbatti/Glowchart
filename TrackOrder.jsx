import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './InfoPages.css';

function TrackOrder() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('');
  const { getCartCount } = useCart();
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [orderStatus, setOrderStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  // Mock order tracking data
  const mockOrders = [
    {
      id: 'ORD-789456',
      date: '2024-01-15',
      status: 'Delivered',
      items: 3,
      total: 2499,
      trackingSteps: [
        { status: 'Order Placed', date: '2024-01-15', time: '10:30 AM', completed: true },
        { status: 'Processing', date: '2024-01-16', time: '2:15 PM', completed: true },
        { status: 'Shipped', date: '2024-01-17', time: '9:45 AM', completed: true },
        { status: 'Out for Delivery', date: '2024-01-18', time: '8:30 AM', completed: true },
        { status: 'Delivered', date: '2024-01-18', time: '5:20 PM', completed: true }
      ]
    },
    {
      id: 'ORD-123789',
      date: '2024-01-20',
      status: 'Shipped',
      items: 2,
      total: 1899,
      trackingSteps: [
        { status: 'Order Placed', date: '2024-01-20', time: '3:45 PM', completed: true },
        { status: 'Processing', date: '2024-01-21', time: '11:20 AM', completed: true },
        { status: 'Shipped', date: '2024-01-22', time: '4:10 PM', completed: true },
        { status: 'Out for Delivery', date: '2024-01-23', time: '9:15 AM', completed: false },
        { status: 'Delivered', date: '', time: '', completed: false }
      ]
    },
    {
      id: 'ORD-456321',
      date: '2024-01-22',
      status: 'Processing',
      items: 1,
      total: 999,
      trackingSteps: [
        { status: 'Order Placed', date: '2024-01-22', time: '12:30 PM', completed: true },
        { status: 'Processing', date: '2024-01-23', time: '9:00 AM', completed: false },
        { status: 'Shipped', date: '', time: '', completed: false },
        { status: 'Out for Delivery', date: '', time: '', completed: false },
        { status: 'Delivered', date: '', time: '', completed: false }
      ]
    }
  ];

  const handleTrackOrder = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const order = mockOrders.find(order => 
        order.id === orderId && 
        (user.email === email || !email)
      );
      
      setOrderStatus(order || 'not-found');
      setIsLoading(false);
    }, 1000);
  };

  const resetSearch = () => {
    setOrderId('');
    setEmail('');
    setOrderStatus(null);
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
              <a href="#categories">Categories ▼</a>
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

      {/* Track Order Content */}
      <main className="info-main">
        <div className="info-hero">
          <h1>📦 Track Your Order</h1>
          <p>Check the status of your order in real-time</p>
        </div>

        <div className="info-content">
          <section className="info-section highlight-box">
            <h2>🔍 Track Your Order</h2>
            <p className="intro-text">Enter your order details below to track your shipment status.</p>
            
            <form className="track-form" onSubmit={handleTrackOrder}>
              <div className="form-group">
                <label htmlFor="orderId">Order ID</label>
                <input 
                  type="text" 
                  id="orderId" 
                  placeholder="Enter your order ID (e.g., ORD-123456)" 
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="Enter your email address" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              <div className="form-buttons">
                <button type="submit" className="track-btn" disabled={isLoading}>
                  {isLoading ? 'Tracking...' : 'Track Order'}
                </button>
                <button type="button" className="reset-btn" onClick={resetSearch}>
                  Reset
                </button>
              </div>
            </form>
          </section>

          {/* Order Status Display */}
          {orderStatus && orderStatus !== 'not-found' && (
            <section className="info-section">
              <h2 className="category-title">📦 Order Status</h2>
              <div className="order-summary">
                <div className="order-header">
                  <h3>Order #{orderStatus.id}</h3>
                  <span className={`status-badge ${orderStatus.status.toLowerCase()}`}>
                    {orderStatus.status}
                  </span>
                </div>
                <div className="order-details">
                  <p><strong>Date:</strong> {orderStatus.date}</p>
                  <p><strong>Items:</strong> {orderStatus.items}</p>
                  <p><strong>Total:</strong> ₹{orderStatus.total}</p>
                </div>
                
                <div className="tracking-timeline">
                  {orderStatus.trackingSteps.map((step, index) => (
                    <div key={index} className={`timeline-step ${step.completed ? 'completed' : ''}`}>
                      <div className="step-icon">
                        {step.completed ? '✓' : index + 1}
                      </div>
                      <div className="step-content">
                        <h4>{step.status}</h4>
                        {step.date && <p>{step.date} at {step.time}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="contact-support">
                <p>Having trouble with your order?</p>
                <a href="/contact" className="contact-btn">📧 Contact Support</a>
              </div>
            </section>
          )}
          
          {orderStatus === 'not-found' && (
            <section className="info-section">
              <div className="not-found">
                <h3>❌ Order Not Found</h3>
                <p>We couldn't find an order with the provided details. Please check your order ID and email address.</p>
                <button className="try-again-btn" onClick={resetSearch}>Try Again</button>
              </div>
            </section>
          )}

          {/* Order Tracking Information */}
          <section className="info-section">
            <h2>🚚 Tracking Information</h2>
            <div className="info-grid">
              <div className="info-box">
                <h3>Where is my order?</h3>
                <p>Once your order is shipped, you'll receive a tracking number via email and SMS. You can use this number to track your package.</p>
              </div>
              <div className="info-box">
                <h3>Delivery Time</h3>
                <p>Standard delivery takes 5-7 business days. Express delivery takes 2-3 business days. Same-day delivery is available in select cities.</p>
              </div>
              <div className="info-box">
                <h3>Delivery Attempts</h3>
                <p>Our delivery partner will attempt delivery 3 times. If you're not available, they'll leave a notice and call to schedule another delivery.</p>
              </div>
            </div>
          </section>

          {/* Recent Orders (for logged in users) */}
          {user.email && (
            <section className="info-section">
              <h2>🕒 Recent Orders</h2>
              <div className="recent-orders">
                {mockOrders.map((order, index) => (
                  <div key={index} className="recent-order-card" onClick={() => {
                    setOrderId(order.id);
                    setEmail(user.email);
                    setOrderStatus(order);
                  }}>
                    <div className="order-info">
                      <h4>Order #{order.id}</h4>
                      <p className="order-date">{order.date}</p>
                    </div>
                    <div className="order-status">
                      <span className={`status-badge ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                      <p>₹{order.total}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="info-section highlight-box">
            <h2>💡 Need Help?</h2>
            <p>Can't find your tracking information? Our customer support team is here to help!</p>
            <div className="contact-buttons">
              <a href="/contact" className="contact-btn">📧 Contact Us</a>
              <a href="tel:+919876543210" className="contact-btn">📱 Call: +91 98765 43210</a>
            </div>
          </section>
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

export default TrackOrder;