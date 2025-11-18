import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function Dresses() {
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

  const vendors = ['UrbanSway', 'StyleBloom', 'SugarThreads'];
  
  const dressProducts = [
    { id: 1, name: 'Floral Maxi Dress', price: 2999, img: 'https://i.pinimg.com/1200x/8f/1b/9e/8f1b9e95c4bd3917e963c0fc0d7e77ce.jpg', category: 'Maxi Dresses', vendor: 'UrbanSway' },
    { id: 2, name: 'Black Mini Dress', price: 1799, img: 'https://i.pinimg.com/736x/fb/2f/9b/fb2f9bc5b002cd973830c1e23ee51eab.jpg', category: 'Mini Dresses', vendor: 'StyleBloom' },
    { id: 3, name: 'Blue Midi Dress', price: 2499, img: 'https://i.pinimg.com/1200x/45/6d/36/456d362b2d299088d6387fd67804559a.jpg', category: 'Midi Dresses', vendor: 'SugarThreads' },
    { id: 4, name: 'Red Bodycon Dress', price: 2199, img: 'https://i.pinimg.com/1200x/7b/f6/06/7bf60649c2a204186da80722c742db52.jpg', category: 'Bodycon Dresses', vendor: 'UrbanSway' },
    { id: 5, name: 'White A-line Dress', price: 2799, img: 'https://i.pinimg.com/736x/3c/cf/49/3ccf490bd5bd4bb47ada0ebd723a83e3.jpg', category: 'A-line Dresses', vendor: 'StyleBloom' },
    { id: 6, name: 'Pink Skater Dress', price: 1999, img: 'https://i.pinimg.com/736x/dd/b2/a7/ddb2a7e90ac63d40c9f8074440c07b08.jpg', category: 'Skater Dresses', vendor: 'SugarThreads' },
    { id: 7, name: 'Purple Party Dress', price: 3499, img: 'https://i.pinimg.com/736x/59/f2/a1/59f2a1d364c30019d6e7643c6af8e9d0.jpg', category: 'Party Dresses', vendor: 'UrbanSway' },
    { id: 8, name: 'Green Casual Dress', price: 1599, img: 'https://i.pinimg.com/1200x/41/a7/2a/41a72a2e70a89276fe71cbc6387fc1a8.jpg', category: 'Casual Dresses', vendor: 'StyleBloom' },
    { id: 9, name: 'Golden Anarkali Dress', price: 4999, img: ' https://i.pinimg.com/736x/87/15/e1/8715e1732e54ca718d9d888b15f02f23.jpg', category: 'Ethnic Dresses', vendor: 'SugarThreads' },
    { id: 10, name: 'Navy Blue Maxi', price: 2899, img: 'https://i.pinimg.com/736x/43/bb/95/43bb95f673617de92c11c4102a4d2c5f.jpg', category: 'Maxi Dresses', vendor: 'UrbanSway' },
    { id: 11, name: 'Printed Summer Dress', price: 1899, img: 'https://i.pinimg.com/736x/d2/3a/38/d23a38361e88a5198130b9bb78d1bd69.jpg', category: 'Casual Dresses', vendor: 'StyleBloom' },
    { id: 12, name: 'Velvet Party Dress', price: 3999, img: 'https://i.pinimg.com/736x/55/c7/ab/55c7ab112b1749c7ffc0a7d32006214a.jpg', category: 'Party Dresses', vendor: 'SugarThreads' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `🌸 Gorgeous! ${product.name} is now in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

You'll turn heads in this beauty! 💃`,
      `✨ Stunning Choice! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Perfect for your special moments! 🌟`,
      `💕 Love it! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Get ready to shine! ✨`,
      `🎀 Beautiful Selection! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

You're going to look fabulous! 😍`,
      `🌹 Elegant! ${product.name} in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

A timeless piece! 👗`,
      `💐 Perfect Pick! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Make every moment memorable! 🎉`
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);
    navigate('/cart');
  };

  const handleImageClick = (category) => {
    const categoryRoutes = {
      'Maxi Dresses': '/maxidresses',
      'Mini Dresses': '/minidresses',
      'Midi Dresses': '/mididresses',
      'Bodycon Dresses': '/bodycondresses',
      'A-line Dresses': '/alinedresses',
      'Skater Dresses': '/skaterdresses',
      'Party Dresses': '/partydresses',
      'Casual Dresses': '/casualdresses',
      'Ethnic Dresses': '/ethnicdresses'
    };
    navigate(categoryRoutes[category] || '/dresses');
  };

  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo" onClick={() => navigate('/home')}>🛒 GlowCart</div>
          
          <ul className="nav-menu">
            <li>
              <a href="/home">Home</a>
            </li>
            <li>
              <a href="/about">About Us</a>
            </li>
            <li>
              <a href="/contact">Contact Us</a>
            </li>
            <li>
              <a href="/cart">🛒 Cart {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}</a>
            </li>
            <li className="dropdown">
              <a href="#categories" className="active">Categories ▼</a>
              <ul className="dropdown-menu">
                <li><a href="/tops">Tops & Shirts</a></li>
                <li><a href="/dresses">Dresses</a></li>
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

      {/* Dresses Content */}
      <main className="dresses-main">
        <div className="dresses-hero">
          <h1>Dresses Collection</h1>
          <p>Discover our stunning range of dresses for every occasion</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All Dresses ({dressProducts.length} items)</h2>
              <select className="sort-select">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>
            <div className="dresses-grid">
              {dressProducts.map(product => (
                <div key={product.id} className="dress-card">
                  <div className="dress-img" onClick={() => handleImageClick(product.category)} style={{ cursor: 'pointer' }}>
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

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About GlowCart</h3>
            <p>Your trusted online destination for premium women's clothing. We offer the latest trends and timeless classics.</p>
            <div className="social-icons">
              <a href="https://www.facebook.com/glowcart" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://www.instagram.com/glowcart" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://www.twitter.com/glowcart" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a href="https://www.pinterest.com/glowcart" target="_blank" rel="noopener noreferrer">Pinterest</a>
            </div>
            <div className="payment-methods">
              <span>💳</span>
              <span>🔒</span>
              <span>🛒</span>
              <span>💳</span>
            </div>
          </div>

          <div className="footer-section">
            <h3>Shop Categories</h3>
            <ul>
              <li><a href="/dresses">Dresses</a></li>
              <li><a href="/tops">Tops & Blouses</a></li>
              <li><a href="/bottomwear">Bottoms & Skirts</a></li>
              <li><a href="/outerwear">Outerwear</a></li>
              <li><a href="/ethnicwear">Ethnic Wear</a></li>
              <li><a href="/innerwear">Lingerie & Sleepwear</a></li>
              <li><a href="/activewear">Activewear</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/shipping">Shipping Information</a></li>
              <li><a href="/returns">Returns & Exchanges</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/size-guide">Size Guide</a></li>
              <li><a href="/track-order">Track Your Order</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Stay Connected</h3>
            <p>Subscribe to our newsletter for the latest updates and offers.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button type="submit">Subscribe</button>
            </div>
            <div className="contact-info">
              <p>📍 123 Fashion Street, NY 10001</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ support@eshop.com</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 GlowCart. All rights reserved.</p>
          <div className="footer-links">
            <a href="/faq">Privacy Policy</a>
            <a href="/faq">Terms of Service</a>
            <a href="/shipping">Shipping Policy</a>
            <a href="/returns">Return Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Dresses;
