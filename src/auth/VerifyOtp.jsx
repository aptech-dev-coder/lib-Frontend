import React from 'react';
import './Auth.css';
import { useLocation, useNavigate } from 'react-router';
import { useState } from 'react';
import api from '../api/axios';
import { toast, ToastContainer } from 'react-toastify';

const VerifyOtp = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [email ,setEmail] = useState(location.state?.email);
  const [otp,setOtp] = useState('');
  const verifyUserOtp = async (e) =>{
    e.preventDefault();
    try {
      await api.post('/auth/verify-otp', {email,otp});
      toast('user verified successfully...')
      navigate('/login')
      setOtp('')
      setEmail('')
    } catch (error) {
      toast('something went wrong while verifing the otp', error.response.data.message)
    }
  }
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Verify OTP</h2>
          <p>Enter the 6-digit code sent to your email : {email}</p>
        </div>

        <form className="auth-form" onSubmit={verifyUserOtp}>
          {/* <div className="form-group">
            <label htmlFor="verify-email">Email Address</label>
            <input
              type="email"
              id="verify-email"
              name="email"
              placeholder="khanimran@gmail.com"
              required
            />
          </div> */}

          <div className="form-group">
            <label htmlFor="verify-otp">6-Digit OTP</label>
            <input
              type="text"
              id="verify-otp"
              name="otp"
              className="otp-input"
              placeholder="349561"
              maxLength={6}
              required
              value={otp}
              onChange={(e)=> setOtp(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary">
            Verify Account
          </button>
        </form>

        <div className="auth-footer">
          <p>Didn't receive the code? <a href="/resend-otp">Resend OTP</a></p>
        </div>
      </div>
       <ToastContainer
        position="top-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
};

export default VerifyOtp;
