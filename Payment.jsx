import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './Payment.css';

function Payment() {
  const navigate = useNavigate();
  const { getCartTotal, getCartCount, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handlePayment = () => {
    alert('Payment Successful! Thank you for your order.');
    clearCart();
    navigate('/home');
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo" onClick={() => navigate('/home')}>🛒 GlowCart</div>
        </div>
      </nav>

      <main className="payment-main">
        <h1>Secure Payment</h1>
        <div className="payment-wrapper">
          <div className="payment-methods">
            <h2>Select Payment Method</h2>
            <div className="method-options">
              <label className={`method-option ${paymentMethod === 'card' ? 'active' : ''}`}>
                <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
                <span>💳 Credit/Debit Card</span>
              </label>
              <label className={`method-option ${paymentMethod === 'upi' ? 'active' : ''}`}>
                <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} />
                <span>📱 UPI</span>
              </label>
              <label className={`method-option ${paymentMethod === 'netbanking' ? 'active' : ''}`}>
                <input type="radio" name="payment" value="netbanking" checked={paymentMethod === 'netbanking'} onChange={() => setPaymentMethod('netbanking')} />
                <span>🏦 Net Banking</span>
              </label>
              <label className={`method-option ${paymentMethod === 'cod' ? 'active' : ''}`}>
                <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                <span>💵 Cash on Delivery</span>
              </label>
            </div>

            {paymentMethod === 'card' && (
              <div className="card-form">
                <input type="text" placeholder="Card Number" />
                <input type="text" placeholder="Cardholder Name" />
                <div className="card-details">
                  <input type="text" placeholder="MM/YY" />
                  <input type="text" placeholder="CVV" />
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="upi-form">
                <input type="text" placeholder="Enter UPI ID (e.g. username@bank)" />
              </div>
            )}

            <button className="pay-btn" onClick={handlePayment}>
              Pay ₹{getCartTotal()}
            </button>
          </div>

          <div className="payment-summary">
            <div className="summary-header">
              <h2>Order Summary</h2>
              <div className="items-count">{getCartCount()} items</div>
            </div>
            
            <div className="summary-breakdown">
              <div className="breakdown-item">
                <span className="label">Subtotal</span>
                <span className="value">₹{getCartTotal()}</span>
              </div>
              <div className="breakdown-item">
                <span className="label">Shipping</span>
                <span className="value free">FREE</span>
              </div>
              <div className="breakdown-item">
                <span className="label">Discount</span>
                <span className="value discount">-₹0</span>
              </div>

              <div className="breakdown-item total">
                <span className="label">Total Amount</span>
                <span className="value total-amount">₹{getCartTotal()}</span>
              </div>
            </div>
            
            <div className="summary-footer">
              <div className="benefit-card">
                <span className="icon">🔒</span>
                <span className="text">100% Secure Payment</span>
              </div>
              <div className="benefit-card">
                <span className="icon">↩️</span>
                <span className="text">30-day easy returns</span>
              </div>
              <div className="benefit-card">
                <span className="icon">🚚</span>
                <span className="text">Free shipping on orders above ₹500</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Payment;
