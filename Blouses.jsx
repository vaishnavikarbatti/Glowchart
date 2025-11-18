import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Blouses() {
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
    { id: 1201, name: 'Silk Blouse', price: 1499, img: 'https://i.pinimg.com/736x/aa/11/22/aa1122c8e9f67b9c8a0e3f3f1e2e3f3.jpg', category: 'Blouses', vendor: 'UrbanSway' },
    { id: 1202, name: 'Chiffon Blouse', price: 1299, img: 'https://i.pinimg.com/736x/bb/33/44/bb3344d3892b7a1a60d69b99b5fbdb47.jpg', category: 'Blouses', vendor: 'StyleBloom' },
    { id: 1203, name: 'Ruffled Blouse', price: 1399, img: 'https://i.pinimg.com/736x/cc/55/66/cc5566e90ac63d40c9f8074440c07b08.jpg', category: 'Blouses', vendor: 'SugarThreads' },
    { id: 1204, name: 'Bow Tie Blouse', price: 1599, img: 'https://i.pinimg.com/736x/dd/77/88/dd7788d042f8c5002a22ea0ae3c3e7ab.jpg', category: 'Blouses', vendor: 'UrbanSway' },
    { id: 1205, name: 'Peplum Blouse', price: 1449, img: 'https://i.pinimg.com/736x/ee/99/aa/ee99aa44a4a64db10835600fef18cd06.jpg', category: 'Blouses', vendor: 'StyleBloom' },
    { id: 1206, name: 'Floral Blouse', price: 1249, img: 'https://i.pinimg.com/736x/ff/11/bb/ff11bbf5e3496e209520e203dcb990a7.jpg', category: 'Blouses', vendor: 'SugarThreads' },
    { id: 1207, name: 'Pussy Bow Blouse', price: 1699, img: 'https://i.pinimg.com/736x/11/22/cc/1122cc8ac48cae54ce98b86d50c569bfb.jpg', category: 'Blouses', vendor: 'UrbanSway' },
    { id: 1208, name: 'Wrap Blouse', price: 1549, img: 'https://i.pinimg.com/736x/22/33/dd/2233dd472da8d0c172c06884199f4d1762.jpg', category: 'Blouses', vendor: 'StyleBloom' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    alert(`✨ Elegant Choice! ${product.name} added to cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

Sophistication at its best! 💼`);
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
          <h1>Blouses Collection</h1>
          <p>Elegant and sophisticated blouses for every occasion</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Blouses ({products.length} items)</h2>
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

export default Blouses;
