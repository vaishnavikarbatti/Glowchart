import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './UserDashboard.css';

function UserDashboard() {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, getCartCount } = useCart();
  const [user, setUser] = useState({});
  const [activeTab, setActiveTab] = useState('profile');
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    if (!userData.email) {
      navigate('/login');
    } else {
      setUser(userData);
      loadOrders();
      loadWishlist();
    }
  }, [navigate]);

  const loadOrders = () => {
    // In a real app, this would come from an API
    const sampleOrders = [
      { id: 1001, date: '2024-05-15', total: 3798, status: 'Delivered' },
      { id: 1002, date: '2024-05-18', total: 5297, status: 'Processing' },
      { id: 1003, date: '2024-05-20', total: 1499, status: 'Shipped' },
    ];
    setOrders(sampleOrders);
  };

  const loadWishlist = () => {
    // In a real app, this would come from an API
    const sampleWishlist = [
      { id: 1, name: 'Floral Dress', price: 2499, img: '👗', category: 'Dresses' },
      { id: 2, name: 'Silk Blouse', price: 1299, img: '👚', category: 'Tops' },
      { id: 3, name: 'Denim Skirt', price: 1799, img: '👖', category: 'Bottoms' },
    ];
    setWishlist(sampleWishlist);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const Profile = () => (
    <div className="profile-section">
      <h2>My Profile</h2>
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">👤</div>
          <div className="profile-info">
            <h3>{user.username || 'User'}</h3>
            <p>{user.email || 'user@example.com'}</p>
          </div>
        </div>
        <div className="profile-details">
          <div className="detail-item">
            <label>Full Name</label>
            <p>{user.username || 'Not set'}</p>
          </div>
          <div className="detail-item">
            <label>Email</label>
            <p>{user.email || 'Not set'}</p>
          </div>
          <div className="detail-item">
            <label>Member Since</label>
            <p>January 2024</p>
          </div>
          <div className="detail-item">
            <label>Phone</label>
            <p>+91 98765 43210</p>
          </div>
          <div className="detail-item">
            <label>Address</label>
            <p>123 Fashion Street, New York</p>
          </div>
        </div>
        <button className="edit-profile-btn">Edit Profile</button>
      </div>
    </div>
  );

  const Orders = () => (
    <div className="orders-section">
      <h2>My Orders</h2>
      <div className="orders-list">
        {orders.length > 0 ? (
          orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-id">Order #{order.id}</div>
                <div className={`order-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </div>
              </div>
              <div className="order-details">
                <div className="order-date">{order.date}</div>
                <div className="order-total">Total: ₹{order.total}</div>
              </div>
              <button className="view-details-btn">View Details</button>
            </div>
          ))
        ) : (
          <div className="empty-orders">
            <p>You haven't placed any orders yet.</p>
            <button 
              className="shop-now-btn"
              onClick={() => navigate('/home')}
            >
              Shop Now
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const Wishlist = () => (
    <div className="wishlist-section">
      <h2>My Wishlist</h2>
      <div className="wishlist-grid">
        {wishlist.length > 0 ? (
          wishlist.map(item => (
            <div key={item.id} className="wishlist-item">
              <div className="item-image">{item.img}</div>
              <div className="item-details">
                <h4>{item.name}</h4>
                <p className="item-category">{item.category}</p>
                <p className="item-price">₹{item.price}</p>
              </div>
              <div className="item-actions">
                <button 
                  className="add-to-cart-btn"
                  onClick={() => navigate('/home')}
                >
                  Add to Cart
                </button>
                <button className="remove-btn">×</button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-wishlist">
            <p>Your wishlist is empty.</p>
            <button 
              className="shop-now-btn"
              onClick={() => navigate('/home')}
            >
              Shop Now
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const Cart = () => (
    <div className="cart-section">
      <h2>My Cart</h2>
      <div className="cart-summary">
        <div className="cart-items-count">
          <span>{getCartCount()} items in cart</span>
        </div>
        <div className="cart-total">
          <span>Total: ₹{getCartTotal()}</span>
        </div>
        <button 
          className="view-cart-btn"
          onClick={() => navigate('/cart')}
        >
          View Cart
        </button>
      </div>
      
      {cartItems.length > 0 && (
        <div className="cart-items">
          {cartItems.slice(0, 3).map(item => (
            <div key={item.id} className="cart-item-preview">
              <div className="item-image">{item.img}</div>
              <div className="item-info">
                <h4>{item.name}</h4>
                <p>₹{item.price} × {item.quantity}</p>
              </div>
            </div>
          ))}
          {cartItems.length > 3 && (
            <div className="more-items">
              +{cartItems.length - 3} more items
            </div>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="user-dashboard">
      <header className="dashboard-header">
        <div className="logo">🛒 User Dashboard</div>
        <div className="user-actions">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <nav className="dashboard-sidebar">
          <ul>
            <li>
              <button 
                className={activeTab === 'profile' ? 'active' : ''}
                onClick={() => setActiveTab('profile')}
              >
                Profile
              </button>
            </li>
            <li>
              <button 
                className={activeTab === 'orders' ? 'active' : ''}
                onClick={() => setActiveTab('orders')}
              >
                Orders
              </button>
            </li>
            <li>
              <button 
                className={activeTab === 'wishlist' ? 'active' : ''}
                onClick={() => setActiveTab('wishlist')}
              >
                Wishlist
              </button>
            </li>
            <li>
              <button 
                className={activeTab === 'cart' ? 'active' : ''}
                onClick={() => setActiveTab('cart')}
              >
                Cart
              </button>
            </li>
          </ul>
        </nav>

        <main className="dashboard-main">
          {activeTab === 'profile' && <Profile />}
          {activeTab === 'orders' && <Orders />}
          {activeTab === 'wishlist' && <Wishlist />}
          {activeTab === 'cart' && <Cart />}
        </main>
      </div>
    </div>
  );
}

export default UserDashboard;