import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';
import './auth.css';

const ForgetPass = () => {
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const navigate = useNavigate();

  async function sendResetOtp(event) {
    event.preventDefault();
    setSending(true);
    try {
      await api.post('/auth/forgot-password', { email });
      toast.success('Password reset OTP sent');
      navigate('/reset-password', { state: { email } });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not send reset OTP');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Forgot Password</h2>
          <p>Please Enter Your Previously Enter Email</p>
        </div>

        <form className="auth-form" onSubmit={sendResetOtp}>
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              type="email"
              id="login-email"
              name="email"
              placeholder="khanimran@gmail.com"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <button type="submit" className="btn-primary" disabled={sending}>
            {sending ? 'Sending...' : 'Send Mail'}
          </button>
        </form>
      </div>
      <ToastContainer theme="dark" />
    </div>
  );
};

export default ForgetPass;
