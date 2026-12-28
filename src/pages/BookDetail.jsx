import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';
import './pages.css';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('library_wishlist') || '[]'));

  useEffect(() => {
    api.get(`/book/${id}`)
      .then((res) => setBook(res.data.book))
      .catch((error) => toast.error(error.response?.data?.message || 'Could not load book'))
      .finally(() => setLoading(false));
  }, [id]);

  async function addToCart() {
    try {
      await api.post('/cart', { book_id: id, quantity: 1 });
      toast.success('Added to cart');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Please log in to use the cart');
    }
  }

  function toggleWishlist() {
    const exists = wishlist.some((item) => item._id === id);
    const next = exists ? wishlist.filter((item) => item._id !== id) : [...wishlist, book];
    setWishlist(next);
    localStorage.setItem('library_wishlist', JSON.stringify(next));
    window.dispatchEvent(new Event('wishlist-updated'));
    toast.success(exists ? 'Removed from wishlist' : 'Saved to wishlist');
  }

  if (loading) return <main className="page-wrapper"><p>Loading book...</p></main>;
  if (!book) return <main className="page-wrapper"><div className="theme-card"><h1>Book not found</h1><Link to="/books">Back to catalog</Link></div></main>;

  const saved = wishlist.some((item) => item._id === book._id);
  return (
    <main className="page-wrapper">
      <section className="theme-card" style={{ display: 'grid', gridTemplateColumns: 'minmax(220px, 320px) 1fr', gap: '2rem' }}>
        {book.image ? <img src={book.image} alt={book.name} style={{ width: '100%', maxHeight: '420px', objectFit: 'cover', borderRadius: '8px' }} /> : <div style={{ height: '420px', background: '#e5e7eb', borderRadius: '8px' }} />}
        <div>
          <span className="tag-badge">{book.category_id?.name || 'Book'}</span>
          <h1>{book.name}</h1>
          <p className="book-author" style={{ fontSize: '1rem' }}>By {book.author_id?.name || 'Unknown Author'}</p>
          {book.author_id?.bio && <p className="muted-text">{book.author_id.bio}</p>}
          <h2 style={{ margin: '1rem 0' }}>Rs. {book.price}</h2>
          {book.description && <p style={{ lineHeight: 1.7 }}>{book.description}</p>}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn-primary" onClick={addToCart}>Add to Cart</button>
            <button type="button" className="btn-outline-dark" onClick={toggleWishlist}>{saved ? 'Remove from Wishlist' : 'Add to Wishlist'}</button>
          </div>
        </div>
      </section>
      <ToastContainer theme="dark" />
    </main>
  );
}

export default BookDetail;
