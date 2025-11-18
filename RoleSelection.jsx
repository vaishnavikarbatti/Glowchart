import { useNavigate } from 'react-router-dom';
import './RoleSelection.css';

function RoleSelection() {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    // Store selected role in localStorage
    localStorage.setItem('selectedRole', role);
    navigate('/login');
  };

  return (
    <div className="role-selection-container">
      <div className="role-selection-card">
        <div className="logo-section">
          <div className="logo-icon">🛒</div>
          <h1>Welcome to <span className="highlight">GlowCart</span></h1>
          <p className="subtitle">Your ultimate shopping destination</p>
        </div>
        
        <div className="instruction">
          <h2>Select Your Access Level</h2>
          <p>Choose the appropriate panel for your role</p>
        </div>
        
        <div className="roles-grid">
          <div 
            className="role-card customer-role"
            onClick={() => handleRoleSelect('customer')}
          >
            <div className="role-badge">👤</div>
            <div className="role-content">
              <h3>Customer</h3>
              <p className="role-description">Shop our latest collections and manage your orders</p>
              <button className="role-button customer-button">
                Continue as Customer
              </button>
            </div>
          </div>
          
          <div 
            className="role-card admin-role"
            onClick={() => handleRoleSelect('admin')}
          >
            <div className="role-badge">👑</div>
            <div className="role-content">
              <h3>Admin</h3>
              <p className="role-description">Manage products, orders, and customer accounts</p>
              <button className="role-button admin-button">
                Continue as Admin
              </button>
            </div>
          </div>
        </div>
        
        <div className="role-footer">
          <p>Can't decide? <a href="/contact">Contact support</a> for assistance</p>
        </div>
      </div>
    </div>
  );
}

export default RoleSelection;