import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Dresses.css';

function TShirts() {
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
    { id: 1001, name: 'Classic White T-Shirt', price: 599, img: 'https://i.pinimg.com/736x/89/1e/82/891e82856c5b38b8ff3ecda29cd8a8ed.jpg', category: 'T-Shirts', vendor: 'UrbanSway' },
    { id: 1002, name: 'Graphic Print Tee', price: 799, img: 'https://i.pinimg.com/736x/e8/72/19/e87219c6d5e3f3f1e2e3f3f1e2e3f3f3.jpg', category: 'T-Shirts', vendor: 'StyleBloom' },
    { id: 1003, name: 'Striped T-Shirt', price: 699, img: 'https://i.pinimg.com/736x/a5/3d/7f/a53d7f8c8e9f67b9c8a0e3f3f1e2e3f3.jpg', category: 'T-Shirts', vendor: 'SugarThreads' },
    { id: 1004, name: 'V-Neck Basic Tee', price: 549, img: 'https://i.pinimg.com/736x/b2/4e/91/b24e91d3892b7a1a60d69b99b5fbdb47.jpg', category: 'T-Shirts', vendor: 'UrbanSway' },
    { id: 1005, name: 'Oversized T-Shirt', price: 899, img: 'https://i.pinimg.com/736x/d7/82/3a/d7823ae90ac63d40c9f8074440c07b08.jpg', category: 'T-Shirts', vendor: 'StyleBloom' },
    { id: 1006, name: 'Round Neck Tee', price: 649, img: 'https://i.pinimg.com/736x/f3/91/bc/f391bcd042f8c5002a22ea0ae3c3e7ab.jpg', category: 'T-Shirts', vendor: 'SugarThreads' },
    { id: 1007, name: 'Pocket T-Shirt', price: 749, img: 'https://i.pinimg.com/736x/c8/4f/55/c84f5544a4a64db10835600fef18cd06.jpg', category: 'T-Shirts', vendor: 'UrbanSway' },
    { id: 1008, name: 'Slogan Tee', price: 699, img: 'https://i.pinimg.com/736x/a9/6d/27/a96d27f5e3496e209520e203dcb990a7.jpg', category: 'T-Shirts', vendor: 'StyleBloom' },
  ];

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    const messages = [
      `👕 Perfect Tee! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Classic & comfy! ✨`,
      `🎨 Style Statement! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Look effortlessly cool! 😎`,
      `⭐ Wardrobe Essential! ${product.name} in your cart!
Size: ${productWithSize.size}
Price: ₹${product.price}

Never goes out of style! 👌`,
      `💫 Great Choice! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

Comfort meets fashion! 🔥`,
      `✨ Casual Chic! ${product.name} is yours!
Size: ${productWithSize.size}
Price: ₹${product.price}

Everyday perfect! 💕`,
      `🌟 T-Shirt Love! ${product.name} added!
Size: ${productWithSize.size}
Price: ₹${product.price}

You can't have too many! 😍`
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
          <h1>T-Shirts Collection</h1>
          <p>Discover our comfortable and stylish T-shirt range</p>
        </div>

        <div className="dresses-content">
          <div className="dresses-products">
            <div className="products-header">
              <h2>All T-Shirts ({products.length} items)</h2>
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

export default TShirts;
