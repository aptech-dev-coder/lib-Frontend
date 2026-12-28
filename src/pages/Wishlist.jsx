import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';
import './pages.css';

function Wishlist() {
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('library_wishlist') || '[]'));

  useEffect(() => {
    const refresh = () => setWishlist(JSON.parse(localStorage.getItem('library_wishlist') || '[]'));
    window.addEventListener('wishlist-updated', refresh);
    return () => window.removeEventListener('wishlist-updated', refresh);
  }, []);

  function saveWishlist(next) {
    setWishlist(next);
    localStorage.setItem('library_wishlist', JSON.stringify(next));
    window.dispatchEvent(new Event('wishlist-updated'));
  }

  async function moveToCart(book) {
    try {
      await api.post('/cart', { book_id: book._id, quantity: 1 });
      toast.success('Moved to cart');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Please log in to use the cart');
    }
  }

  function removeBook(id) {
    saveWishlist(wishlist.filter((book) => book._id !== id));
    toast.success('Removed from wishlist');
  }
  return (
    <main className="page-wrapper">
      {/* Header Banner */}
      <section className="page-header">
        <h1>My Wishlist</h1>
        <p>Books you have saved to read or borrow later.</p>
      </section>

      {/* Top Action Bar */}
      <div className="wishlist-topbar">
        <span className="wishlist-count">{wishlist.length} Saved {wishlist.length === 1 ? 'Book' : 'Books'}</span>
        <Link to="/books" className="section-link">+ Explore More Books</Link>
      </div>

      {/* Wishlist Grid */}
      <section className="catalog-grid">
        {wishlist.length === 0 ? (
          <div className="theme-card" style={{ gridColumn: '1 / -1' }}><p>Your wishlist is empty.</p></div>
        ) : wishlist.map((book) => (
          <article className="theme-card catalog-card" key={book._id}>
            <div className="catalog-cover">
              {book.image ? <img src={book.image} alt={book.name} /> : <span>Book Cover</span>}
              <span className="availability-badge in-stock">Available</span>
            </div>
            <div className="catalog-body">
              <span className="tag-badge">{book.category_id?.name || 'Book'}</span>
              <h3>{book.name}</h3>
              <p className="book-author">By {book.author_id?.name || 'Unknown Author'}</p>
              <p className="wishlist-price">Rs. {book.price}</p>
              <div className="wishlist-actions">
                <button type="button" className="btn-primary btn-sm" onClick={() => moveToCart(book)}>Move to Cart</button>
                <button type="button" className="btn-outline-danger btn-sm" onClick={() => removeBook(book._id)}>Remove</button>
              </div>
            </div>
          </article>
        ))}
      </section>
      <ToastContainer theme="dark" />
    </main>
  );
}

export default Wishlist;
