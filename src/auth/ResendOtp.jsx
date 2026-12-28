import React from 'react';
import './Auth.css';

const ResendOtp = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Resend OTP</h2>
          <p>Enter your email to receive a new verification code</p>
        </div>

        <form className="auth-form">
          <div className="form-group">
            <label htmlFor="resend-email">Email Address</label>
            <input
              type="email"
              id="resend-email"
              name="email"
              placeholder="khanimran@gmail.com"
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            Send New OTP
          </button>
        </form>

        <div className="auth-footer">
          <p>Remembered your code? <a href="/verify-otp">Back to Verify</a></p>
        </div>
      </div>
    </div>
  );
};

export default ResendOtp;
