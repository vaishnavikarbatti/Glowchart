import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './InfoPages.css';

function FAQ() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('');
  const { getCartCount } = useCart();
  const [openFAQ, setOpenFAQ] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      category: "Orders & Payment",
      questions: [
        {
          q: "How do I place an order?",
          a: "Browse our products, add items to cart, proceed to checkout, enter shipping details, and complete payment. You'll receive an order confirmation via email."
        },
        {
          q: "What payment methods do you accept?",
          a: "We accept Credit/Debit Cards, UPI, Net Banking, Wallets (Paytm, PhonePe, Google Pay), and Cash on Delivery (COD)."
        },
        {
          q: "Is Cash on Delivery (COD) available?",
          a: "Yes, COD is available with an additional ₹50 charge. COD is not available for orders above ₹10,000."
        },
        {
          q: "Can I modify or cancel my order?",
          a: "You can cancel your order within 2 hours of placing it. Contact us immediately at +91 98765 43210 or support@glowcart.com."
        }
      ]
    },
    {
      category: "Shipping & Delivery",
      questions: [
        {
          q: "How long does delivery take?",
          a: "Standard delivery: 5-7 business days. Express delivery: 2-3 business days. Same-day delivery available in select metro cities."
        },
        {
          q: "Do you offer free shipping?",
          a: "Yes! Free standard shipping on all prepaid orders above ₹999."
        },
        {
          q: "How can I track my order?",
          a: "You'll receive a tracking link via email and SMS once your order is shipped. You can also track from 'My Orders' section after logging in."
        },
        {
          q: "What if I'm not available for delivery?",
          a: "Our delivery partner will attempt delivery 3 times. Please ensure someone is available, or provide an alternate contact number."
        }
      ]
    },
    {
      category: "Returns & Exchanges",
      questions: [
        {
          q: "What is your return policy?",
          a: "We offer hassle-free returns within 7 days of delivery. Items must be unworn, unwashed, with original tags and packaging intact."
        },
        {
          q: "Which items cannot be returned?",
          a: "Innerwear, lingerie, swimwear, sale/clearance items, and customized products are non-returnable for hygiene reasons."
        },
        {
          q: "How do I initiate a return?",
          a: "Login to your account > My Orders > Select item > Click 'Return'. We'll arrange free pickup within 1-2 business days."
        },
        {
          q: "When will I receive my refund?",
          a: "Refunds are processed within 5-7 business days after quality check. For COD orders, refund via bank transfer takes 7-10 days."
        },
        {
          q: "Can I exchange for a different size?",
          a: "Yes! Free size/color exchange within 7 days, subject to availability. Only one exchange per order."
        }
      ]
    },
    {
      category: "Products & Sizing",
      questions: [
        {
          q: "How do I choose the right size?",
          a: "Refer to our detailed size chart available on each product page. Measure yourself and match with the chart for best fit."
        },
        {
          q: "Are the product colors accurate?",
          a: "We strive for color accuracy, but slight variations may occur due to screen settings. Check product descriptions for details."
        },
        {
          q: "Are your products authentic?",
          a: "100% authentic! We source directly from trusted brands and manufacturers. All products come with quality assurance."
        },
        {
          q: "Do you restock sold-out items?",
          a: "Popular items are restocked regularly. Click 'Notify Me' on product pages to get alerts when items are back in stock."
        }
      ]
    },
    {
      category: "Account & Security",
      questions: [
        {
          q: "How do I create an account?",
          a: "Click 'Sign Up', enter your email and create a password. Verify your email to activate your account."
        },
        {
          q: "I forgot my password. What should I do?",
          a: "Click 'Forgot Password' on login page, enter your email, and follow the reset link sent to your inbox."
        },
        {
          q: "Is my payment information secure?",
          a: "Yes! We use industry-standard SSL encryption. We never store your card details. All payments are processed securely."
        },
        {
          q: "Can I change my registered email?",
          a: "Yes, go to Account Settings > Profile > Update Email. You'll need to verify the new email address."
        }
      ]
    },
    {
      category: "Offers & Discounts",
      questions: [
        {
          q: "How do I apply a coupon code?",
          a: "Enter your coupon code in the 'Promo Code' field at checkout and click 'Apply'. Discount will be reflected in your total."
        },
        {
          q: "Can I use multiple coupons?",
          a: "Only one coupon code can be used per order. Choose the one that gives you maximum savings!"
        },
        {
          q: "Do you have a loyalty program?",
          a: "Yes! Earn GlowCart points with every purchase. 1 point = ₹1. Redeem points on future orders."
        },
        {
          q: "When do you have sales?",
          a: "We have seasonal sales, festival offers, and flash deals. Subscribe to our newsletter to stay updated!"
        }
      ]
    }
  ];

  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo" onClick={() => navigate('/home')}>🛒 GlowCart</div>
          
          <ul className="nav-menu">
            <li><a href="/home">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/cart">🛒 Cart {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}</a></li>
            <li className="dropdown">
              <a href="#categories">Categories ▼</a>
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

      {/* FAQ Content */}
      <main className="info-main">
        <div className="info-hero">
          <h1>❓ Frequently Asked Questions</h1>
          <p>Find answers to common questions</p>
        </div>

        <div className="info-content">
          <section className="info-section">
            <p className="intro-text">Have a question? We've got answers! Browse through our FAQ sections below or contact our support team.</p>
          </section>

          {faqs.map((category, catIndex) => (
            <section key={catIndex} className="faq-category">
              <h2 className="category-title">📌 {category.category}</h2>
              <div className="faq-list">
                {category.questions.map((faq, faqIndex) => {
                  const globalIndex = `${catIndex}-${faqIndex}`;
                  return (
                    <div 
                      key={faqIndex} 
                      className={`faq-item ${openFAQ === globalIndex ? 'active' : ''}`}
                    >
                      <div 
                        className="faq-question" 
                        onClick={() => toggleFAQ(globalIndex)}
                      >
                        <h3>{faq.q}</h3>
                        <span className="faq-icon">{openFAQ === globalIndex ? '−' : '+'}</span>
                      </div>
                      {openFAQ === globalIndex && (
                        <div className="faq-answer">
                          <p>{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}

          <section className="info-section highlight-box">
            <h2>💬 Still Have Questions?</h2>
            <p>Can't find what you're looking for? Our customer support team is here to help!</p>
            <div className="contact-buttons">
              <a href="/contact" className="contact-btn">📧 Contact Us</a>
              <a href="tel:+919876543210" className="contact-btn">📱 Call: +91 98765 43210</a>
              <a href="mailto:support@glowcart.com" className="contact-btn">✉️ Email Support</a>
            </div>
            <p className="support-hours">Available: Mon-Sat, 9:00 AM - 8:00 PM IST</p>
          </section>
        </div>
      </main>

      {/* Enhanced Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About GlowCart</h3>
            <p>Your trusted online destination for premium women's clothing. We offer the latest trends and timeless classics.</p>
            <div className="social-icons">
              <a href="#facebook">📘 Facebook</a>
              <a href="#instagram">📷 Instagram</a>
              <a href="#twitter">🐦 Twitter</a>
              <a href="#pinterest">📌 Pinterest</a>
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
              <li><a href="#dresses">Dresses</a></li>
              <li><a href="#tops">Tops & Blouses</a></li>
              <li><a href="#bottoms">Bottoms & Skirts</a></li>
              <li><a href="#outerwear">Outerwear</a></li>
              <li><a href="#ethnic">Ethnic Wear</a></li>
              <li><a href="#lingerie">Lingerie & Sleepwear</a></li>
              <li><a href="#activewear">Activewear</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="#shipping">Shipping Information</a></li>
              <li><a href="#returns">Returns & Exchanges</a></li>
              <li><a href="#faq">FAQ</a></li>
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
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#shipping">Shipping Policy</a>
            <a href="#returns">Return Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default FAQ;
