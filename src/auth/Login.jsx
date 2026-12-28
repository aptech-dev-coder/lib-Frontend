import React, { useContext, useState } from 'react';
import { jwtDecode } from "jwt-decode";
import './auth.css';
import api from '../api/axios';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router';
import { AuthContext } from '../context/Auth';

const Login = () => {
  const navigate = useNavigate()
  const {setUser} = useContext(AuthContext)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  async function loginUser(e) {
    e.preventDefault()
    try {
      const result = await api.post('auth/login', { email, password })
      const user = jwtDecode(result.data.token)
      setUser(user)
      toast.success('login successfully')
      if (user.role == 'user') {
        navigate('/')
      }
      else if (user.role == 'admin') {
        navigate('/admin')
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'error' + error)
    }
  }
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Login to access your account</p>
        </div>

        <form className="auth-form" onSubmit={loginUser}>
          <div className="form-group">
            <label htmlFor="login-email">Email Address</label>
            <input
              type="email"
              id="login-email"
              name="email"
              placeholder="khanimran@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              type="password"
              id="login-password"
              name="password"
              placeholder="••••••••"
              minLength="8"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary">
            Login
          </button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <a href="/register">Register</a></p>
          <p>Forget Password <a href="/forget-pass">click here</a></p>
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

export default Login;
