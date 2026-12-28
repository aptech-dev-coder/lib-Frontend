import React from 'react';
import './auth.css';
import { useState } from 'react';
import api from '../api/axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router';

const Register = () => {
  const [user, setUser] = useState({ username: '', email: '', password: '' })
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const registerUser = async (e) => {
    e.preventDefault();
    try {
      setLoading(true)
      await api.post('/auth/register', user)
      toast('new user has been Register')
      setUser({ username: '', email: '', password: '' })
      setTimeout(() => {
        navigate('/verify-otp', { state: { email: user.email } })
      }, 1500);
    } catch (error) {
      toast('error while register')
    }
    finally {
      setLoading(false)
    }


  }
  loading && <h1>loading...</h1>
  return (

    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create an Account</h2>
          <p>Enter your details to get started</p>
        </div>

        <form className="auth-form" onSubmit={registerUser}>
          <div className="form-group">
            <label htmlFor="reg-username">Username</label>
            <input
              type="text"
              id="reg-username"
              name="username"
              placeholder="imran"
              required
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-email">Email Address</label>
            <input
              type="email"
              id="reg-email"
              name="email"
              placeholder="khanimran@gmail.com"
              required
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-password">Password</label>
            <input
              type="password"
              id="reg-password"
              name="password"
              placeholder="••••••••"
              required
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
          </div>

          <button type="submit" className="btn-primary">
            Register
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <a href="/login">Login</a></p>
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

export default Register;
