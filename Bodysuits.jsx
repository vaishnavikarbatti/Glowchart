import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Bodysuits() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('categories');
  const { addToCart, getCartCount } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeChange = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const products = [
    { id: 1701, name: 'Black Bodysuit', price: 1199, img: 'https://i.pinimg.com/1200x/12/80/36/128036c861b73d9a0d6be205116cbbe2.jpg', category: 'Bodysuits', vendor: 'StyleBloom' },
    { id: 1702, name: 'White Bodysuit', price: 1099, img: 'https://i.pinimg.com/736x/ee/ff/11/eeff11c8e9f67b9c8a0e3f3f1e2e3f3.jpg', category: 'Bodysuits', vendor: 'UrbanSway' },
    { id: 1703, name: 'Lace Bodysuit', price: 1399, img: 'https://i.pinimg.com/736x/22/33/44/223344d3892b7a1a60d69b99b5fbdb47.jpg', category: 'Bodysuits', vendor: 'SugarThreads' },
    { id: 1704, name: 'Long Sleeve Bodysuit', price: 1299, img: 'https://i.pinimg.com/736x/55/66/77/556677e90ac63d40c9f8074440c07b08.jpg', category: 'Bodysuits', vendor: 'StyleBloom' },
    { id: 1705, name: 'Off-Shoulder Bodysuit', price: 1449, img: 'https://i.pinimg.com/736x/88/99/aa/8899aad042f8c5002a22ea0ae3c3e7ab.jpg', category: 'Bodysuits', vendor: 'UrbanSway' },
    { id: 1706, name: 'Mesh Bodysuit', price: 1349, img: 'https://i.pinimg.com/736x/bb/cc/dd/bbccdd44a4a64db10835600fef18cd06.jpg', category: 'Bodysuits', vendor: 'SugarThreads' },
    { id: 1707, name: 'Ribbed Bodysuit', price: 1149, img: 'https://i.pinimg.com/736x/ee/11/22/ee1122f5e3496e209520e203dcb990a7.jpg', category: 'Bodysuits', vendor: 'StyleBloom' },
    { id: 1708, name: 'Cutout Bodysuit', price: 1499, img: 'https://i.pinimg.com/736x/ff/22/33/ff22338ac48cae54ce98b86d50c569bfb.jpg', category: 'Bodysuits', vendor: 'UrbanSway' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    alert(`💃 Sleek & Sexy! ${product.name} added to cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

Perfect fit guaranteed! ✨`);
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
          <h1>Bodysuits Collection</h1>
          <p>Sleek and versatile bodysuits for a flawless silhouette</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Bodysuits ({products.length} items)</h2>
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
            <ul>
              <li><a href="#dresses">Dresses</a></li>
              <li><a href="#tops">Tops & Shirts</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="#shipping">Shipping Information</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact Info</h3>
            <ul className="contact-info">
              <li>📍 123 Fashion Street, NY 10001</li>
              <li>📞 +1 (555) 123-4567</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 GlowCart. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Bodysuits;
