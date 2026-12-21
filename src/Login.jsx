import React, { useState } from 'react';
import './App.css';

function Login({ onSendOtp }) {
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    // Allow only digits and max 10 numbers
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setMobile(value);
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobile.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (onSendOtp) {
      onSendOtp(`+91${mobile}`);
    } else {
      alert(`OTP sent to +91 ${mobile}`);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="login-title">Login / Signup</h1>
        <p className="login-subtitle">Enter your mobile number</p>

        <form onSubmit={handleSubmit} className="login-form">
          <label htmlFor="mobile-input" className="input-label">
            Mobile Number
          </label>

          <div className="phone-input-group">
            <span className="country-code">+91</span>
            <input
              id="mobile-input"
              type="tel"
              placeholder="Enter mobile number"
              value={mobile}
              onChange={handleChange}
              className="mobile-input"
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="otp-button">
            Send OTP
          </button>
        </form>

        <p className="terms-text">
          By continuing you agree to terms &amp; conditions
        </p>
      </div>
    </div>
  );
}

export default Login;
