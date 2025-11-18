import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Blazers() {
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
    { id: 3201, name: 'Wool Blazer', price: 3499, img: 'https://i.pinimg.com/1200x/44/f9/73/44f973203ec8122a0f7b7a7a400d4103.jpg', category: 'Blazers', vendor: 'StyleBloom' },
    { id: 3202, name: 'Velvet Blazer', price: 4299, img: ' https://i.pinimg.com/1200x/80/c2/ef/80c2ef30dbd18a6511a7c9a06a594357.jpg', category: 'Blazers', vendor: 'UrbanSway' },
    { id: 3203, name: 'Oversized Blazer', price: 3799, img: 'https://i.pinimg.com/1200x/9c/b3/87/9cb38718d183878a7abd4fc032d0e337.jpg', category: 'Blazers', vendor: 'SugarThreads' },
    { id: 3204, name: 'Double-Breasted Blazer', price: 3999, img: 'https://i.pinimg.com/1200x/58/f4/af/58f4af1fe0339a4cfdb093ae2dfdf44f.jpg', category: 'Blazers', vendor: 'StyleBloom' },
    { id: 3205, name: 'Checked Blazer', price: 3599, img: 'https://i.pinimg.com/1200x/07/87/5e/07875ef5a04845d2ad92cce850dbfd7f.jpg', category: 'Blazers', vendor: 'UrbanSway' },
    { id: 3206, name: 'Long Blazer', price: 3899, img: 'https://i.pinimg.com/736x/eb/86/9e/eb869ed031f97dae2b50bd3f3cf7b3dc.jpg', category: 'Blazers', vendor: 'SugarThreads' },
    { id: 3207, name: 'Cropped Blazer', price: 3299, img: 'https://i.pinimg.com/1200x/c7/12/b0/c712b0e3e7e30c022357ba503296e561.jpg', category: 'Blazers', vendor: 'StyleBloom' },
    { id: 3208, name: 'Puff Sleeve Blazer', price: 4099, img: 'https://i.pinimg.com/1200x/c6/fe/67/c6fe67727d5ef0a2ed99aeb10170e8f0.jpg', category: 'Blazers', vendor: 'UrbanSway' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    alert(`👔 Professional & Chic! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Power dressing! ✨`);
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
          <h1>Blazers Collection</h1>
          <p>Professional and stylish blazers for every occasion</p>
        </div>
        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Blazers ({products.length} items)</h2>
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

export default Blazers;
