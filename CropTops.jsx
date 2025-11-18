import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function CropTops() {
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
    { id: 1101, name: 'Ribbed Crop Top', price: 899, img: 'https://i.pinimg.com/736x/d4/a8/53/d4a853c8e9f67b9c8a0e3f3f1e2e3f3.jpg', category: 'Crop Tops', vendor: 'UrbanSway' },
    { id: 1102, name: 'Tie-Front Crop', price: 749, img: 'https://i.pinimg.com/736x/82/b5/11/82b511d3892b7a1a60d69b99b5fbdb47.jpg', category: 'Crop Tops', vendor: 'StyleBloom' },
    { id: 1103, name: 'Lace Crop Top', price: 1099, img: 'https://i.pinimg.com/736x/f7/35/99/f73599e90ac63d40c9f8074440c07b08.jpg', category: 'Crop Tops', vendor: 'SugarThreads' },
    { id: 1104, name: 'Off-Shoulder Crop', price: 999, img: 'https://i.pinimg.com/736x/a3/67/44/a36744d042f8c5002a22ea0ae3c3e7ab.jpg', category: 'Crop Tops', vendor: 'UrbanSway' },
    { id: 1105, name: 'Halter Crop Top', price: 849, img: 'https://i.pinimg.com/736x/c1/29/88/c1298844a4a64db10835600fef18cd06.jpg', category: 'Crop Tops', vendor: 'StyleBloom' },
    { id: 1106, name: 'Ruched Crop Top', price: 799, img: 'https://i.pinimg.com/736x/b9/81/cc/b981ccf5e3496e209520e203dcb990a7.jpg', category: 'Crop Tops', vendor: 'SugarThreads' },
    { id: 1107, name: 'Square Neck Crop', price: 899, img: 'https://i.pinimg.com/736x/e5/42/7d/e5427d8ac48cae54ce98b86d50c569bfb.jpg', category: 'Crop Tops', vendor: 'UrbanSway' },
    { id: 1108, name: 'Puff Sleeve Crop', price: 1049, img: 'https://i.pinimg.com/736x/d8/94/31/d89431472da8d0c172c06884199f4d1762.jpg', category: 'Crop Tops', vendor: 'StyleBloom' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `🌸 Trendy Pick! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Show off your style! ✨`,
      `💕 Cute Alert! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Perfect crop! 😍`,
      `⭐ Fashion Forward! ${product.name} in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

Slay the look! 🔥`,
      `✨ Summer Ready! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Flaunt it! 💃`,
      `🌟 Chic Choice! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Absolutely stunning! 💫`,
      `💫 Style Icon! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

You'll love this! 🌺`
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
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
          <h1>Crop Tops Collection</h1>
          <p>Trendy and stylish crop tops for every occasion</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Crop Tops ({products.length} items)</h2>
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

export default CropTops;
