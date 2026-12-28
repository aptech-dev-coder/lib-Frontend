import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../../api/axios';
import './book.css';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBooks() {
      setLoading(true);
      try {
        const params = { page, limit: 10 };
        if (search.trim()) params.search = search.trim();
        if (sort) params.sort = sort;
        const res = await api.get('/book', { params });
        setBooks(res.data.books || []);
        setTotalPages(res.data.totalPage || 1);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Could not load books');
      } finally {
        setLoading(false);
      }
    }
    loadBooks();
  }, [page, search, sort]);

  async function deleteBook(book) {
    if (!window.confirm(`Delete "${book.name}"?`)) return;
    try {
      await api.delete(`/book/${book._id}`);
      toast.success('Book deleted');
      setBooks((current) => current.filter((item) => item._id !== book._id));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not delete book');
    }
  }

  return (
    <main className="admin-page-wrapper" style={{ maxWidth: '1100px' }}>
      <div className="admin-page-header">
        <div>
          <h1>Books Catalog</h1>
          <p>View, edit, and remove library books.</p>
        </div>
        <Link to="/admin/create-book" className="btn-indigo" style={{ textDecoration: 'none' }}>+ Add Book</Link>
      </div>

      <section className="admin-card" style={{ marginBottom: '1.25rem' }}>
        <div className="admin-form-grid">
          <div className="admin-form-group">
            <label htmlFor="book-search">Search</label>
            <input
              id="book-search"
              value={search}
              onChange={(event) => { setSearch(event.target.value); setPage(1); }}
              placeholder="Search by book title..."
            />
          </div>
          <div className="admin-form-group">
            <label htmlFor="book-sort">Sort</label>
            <select id="book-sort" value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }}>
              <option value="">Newest first</option>
              <option value="asc">Price: low to high</option>
              <option value="des">Price: high to low</option>
            </select>
          </div>
        </div>
      </section>

      {loading ? <p>Loading books...</p> : books.length === 0 ? (
        <section className="admin-card"><p>No books found.</p></section>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
          {books.map((book) => (
            <article className="admin-card" key={book._id} style={{ padding: '1rem' }}>
              {book.image ? (
                <img src={book.image} alt={book.name} style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '6px', marginBottom: '1rem' }} />
              ) : (
                <div style={{ height: '220px', background: '#e5e7eb', borderRadius: '6px', display: 'grid', placeItems: 'center', marginBottom: '1rem' }}>No Cover</div>
              )}
              <h3 style={{ marginBottom: '0.35rem' }}>{book.name}</h3>
              <p style={{ color: '#4f46e5', fontWeight: 600 }}>{book.author_id?.name || 'Unknown Author'}</p>
              <p style={{ color: '#6b7280', margin: '0.25rem 0' }}>{book.category_id?.name || 'Uncategorized'}</p>
              <p style={{ fontWeight: 700, marginBottom: '1rem' }}>Rs. {book.price}</p>
              <div style={{ display: 'flex', gap: '0.65rem' }}>
                <Link to={`/admin/edit-book/${book._id}`} className="btn-outline-dark" style={{ flex: 1 }}>Edit</Link>
                <button type="button" className="btn-outline-danger" style={{ flex: 1 }} onClick={() => deleteBook(book)}>Delete</button>
              </div>
            </article>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav className="catalog-pagination" aria-label="Book pagination">
          <button type="button" className="page-btn" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
          <button type="button" className="page-btn active">{page}</button>
          <button type="button" className="page-btn" disabled={page >= totalPages} onClick={() => setPage((value) => value + 1)}>Next</button>
        </nav>
      )}
      <ToastContainer theme="dark" />
    </main>
  );
};

export default BookList;