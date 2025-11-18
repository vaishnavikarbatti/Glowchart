import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Home.css';

function Home() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('home');
  const { getCartCount, addToCart } = useCart();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [selectedSizes, setSelectedSizes] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('featured');

  const handleSizeChange = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const handleAddToCart = (product) => {
    const productWithSize = {
      ...product,
      size: selectedSizes[product.id] || 'M' // Default to M if no size selected
    };
    
    addToCart(productWithSize);
    
    // Different alert messages for each product
    const alerts = {
      'f1': `🌸 Beautiful Choice! 🌸

${product.name} added to cart
Size: ${productWithSize.size}
Price: ₹${product.price}

You're going to look amazing! 💃`,
      'f2': `✨ Elegant Selection! ✨

${product.name} is now in your cart
Size: ${productWithSize.size}
Price: ₹${product.price}

Perfect for any occasion! 👗`,
      'f3': `💙 Great Pick! 💙

${product.name} added successfully
Size: ${productWithSize.size}
Price: ₹${product.price}

Classic and stylish! 😍`,
      'f4': `❄️ Stay Warm & Stylish! ❄️

${product.name} is in your cart
Size: ${productWithSize.size}
Price: ₹${product.price}

Perfect for winter vibes! 🧥`,
      'f5': `💪 Fitness Goals! 💪

${product.name} added to cart
Size: ${productWithSize.size}
Price: ₹${product.price}

Get ready to crush your workout! 🏋️‍♀️`,
      'f6': `💕 Comfort & Luxury! 💕

${product.name} is yours
Size: ${productWithSize.size}
Price: ₹${product.price}

Sweet dreams guaranteed! 😴`,
      'f7': `👜 Fashion Statement! 👜

${product.name} added successfully
Size: ${productWithSize.size}
Price: ₹${product.price}

Complete your look! ✨`,
      'f8': `👠 Step Up Your Style! 👠

${product.name} in your cart
Size: ${productWithSize.size}
Price: ₹${product.price}

Walk with confidence! 💃`
    };
    
    alert(alerts[product.id] || `✓ ${product.name} has been added to your cart!\nSize: ${productWithSize.size}\nPrice: ₹${product.price}`);
    navigate('/cart');
  };

  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo">🛒 GlowCart</div>
          
          <ul className="nav-menu">
            <li>
              <a 
                href="#home" 
                className={activeMenu === 'home' ? 'active' : ''}
                onClick={() => setActiveMenu('home')}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="/about" 
                className={activeMenu === 'about' ? 'active' : ''}
                onClick={() => setActiveMenu('about')}
              >
                About Us
              </a>
            </li>
            <li>
              <a 
                href="/contact" 
                className={activeMenu === 'contact' ? 'active' : ''}
                onClick={() => setActiveMenu('contact')}
              >
                Contact Us
              </a>
            </li>
            <li>
              <a 
                href="/cart" 
                className={activeMenu === 'cart' ? 'active' : ''}
                onClick={() => setActiveMenu('cart')}
              >
                🛒 Cart {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
              </a>
            </li>
            <li className="dropdown">
              <a 
                href="#categories" 
                className={activeMenu === 'categories' ? 'active' : ''}
                onClick={() => setActiveMenu('categories')}
              >
                Categories ▼
              </a>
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
            <button 
              onClick={() => navigate('/user-dashboard')} 
              className="user-btn"
            >
              👤 {user.username || user.email || 'User'}
            </button>
            {user.isAdmin && (
              <button 
                onClick={() => navigate('/admin')} 
                className="admin-btn"
              >
                Admin Panel
              </button>
            )}
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {/* Content without Sidebar */}
        <div className="content-wrapper">
          {/* Main Content Area */}
          <div className="content-area">
            <div className="hero-section">
              <div className="hero-content">
                <h1 className="hero-title">Welcome to GlowCart</h1>
                <p className="hero-subtitle">Your one-stop destination for all your shopping needs</p>
                <div className="hero-buttons">
                  <button className="shop-now-btn" onClick={() => navigate('/dresses')}>Shop Now</button>
                  <button className="explore-btn" onClick={() => navigate('/tops')}>Explore Categories</button>
                </div>
              </div>
            </div>

            {/* Product Cards */}
            <section className="products-section">
              <h2>Featured Products</h2>
              <div className="products-controls">
                <div className="search-container">
                  <input 
                    type="text" 
                    placeholder="Search for products..." 
                    className="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="sort-container">
                  <select 
                    className="sort-select"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                  >
                    <option value="featured">Sort by: Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                </div>
              </div>
              <div className="products-grid-mini">
                <div className="product-card-mini">
                  <h4>Floral Dress</h4>
                  <p className="category">Dresses</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/dresses')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Silk Blouse</h4>
                  <p className="category">Tops & Blouses</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/tops')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Denim Skirt</h4>
                  <p className="category">Bottoms & Skirts</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/bottomwear')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Winter Jacket</h4>
                  <p className="category">Outerwear</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/outerwear')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Yoga Pants</h4>
                  <p className="category">Activewear</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/activewear')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Satin Nightwear</h4>
                  <p className="category">Lingerie</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/innerwear')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Midi Dress</h4>
                  <p className="category">Dresses</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/mididresses')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Bodycon Dress</h4>
                  <p className="category">Dresses</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/bodycondresses')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>A-line Dress</h4>
                  <p className="category">Dresses</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/alinedresses')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Skater Dress</h4>
                  <p className="category">Dresses</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/skaterdresses')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Party Dress</h4>
                  <p className="category">Dresses</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/partydresses')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Casual Dress</h4>
                  <p className="category">Dresses</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/casualdresses')}>Explore More</button>
                  </div>
                </div>

                <div className="product-card-mini">
                  <h4>Ethnic Dress</h4>
                  <p className="category">Dresses</p>
                  <div className="home-card-buttons">
                    <button className="explore-btn" onClick={() => navigate('/ethnicdresses')}>Explore More</button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Customer Testimonials */}
      <section className="testimonials-section">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="feedback">"Amazing quality! The dresses are beautiful and fit perfectly. I've ordered three times already and will definitely be back for more!"</p>
            <div className="customer-info">
              <div className="avatar">👩</div>
              <div>
                <h4>Priya Sharma</h4>
                <span>Verified Buyer</span>
              </div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="feedback">"Fast shipping and excellent customer service. The activewear collection is top-notch. Highly recommend E-Shop to everyone!"</p>
            <div className="customer-info">
              <div className="avatar">👩‍🦰</div>
              <div>
                <h4>Anjali Patel</h4>
                <span>Verified Buyer</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="feedback">"Love the variety and style! Every piece I've bought has been exactly as described. The quality exceeds my expectations every time."</p>
            <div className="customer-info">
              <div className="avatar">👱‍♀️</div>
              <div>
                <h4>Kavya Kadam </h4>
                <span>Verified Buyer</span>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p className="feedback">"Best online shopping experience! Beautiful clothes, affordable prices, and the website is so easy to navigate. My go-to store now!"</p>
            <div className="customer-info">
              <div className="avatar">👩‍🦱</div>
              <div>
                <h4>Sneha Jadav</h4>
                <span>Verified Buyer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer */}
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

export default Home;
