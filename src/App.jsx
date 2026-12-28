import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import api from './api/axios';
import './pages/pages.css';

function App() {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    Promise.all([api.get('/book', { params: { page: 1, limit: 4 } }), api.get('/category')])
      .then(([bookRes, categoryRes]) => {
        setBooks(bookRes.data.books || []);
        setCategories(categoryRes.data.categories || []);
      })
      .catch(() => {});
  }, []);
  return (
    <main>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-inner">
          <span className="hero-badge">Welcome to The Library App</span>
          <h1>Discover Your Next Great Read </h1>
          <p>
            Explore thousands of curated books, learn about inspiring authors, and manage your personal reading journey all in one place.
          </p>
          <div className="hero-actions">
            <Link to="/books" className="btn-primary">Explore Books</Link>
            <Link to="/authors" className="btn-outline-light">Meet Authors</Link>
          </div>
        </div>
      </section>

      <div className="page-wrapper">
        {/* Featured Books Preview */}
        <section className="home-section">
          <div className="section-heading">
            <div>
              <h2>Featured Books</h2>
              <p className="muted-text">Popular titles available in our catalog right now.</p>
            </div>
            <Link to="/books" className="section-link">View All Books &rarr;</Link>
          </div>

          <div className="preview-grid">
            {books.map((book) => (
              <div className="theme-card book-preview-card" key={book._id}>
                {book.image ? <img className="book-cover-placeholder" src={book.image} alt={book.name} /> : <div className="book-cover-placeholder">Book Cover</div>}
                <span className="tag-badge">{book.category_id?.name || 'Book'}</span>
                <h3>{book.name}</h3>
                <p className="muted-text">By {book.author_id?.name || 'Unknown Author'}</p>
                <Link to="/books" className="card-action-link">View Details</Link>
              </div>
            ))}
          </div>
        </section>

        {/* Browse by Category */}
        <section className="home-section">
          <div className="section-heading">
            <div>
              <h2>Browse by Category</h2>
              <p className="muted-text">Jump straight into your favorite subjects.</p>
            </div>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <Link key={category._id} to={`/books?category=${category._id}`} className="theme-card category-card">
                <h3>{category.name}</h3>
                <p className="muted-text">Browse books in this category</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom Membership CTA */}
        <section className="cta-banner">
          <div>
            <h2>Join Our Reading Community</h2>
            <p>Create a free account to save books, follow authors, and request new titles.</p>
          </div>
          <div className="cta-actions">
            <Link to="/register" className="btn-primary">Create Account</Link>
            <Link to="/contact" className="btn-outline-light">Contact Us</Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default App;
