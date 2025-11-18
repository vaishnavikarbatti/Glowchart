import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Coats() {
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
    { id: 3101, name: 'Leather Coat', price: 5999, img: 'https://i.pinimg.com/1200x/44/2e/50/442e506b4ed1d990ca677e6faefc7f32.jpg', category: 'Coats', vendor: 'SugarThreads' },
    { id: 3102, name: 'Trench Coat', price: 4499, img: 'https://i.pinimg.com/1200x/ff/97/ae/ff97ae9fd32bdeb4832e651a83ef7a29.jpg', category: 'Coats', vendor: 'UrbanSway' },
    { id: 3103, name: 'Wool Coat', price: 5499, img: ' https://i.pinimg.com/1200x/0c/de/65/0cde652ef80efe0d607ead6d1fd92840.jpg', category: 'Coats', vendor: 'StyleBloom' },
    { id: 3104, name: 'Pea Coat', price: 4799, img: ' https://i.pinimg.com/1200x/af/f2/2c/aff22cb0c33097033bd2928d71ff0da8.jpg', category: 'Coats', vendor: 'SugarThreads' },
    { id: 3105, name: 'Long Coat', price: 6299, img: 'https://i.pinimg.com/1200x/81/63/7f/81637f95e1fb262bdafdf518d7f51acf.jpg', category: 'Coats', vendor: 'UrbanSway' },
    { id: 3106, name: 'Belted Coat', price: 5799, img: 'https://i.pinimg.com/1200x/56/34/cd/5634cd37342c73d11fcc0b2a197ad64d.jpg', category: 'Coats', vendor: 'StyleBloom' },
    { id: 3107, name: 'Camel Coat', price: 5299, img: ' https://i.pinimg.com/1200x/53/b8/db/53b8dbd3bfdf137a52b33403bfdc2f86.jpg', category: 'Coats', vendor: 'SugarThreads' },
    { id: 3108, name: 'Oversized Coat', price: 5999, img: ' https://i.pinimg.com/1200x/80/af/b0/80afb06da72c6093e67778d14d5db7df.jpg', category: 'Coats', vendor: 'UrbanSway' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    alert(`🧥 Elegant Choice! ${product.name} (Size: ${productWithSize.size}) added!\nPrice: ₹${product.price}\n\nSophisticated warmth! ✨`);
    navigate('/cart');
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
          <h1>Coats Collection</h1>
          <p>Elegant and warm coats for the cold season</p>
        </div>
        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Coats ({products.length} items)</h2>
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
                  <div className="dress-img">
                    <img src={product.img} alt={product.name} />
                    <span className="vendor-badge">{product.vendor}</span>
                  </div>
                  <div className="dress-info">
                    <p className="dress-category">{product.category}</p>
                    <h4>{product.name}</h4>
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
            <p>Your trusted online destination for premium women's clothing.</p>
          </div>
          <div className="footer-section">
            <h3>Shop</h3>
            <ul><li><a href="#dresses">Dresses</a></li><li><a href="#tops">Tops & Shirts</a></li></ul>
          </div>
          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul><li><a href="/contact">Contact Us</a></li><li><a href="#shipping">Shipping Information</a></li></ul>
          </div>
          <div className="footer-section">
            <h3>Contact Info</h3>
            <ul className="contact-info"><li>📍 123 Fashion Street, NY 10001</li><li>📞 +1 (555) 123-4567</li></ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 GlowCart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Coats;
