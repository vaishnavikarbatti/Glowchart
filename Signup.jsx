import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState('customer');
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  useEffect(() => {
    // Check if role is stored in localStorage
    const savedRole = localStorage.getItem('selectedRole');
    if (savedRole) {
      setRole(savedRole);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Trim whitespace from inputs
    const trimmedUsername = formData.username.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPassword = formData.password.trim();
    const trimmedConfirmPassword = formData.confirmPassword.trim();
    
    if (trimmedPassword !== trimmedConfirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    // Check if this is an admin signup
    const isAdmin = role === 'admin';
    let vendor = '';
    
    // Special handling for admin signup
    if (isAdmin) {
      // For demo purposes, we'll use vendor-specific admin credentials
      if (trimmedEmail === 'StyleBloom@gmail.com' && trimmedPassword === 'StyleBloom') {
        vendor = 'StyleBloom';
      } else if (trimmedEmail === 'UrbanSway@gmail.com' && trimmedPassword === 'UrbanSway') {
        vendor = 'UrbanSway';
      } else if (trimmedEmail === 'SugarThreads@gmail.com' && trimmedPassword === 'SugarThreads') {
        vendor = 'SugarThreads';
      } else {
        alert('For demo purposes, please use one of the following admin credentials:\n\nStyleBloom: StyleBloom@gmail.com / StyleBloom\nUrbanSway: UrbanSway@gmail.com / UrbanSway\nSugarThreads: SugarThreads@gmail.com / SugarThreads');
        return;
      }
    }
    
    // Store user data in localStorage
    const userData = {
      username: trimmedUsername,
      email: trimmedEmail,
      loggedIn: true,
      isAdmin: isAdmin,
      vendor: vendor
    };
    
    localStorage.setItem('user', JSON.stringify(userData));
    
    console.log('Signup successful:', formData);
    
    // Navigate based on role
    if (isAdmin) {
      navigate('/admin');
    } else {
      navigate('/home');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card signup-card">
        <h2>Sign Up as {role === 'admin' ? 'Admin' : 'Customer'}</h2>
        <div className="role-toggle">
          <button 
            className={`role-btn ${role === 'customer' ? 'active' : ''}`}
            onClick={() => {
              setRole('customer');
              localStorage.setItem('selectedRole', 'customer');
            }}
          >
            Customer
          </button>
          <button 
            className={`role-btn ${role === 'admin' ? 'active' : ''}`}
            onClick={() => {
              setRole('admin');
              localStorage.setItem('selectedRole', 'admin');
            }}
          >
            Admin
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-button">Sign Up as {role === 'admin' ? 'Admin' : 'Customer'}</button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Login</Link></p>
          <p><Link to="/">← Back to Role Selection</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
