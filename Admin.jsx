import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Admin.css';

function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: '',
    img: '',
    vendor: ''
  });
  const [editingProduct, setEditingProduct] = useState(null);
  // Check if user is admin
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.isAdmin) {
      navigate('/home');
    }
  }, [navigate]);

  // Load data
  useEffect(() => {
    loadProducts();
    loadUsers();
    loadOrders();
  }, []);

  const loadProducts = () => {
    const allProducts = [
      { id: 1, name: 'Floral Dress', price: 2499, category: 'Dresses', img: '👗', vendor: 'UrbanSway' },
      { id: 2, name: 'Silk Blouse', price: 1299, category: 'Tops', img: '👚', vendor: 'StyleBloom' },
      { id: 3, name: 'Denim Skirt', price: 1799, category: 'Bottoms', img: '👖', vendor: 'SugarThreads' },
      { id: 4, name: 'Winter Jacket', price: 3999, category: 'Outerwear', img: '🧥', vendor: 'UrbanSway' },
      { id: 5, name: 'Yoga Pants', price: 1499, category: 'Activewear', img: '🏋️', vendor: 'StyleBloom' },
      { id: 6, name: 'Satin Nightwear', price: 999, category: 'Lingerie', img: '💄', vendor: 'SugarThreads' },
    ];
    
    // Filter products based on logged-in vendor
    const loggedInUser = JSON.parse(localStorage.getItem('user')) || {};
    const vendorProducts = allProducts.filter(product => product.vendor === loggedInUser.vendor);
    setProducts(vendorProducts);
  };

  const loadUsers = () => {
    // In a real app, this would come from an API
    const allUsers = [
      { id: 1, username: 'StyleBloomAdmin', email: 'StyleBloom@gmail.com', role: 'Admin', joined: '2024-01-15' },
      { id: 2, username: 'UrbanSwayAdmin', email: 'UrbanSway@gmail.com', role: 'Admin', joined: '2024-01-20' },
      { id: 3, username: 'SugarThreadsAdmin', email: 'SugarThreads@gmail.com', role: 'Admin', joined: '2024-01-25' },
      { id: 4, username: 'user1', email: 'user1@example.com', role: 'Customer', joined: '2024-02-20' },
      { id: 5, username: 'user2', email: 'user2@example.com', role: 'Customer', joined: '2024-03-10' },
    ];
    
    // Filter users based on logged-in vendor
    const loggedInUser = JSON.parse(localStorage.getItem('user')) || {};
    const vendorUsers = allUsers.filter(user => 
      user.role === 'Customer' || 
      (user.role === 'Admin' && user.email === `${loggedInUser.vendor}@gmail.com`)
    );
    setUsers(vendorUsers);
  };

  const loadOrders = () => {
    // In a real app, this would come from an API
    const allOrders = [
      { id: 1001, customer: 'user1', total: 3798, status: 'Delivered', date: '2024-05-15', vendor: 'StyleBloom' },
      { id: 1002, customer: 'user2', total: 5297, status: 'Processing', date: '2024-05-18', vendor: 'UrbanSway' },
      { id: 1003, customer: 'user1', total: 1499, status: 'Shipped', date: '2024-05-20', vendor: 'SugarThreads' },
      { id: 1004, customer: 'user2', total: 2999, status: 'Delivered', date: '2024-05-22', vendor: 'StyleBloom' },
      { id: 1005, customer: 'user1', total: 4599, status: 'Processing', date: '2024-05-25', vendor: 'UrbanSway' },
      { id: 1006, customer: 'user2', total: 1299, status: 'Shipped', date: '2024-05-28', vendor: 'SugarThreads' },
    ];
    
    // Filter orders based on logged-in vendor
    const loggedInUser = JSON.parse(localStorage.getItem('user')) || {};
    const vendorOrders = allOrders.filter(order => order.vendor === loggedInUser.vendor);
    setOrders(vendorOrders);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (newProduct.name && newProduct.price && newProduct.category) {
      // Get the logged-in vendor
      const loggedInUser = JSON.parse(localStorage.getItem('user')) || {};
      const product = {
        id: products.length + 1,
        ...newProduct,
        vendor: loggedInUser.vendor || 'StyleBloom',
        price: parseInt(newProduct.price)
      };
      setProducts([...products, product]);
      setNewProduct({ name: '', price: '', category: '', img: '', vendor: '' });
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      img: product.img,
      vendor: product.vendor
    });
  };

  const handleUpdateProduct = (e) => {
    e.preventDefault();
    if (editingProduct && newProduct.name && newProduct.price && newProduct.category) {
      const updatedProducts = products.map(p => 
        p.id === editingProduct.id 
          ? { ...p, ...newProduct, price: parseInt(newProduct.price) }
          : p
      );
      setProducts(updatedProducts);
      setEditingProduct(null);
      setNewProduct({ name: '', price: '', category: '', img: '', vendor: '' });
    }
  };

  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleEditUser = (user) => {
    alert(`Editing user ${user.username}`);
    // In a real application, this would open a modal or form to edit the user
  };

  const handleDeleteUser = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id));
      alert('User deleted successfully');
    }
  };

  const handleViewUser = (user) => {
    alert(`Viewing details for user ${user.username}`);
    // In a real application, this would show user details in a modal or separate page
  };

  const [editingUser, setEditingUser] = useState(null);

  const Dashboard = () => {
    // Get the logged-in user
    const loggedInUser = JSON.parse(localStorage.getItem('user')) || {};
    
    // Show welcome message only for StyleBloom admin
    const showWelcomeMessage = loggedInUser.email === 'StyleBloom@gmail.com' && loggedInUser.vendor === 'StyleBloom';
    
    return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h2>Dashboard Overview</h2>
          {showWelcomeMessage && (
            <p className="dashboard-subtitle">Welcome back! Here's what's happening with your store today.</p>
          )}
        </div>
        <div className="dashboard-actions">
          <button className="refresh-btn" onClick={() => window.location.reload()}>
            <span className="icon">↻</span> Refresh Data
          </button>
          <button className="export-btn">
            <span className="icon">📊</span> Export Report
          </button>
        </div>
      </div>
      
      <div className="stats-grid">
        <div 
          className="stat-card products-card"
          onClick={() => setActiveTab('products')}
        >
          <div className="stat-header">
            <div className="stat-icon">📦</div>
            <div className="stat-change positive">↑ 12%</div>
          </div>
          <h3>{products.length}</h3>
          <p>{(JSON.parse(localStorage.getItem('user')) || {}).vendor || 'StyleBloom'} Products</p>
          <div className="stat-footer">
            <span className="stat-period">from last month</span>
          </div>
        </div>
        
        <div 
          className="stat-card users-card"
          onClick={() => setActiveTab('users')}
        >
          <div className="stat-header">
            <div className="stat-icon">👥</div>
            <div className="stat-change positive">↑ 8%</div>
          </div>
          <h3>{users.length}</h3>
          <p>Active Users</p>
          <div className="stat-footer">
            <span className="stat-period">from last month</span>
          </div>
        </div>
        
        <div 
          className="stat-card orders-card"
          onClick={() => setActiveTab('orders')}
        >
          <div className="stat-header">
            <div className="stat-icon">📋</div>
            <div className="stat-change positive">↑ 5%</div>
          </div>
          <h3>{orders.length}</h3>
          <p>New Orders</p>
          <div className="stat-footer">
            <span className="stat-period">from last month</span>
          </div>
        </div>
        
        <div className="stat-card revenue-card">
          <div className="stat-header">
            <div className="stat-icon">💰</div>
            <div className="stat-change positive">↑ 15%</div>
          </div>
          <h3>₹{orders.reduce((sum, order) => sum + order.total, 0).toLocaleString()}</h3>
          <p>{(JSON.parse(localStorage.getItem('user')) || {}).vendor || 'StyleBloom'} Revenue</p>
          <div className="stat-footer">
            <span className="stat-period">from last month</span>
          </div>
        </div>
      </div>
      
      <div className="dashboard-charts">
        <div className="chart-card sales-performance-card">
          <div className="chart-header">
            <div>
              <h3>Sales Performance</h3>
              <p className="chart-subtitle">Track your revenue growth over time</p>
            </div>
            <div className="chart-controls">
              <button className="chart-btn active">Week</button>
              <button className="chart-btn">Month</button>
              <button className="chart-btn">Year</button>
            </div>
          </div>
          <div className="sales-chart">
            <div className="chart-container">
              <div className="y-axis">
                <span>₹4K</span>
                <span>₹3K</span>
                <span>₹2K</span>
                <span>₹1K</span>
                <span>₹0</span>
              </div>
              <div className="chart-content">
                <div className="chart-bars">
                  <div className="chart-bar" style={{height: '70%'}}>
                    <span className="bar-value">₹2.4K</span>
                    <span>Mon</span>
                  </div>
                  <div className="chart-bar" style={{height: '85%'}}>
                    <span className="bar-value">₹2.9K</span>
                    <span>Tue</span>
                  </div>
                  <div className="chart-bar" style={{height: '60%'}}>
                    <span className="bar-value">₹2.0K</span>
                    <span>Wed</span>
                  </div>
                  <div className="chart-bar" style={{height: '90%'}}>
                    <span className="bar-value">₹3.1K</span>
                    <span>Thu</span>
                  </div>
                  <div className="chart-bar" style={{height: '75%'}}>
                    <span className="bar-value">₹2.6K</span>
                    <span>Fri</span>
                  </div>
                  <div className="chart-bar" style={{height: '95%'}}>
                    <span className="bar-value">₹3.3K</span>
                    <span>Sat</span>
                  </div>
                  <div className="chart-bar" style={{height: '65%'}}>
                    <span className="bar-value">₹2.2K</span>
                    <span>Sun</span>
                  </div>
                </div>
                <div className="x-axis">
                  <span>Mon</span>
                  <span>Tue</span>
                  <span>Wed</span>
                  <span>Thu</span>
                  <span>Fri</span>
                  <span>Sat</span>
                  <span>Sun</span>
                </div>
              </div>
            </div>
            <div className="chart-summary">
              <div className="summary-item">
                <div className="summary-value">₹18.5K</div>
                <div className="summary-label">Total Revenue</div>
                <div className="summary-change positive">↑ 12.5%</div>
              </div>
              <div className="summary-item">
                <div className="summary-value">42</div>
                <div className="summary-label">Total Orders</div>
                <div className="summary-change positive">↑ 8.2%</div>
              </div>
              <div className="summary-item">
                <div className="summary-value">₹440</div>
                <div className="summary-label">Avg. Order</div>
                <div className="summary-change negative">↓ 2.1%</div>
              </div>
            </div>
          </div>
        </div>
        <div className="chart-card">
          <div className="chart-header">
            <h3>Recent Activity</h3>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <div className="activity-icon success">🛒</div>
              <div className="activity-content">
                <p><strong>New order</strong> received from <span className="highlight">Sarah Johnson</span></p>
                <span className="activity-time">2 minutes ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon info">👤</div>
              <div className="activity-content">
                <p><strong>New user</strong> registered: <span className="highlight">Michael Chen</span></p>
                <span className="activity-time">15 minutes ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon warning">📦</div>
              <div className="activity-content">
                <p><strong>Product</strong> added: <span className="highlight">Summer Dress Collection</span></p>
                <span className="activity-time">1 hour ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon success">💰</div>
              <div className="activity-content">
                <p><strong>Payment</strong> completed for order <span className="highlight">#1001</span></p>
                <span className="activity-time">2 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid">
          <button className="action-card" onClick={() => setActiveTab('products')}>
            <span className="action-icon">➕</span>
            <span className="action-text">Add Product</span>
          </button>
          <button className="action-card" onClick={() => setActiveTab('orders')}>
            <span className="action-icon">📋</span>
            <span className="action-text">View Orders</span>
          </button>
          <button className="action-card" onClick={() => setActiveTab('users')}>
            <span className="action-icon">👥</span>
            <span className="action-text">Manage Users</span>
          </button>
          <button className="action-card">
            <span className="action-icon">📢</span>
            <span className="action-text">Send Notification</span>
          </button>
        </div>
      </div>
    </div>
  );
  }
  const Products = () => (
    <div className="products-section">
      <div className="section-header">
        <h2>Manage Products</h2>
        <div className="section-actions">
          <button className="refresh-btn" onClick={() => window.location.reload()}>
            <span className="icon">↻</span> Refresh
          </button>
        </div>
      </div>
      <div className="product-form-card">
        <div className="card-header">
          <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
        </div>
        <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct} className="product-form">
          <div className="form-row">
            <div className="form-group">
              <label>Product Name</label>
              <input
                type="text"
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                placeholder="Enter product name"
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                value={newProduct.category}
                onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                required>
                <option value="">Select Category</option>
                <option value="Dresses">Dresses</option>
                <option value="Tops">Tops</option>
                <option value="Bottoms">Bottoms</option>
                <option value="Outerwear">Outerwear</option>
                <option value="Activewear">Activewear</option>
                <option value="Lingerie">Lingerie</option>
                <option value="Ethnic Wear">Ethnic Wear</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Price (₹)</label>
              <input
                type="number"
                value={newProduct.price}
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                placeholder="Enter price"
                required
              />
            </div>
            <div className="form-group">
              <label>Vendor</label>
              <input
                type="text"
                value={newProduct.vendor}
                onChange={(e) => setNewProduct({...newProduct, vendor: e.target.value})}
                placeholder="Enter vendor name"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Product Icon</label>
            <div className="icon-selector">
              <input
                type="text"
                value={newProduct.img}
                onChange={(e) => setNewProduct({...newProduct, img: e.target.value})}
                placeholder="e.g., 👗, 👚, 👖"
              />
              <div className="icon-preview">{newProduct.img || '🖼️'}</div>
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="submit-btn">
              <span className="icon">{editingProduct ? '✏️' : '➕'}</span>
              {editingProduct ? 'Update Product' : 'Add Product'}
            </button>
            {editingProduct && (
              <button 
                type="button" 
                className="cancel-btn"
                onClick={() => {
                  setEditingProduct(null);
                  setNewProduct({ name: '', price: '', category: '', img: '', vendor: '' });
                }}
              >
                <span className="icon">❌</span>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
      
      <div className="products-list-card">
        <div className="card-header">
          <h3>Product List</h3>
          <div className="list-actions">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Search products..." />
            </div>
            <div className="results-info">
              Showing {products.length} of {products.length} products
            </div>
          </div>
        </div>
        <div className="table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>Icon</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Vendor</th>
                <th className="actions-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  <td className="icon-cell">
                    <span className="product-icon">{product.img}</span>
                  </td>
                  <td>
                    <div className="product-info">
                      <div className="product-name">{product.name}</div>
                    </div>
                  </td>
                  <td>
                    <span className="category-badge">{product.category}</span>
                  </td>
                  <td className="price-cell">₹{product.price.toLocaleString()}</td>
                  <td>{product.vendor}</td>
                  <td className="actions-cell">
                    <button 
                      className="action-btn edit-btn"
                      onClick={() => handleEditProduct(product)}
                      title="Edit Product"
                    >
                      <span className="icon">✏️</span>
                    </button>
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => handleDeleteProduct(product.id)}
                      title="Delete Product"
                    >
                      <span className="icon">🗑️</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <div className="pagination">
            <button className="pagination-btn disabled">Previous</button>
            <span className="page-info">Page 1 of 1</span>
            <button className="pagination-btn disabled">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
  const Users = () => (
    <div className="users-section">
      <div className="section-header">
        <h2>User Management</h2>
        <div className="section-actions">
          <button className="refresh-btn" onClick={() => window.location.reload()}>
            <span className="icon">↻</span> Refresh
          </button>
          <button className="add-user-btn" onClick={() => alert('Add new user functionality')}>
            <span className="icon">➕</span> Add User
          </button>
        </div>
      </div>
      <div className="users-list-card">
        <div className="card-header">
          <h3>User List</h3>
          <div className="list-actions">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Search users..." />
            </div>
            <div className="filter-controls">
              <select className="filter-select">
                <option>All Roles</option>
                <option>Admin</option>
                <option>Customer</option>
              </select>
              <select className="filter-select">
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <div className="results-info">
              Showing {users.length} of {users.length} users
            </div>
          </div>
        </div>
        
        <div className="table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Joined</th>
                <th>Last Active</th>
                <th>Status</th>
                <th className="actions-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>
                    <div className="user-info">
                      <div className="user-avatar">👤</div>
                      <div className="user-details">
                        <div className="username">{user.username}</div>
                        <div className="user-id">ID: {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="email-cell">{user.email}</td>
                  <td>{user.joined}</td>
                  <td>2 hours ago</td>
                  <td>
                    <span className="status-badge active">
                      Active
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button 
                      className="action-btn view-btn" 
                      title="View Details"
                      onClick={() => handleViewUser(user)}
                    >
                      <span className="icon">👁️</span>
                    </button>
                    <button 
                      className="action-btn edit-btn" 
                      title="Edit User"
                      onClick={() => handleEditUser(user)}
                    >
                      <span className="icon">✏️</span>
                    </button>
                    <button 
                      className="action-btn delete-btn" 
                      title="Delete User"
                      onClick={() => handleDeleteUser(user.id)}
                    >
                      <span className="icon">🗑️</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <div className="results-per-page">
            <span>Show:</span>
            <select className="per-page-select">
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>All</option>
            </select>
          </div>
          <div className="pagination">
            <button className="pagination-btn disabled">Previous</button>
            <span className="page-info">Page 1 of 1</span>
            <button className="pagination-btn disabled">Next</button>
          </div>
        </div>
      </div>
      <div className="user-stats-card">
        <h3>User Statistics</h3>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{users.length}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">2</div>
            <div className="stat-label">Admins</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{users.length - 2}</div>
            <div className="stat-label">Customers</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">98%</div>
            <div className="stat-label">Active</div>
          </div>
        </div>
      </div>
    </div>
  );
  const Orders = () => (
    <div className="orders-section">
      <div className="section-header">
        <h2>Order Management</h2>
        <div className="section-actions">
          <button className="refresh-btn" onClick={() => window.location.reload()}>
            <span className="icon">↻</span> Refresh
          </button>
        </div>
      </div>
      
      <div className="orders-list-card">
        <div className="card-header">
          <h3>Order List</h3>
          <div className="list-actions">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Search orders..." />
            </div>
            <div className="results-info">
              Showing {orders.length} of {orders.length} orders
            </div>
          </div>
        </div>
        
        <div className="table-container">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th className="actions-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>
                    <div className="order-info">
                      <div className="order-id">#{order.id}</div>
                      <div className="order-items">3 items</div>
                    </div>
                  </td>
                  <td>
                    <div className="customer-info">
                      <div className="customer-name">{order.customer}</div>
                    </div>
                  </td>
                  <td className="price-cell">₹{order.total.toLocaleString()}</td>
                  <td>
                    <span className={`status-badge ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{order.date}</td>
                  <td className="actions-cell">
                    <button 
                      className="action-btn view-btn" 
                      title="View Details"
                      onClick={() => alert(`Viewing details for order #${order.id}`)}
                    >
                      <span className="icon">👁️</span>
                    </button>
                    <button 
                      className="action-btn edit-btn" 
                      title="Edit Order"
                      onClick={() => alert(`Editing order #${order.id}`)}
                    >
                      <span className="icon">✏️</span>
                    </button>
                    <button 
                      className="action-btn delete-btn" 
                      title="Cancel Order"
                      onClick={() => alert(`Cancelling order #${order.id}`)}
                    >
                      <span className="icon">❌</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="table-footer">
          <div className="pagination">
            <button className="pagination-btn disabled">Previous</button>
            <span className="page-info">Page 1 of 1</span>
            <button className="pagination-btn disabled">Next</button>
          </div>
        </div>
      </div>
    </div>
  );

  // Get the logged-in user to determine vendor
  const loggedInUser = JSON.parse(localStorage.getItem('user')) || {};
  const vendorClass = loggedInUser.vendor ? loggedInUser.vendor.toLowerCase() : '';
  
  return (
    <div className="admin-container">
      <header className={`admin-header ${vendorClass}`}>
        <div className="logo">🛒 Admin Panel</div>
        <div className="admin-actions">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className="admin-content">
        <nav className="admin-sidebar">
          <ul>
            <li>
              <button 
                className={activeTab === 'dashboard' ? 'active' : ''}
                onClick={() => setActiveTab('dashboard')}
              >
                Dashboard
              </button>
            </li>
            <li>
              <button 
                className={activeTab === 'products' ? 'active' : ''}
                onClick={() => setActiveTab('products')}
              >
                Products
              </button>
            </li>
            <li>
              <button 
                className={activeTab === 'users' ? 'active' : ''}
                onClick={() => setActiveTab('users')}
              >
                Users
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
          </ul>
        </nav>
        <main className="admin-main">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'products' && <Products />}
          {activeTab === 'users' && <Users />}
          {activeTab === 'orders' && <Orders />}
        </main>
      </div>
    </div>
  );
}
export default Admin;