import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Auth.css';

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('customer');
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
    const trimmedEmail = formData.email.trim();
    const trimmedPassword = formData.password.trim();
    
    // Debugging: log the form data
    console.log('Form data:', formData);
    console.log('Trimmed email:', trimmedEmail);
    console.log('Trimmed password:', trimmedPassword);
    console.log('Email length:', trimmedEmail.length);
    console.log('Password length:', trimmedPassword.length);
    console.log('Email char codes:', [...trimmedEmail].map(c => c.charCodeAt(0)));
    
    let isAdmin = false;
    let vendor = '';
    
    if (role === 'admin') {
      // Admin login for different vendors
      if (trimmedEmail === 'StyleBloom@gmail.com' && trimmedPassword === 'StyleBloom') {
        isAdmin = true;
        vendor = 'StyleBloom';
      } else if (trimmedEmail === 'UrbanSway@gmail.com' && trimmedPassword === 'UrbanSway') {
        isAdmin = true;
        vendor = 'UrbanSway';
      } else if (trimmedEmail === 'SugarThreads@gmail.com' && trimmedPassword === 'SugarThreads') {
        isAdmin = true;
        vendor = 'SugarThreads';
      } else {
        alert('Invalid admin credentials. Please use one of the following:\n\nStyleBloom: StyleBloom@gmail.com / StyleBloom\nUrbanSway: UrbanSway@gmail.com / UrbanSway\nSugarThreads: SugarThreads@gmail.com / SugarThreads');
        return;
      }
    }
    
    // Store user data in localStorage
    const userData = {
      email: trimmedEmail,
      username: trimmedEmail.split('@')[0],
      loggedIn: true,
      isAdmin: isAdmin,
      vendor: vendor
    };
    
    localStorage.setItem('user', JSON.stringify(userData));
    
    console.log('Login successful:', formData);
    
    // Navigate based on role
    if (isAdmin) {
      navigate('/admin');
    } else {
      navigate('/home');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card login-card">
        <h2>Login as {role === 'admin' ? 'Admin' : 'Customer'}</h2>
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

          <button type="submit" className="auth-button">Login as {role === 'admin' ? 'Admin' : 'Customer'}</button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
          <p><Link to="/">← Back to Role Selection</Link></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
