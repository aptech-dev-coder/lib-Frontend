import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';
import './auth.css';

function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: location.state?.email || '',
    otp: '',
    newPassword: ''
  });
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    try {
      await api.post('/auth/reset-password', form);
      toast.success('Password reset successfully');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not reset password');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header"><h2>Reset Password</h2><p>Enter the OTP and choose a new password.</p></div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reset-email">Email Address</label>
            <input id="reset-email" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </div>
          <div className="form-group">
            <label htmlFor="otp">OTP</label>
            <input id="otp" inputMode="numeric" value={form.otp} onChange={(event) => setForm({ ...form, otp: event.target.value })} required />
          </div>
          <div className="form-group">
            <label htmlFor="newPassword">New Password</label>
            <input id="newPassword" type="password" minLength="6" value={form.newPassword} onChange={(event) => setForm({ ...form, newPassword: event.target.value })} required />
          </div>
          <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Resetting...' : 'Reset Password'}</button>
        </form>
      </div>
      <ToastContainer theme="dark" />
    </div>
  );
}

export default ResetPassword;
