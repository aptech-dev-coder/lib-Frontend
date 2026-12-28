import { useContext, useEffect, useState } from 'react';
import './layout.css';
import { Link, Outlet, useNavigate } from 'react-router';
import { AuthContext } from '../context/Auth';
import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';

function ClientLayout() {
  const navigate = useNavigate()
  const { loading, user, setUser } = useContext(AuthContext)
  const [cartCount, setCartCount] = useState(0)
  const [wishlistCount, setWishlistCount] = useState(() => JSON.parse(localStorage.getItem('library_wishlist') || '[]').length)
  useEffect(() => {
    const refreshWishlist = () => setWishlistCount(JSON.parse(localStorage.getItem('library_wishlist') || '[]').length)
    window.addEventListener('wishlist-updated', refreshWishlist)
    return () => window.removeEventListener('wishlist-updated', refreshWishlist)
  }, [])

  useEffect(() => {
    if (!user) {
      setCartCount(0)
      return
    }
    api.get('/cart')
      .then((res) => setCartCount(res.data.totalItems || 0))
      .catch(() => setCartCount(0))
  }, [user])
  async function logoutHandler() {
    try {
      const result = await api.post('/auth/logout')
      setUser(null)
      toast.success(result.data?.message)

      navigate('/login')
    } catch (error) {
      toast.error(error.response?.data.message)
    }
  }
  if (loading) return <h1>loading....</h1>
  return (
    <>
      <nav className="main-navbar">
        {/* Brand Logo */}
        <Link to="/" className="brand-link">
          <h2>library</h2>
        </Link>

        {/* Center Navigation Links */}
        <ul className="nav-menu">
          <li><Link to="/">Home</Link></li>

          {/* Authors Dropdown */}
          <li className="dropdown">
            <span className="dropdown-trigger">Authors &#9662;</span>
            <ul className="dropdown-menu">
              <li><Link to="/authors">Author List</Link></li>
            </ul>
          </li>

          {/* Books Dropdown */}
          <li className="dropdown">
            <span className="dropdown-trigger">Books &#9662;</span>
            <ul className="dropdown-menu">
              <li><Link to="/books">Books Catalog</Link></li>
            </ul>
          </li>

          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {/* Right Utility & Account Links */}

        <ul className="nav-actions">
          {user != null &&
            <>
              <li>
                <Link to="/wishlist" className="nav-icon-link">
                  Wishlist <span className="nav-badge">{wishlistCount}</span>
                </Link>
              </li>
              <li>
                <Link to="/cart" className="nav-icon-link">
                  Cart <span className="nav-badge">{cartCount}</span>
                </Link>
              </li>
            </>
          }

          {/* Account / Profile Dropdown */}
          <li className="dropdown dropdown-right">
            <span className="dropdown-trigger account-trigger">Account &#9662;</span>
            <ul className="dropdown-menu">
              {user != null ? (
                <>
                  <li><Link to="/profile">My Profile</Link></li>
                  <li><button onClick={logoutHandler}>Logout</button></li>
                </>
              ) : (
                <>
                  <li><Link to="/register">Register</Link></li>
                  <li><Link to="/login">Login</Link></li>
                </>
              )
              }




            </ul>
          </li>
        </ul>
      </nav>

      <Outlet />

      <footer>
        &copy; copyrights | the library app | 2026
      </footer>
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
    </>
  );
}

export default ClientLayout;
