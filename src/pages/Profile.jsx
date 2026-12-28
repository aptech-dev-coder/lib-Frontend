import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';
import { AuthContext } from '../context/Auth';
import './pages.css';

function Profile() {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(() => JSON.parse(localStorage.getItem('library_wishlist') || '[]').length);

  useEffect(() => {
    Promise.all([api.get('/order/my-orders'), api.get('/cart')])
      .then(([orderRes, cartRes]) => {
        setOrders(orderRes.data.orders || []);
        setCartCount(cartRes.data.totalItems || 0);
      })
      .catch(() => {});
  }, []);

  async function logout() {
    try {
      await api.post('/auth/logout');
      setUser(null);
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not log out');
    }
  }

  const username = user?.username || 'Library Member';
  const initials = username.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  const activeOrders = orders.filter((order) => ['pending', 'confirmed', 'shipped'].includes(order.orderStatus)).length;

  return (
    <main className="page-wrapper">
      {/* Header Banner */}
      <section className="page-header">
        <h1>My Profile</h1>
        <p>Manage your personal information, reading preferences, and recent library activity.</p>
      </section>

      <div className="profile-layout">
        {/* Left Column: User Card & Quick Links */}
        <aside className="theme-card profile-sidebar">
          <div className="profile-avatar">{initials}</div>
          <h2>{username}</h2>
          <p className="muted-text">{user?.email}</p>
          <span className="member-badge">Library Member</span>

          <div className="profile-mini-stats">
            <div>
              <strong>{wishlistCount}</strong>
              <span>Wishlist</span>
            </div>
            <div>
              <strong>{cartCount}</strong>
              <span>Cart Items</span>
            </div>
            <div>
              <strong>{activeOrders}</strong>
              <span>Active Orders</span>
            </div>
          </div>

          <div className="profile-nav-links">
            <Link to="/wishlist" className="profile-side-link">My Wishlist &rarr;</Link>
            <Link to="/cart" className="profile-side-link">My Cart &rarr;</Link>
            <Link to="/my-orders" className="profile-side-link">My Orders &rarr;</Link>
            <button type="button" className="btn-outline-danger btn-block" onClick={logout}>Logout</button>
          </div>
        </aside>

        {/* Right Column: Account Details & Recent Activity */}
        <div className="profile-main">
          {/* Personal Information Form */}
          <section className="theme-card">
            <h2>Account Information</h2>
            <div className="theme-form">
              <div className="form-group"><label>Full Name</label><input value={username} readOnly /></div>
              <div className="form-group"><label>Email Address</label><input value={user?.email || ''} readOnly /></div>
              <div className="form-group"><label>Account Role</label><input value={user?.role || ''} readOnly /></div>
            </div>
          </section>

          {/* Recent Borrowed / Ordered Books */}
          <section className="theme-card">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              {orders.length === 0 ? <p className="muted-text">No recent orders.</p> : orders.slice(0, 5).map((order) => (
                <div className="activity-item" key={order._id}>
                  <div><strong>Order #{order._id.slice(-8).toUpperCase()}</strong><p className="muted-text">{new Date(order.createdAt).toLocaleDateString()} - Rs. {order.totalAmount}</p></div>
                  <span className="tag-badge">{order.orderStatus}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <ToastContainer theme="dark" />
    </main>
  );
}

export default Profile;
