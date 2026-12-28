import React from 'react';
import { Link } from 'react-router';
import './pages.css';

function About() {
  return (
    <main className="page-wrapper">
      {/* Header Banner */}
      <section className="page-header">
        <h1>About The Library App</h1>
        <p>Connecting readers with timeless stories, inspiring authors, and effortless digital browsing.</p>
      </section>

      {/* Mission & Story Section */}
      <section className="about-split">
        <div className="theme-card">
          <h2>Our Mission</h2>
          <p className="muted-text">
            We built The Library App to make discovering books and exploring authors simple, fast, and accessible for everyone. Whether you are researching academic works or looking for your next weekend novel, our catalog brings everything into one clean space.
          </p>
          <p className="muted-text" style={{ marginTop: '1rem' }}>
            From physical shelf tracking to instant digital author profiles, we bridge the gap between traditional libraries and modern web convenience.
          </p>
        </div>

        <div className="theme-card about-highlight">
          <h2>Why Readers Choose Us</h2>
          <ul className="feature-list">
            <li>
              <span className="feature-dot"></span>
              <div>
                <strong>Curated Book Catalog</strong>
                <p>Browse across dozens of genres with clear availability and details.</p>
              </div>
            </li>
            <li>
              <span className="feature-dot"></span>
              <div>
                <strong>Verified Author Profiles</strong>
                <p>Explore biographies and complete bibliographies of featured writers.</p>
              </div>
            </li>
            <li>
              <span className="feature-dot"></span>
              <div>
                <strong>Seamless Borrowing</strong>
                <p>Manage your reading list and reservations from any device.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Stats Row */}
      <section className="stats-grid">
        <div className="theme-card stat-box">
          <h3>5,000+</h3>
          <p>Books Available</p>
        </div>
        <div className="theme-card stat-box">
          <h3>850+</h3>
          <p>Featured Authors</p>
        </div>
        <div className="theme-card stat-box">
          <h3>12,000+</h3>
          <p>Active Readers</p>
        </div>
        <div className="theme-card stat-box">
          <h3>24/7</h3>
          <p>Catalog Access</p>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="cta-banner">
        <div>
          <h2>Ready to explore our collection?</h2>
          <p>Browse our latest additions or discover your favorite authors today.</p>
        </div>
        <div className="cta-actions">
          <Link to="/books" className="btn-primary">Browse Books</Link>
          <Link to="/authors" className="btn-outline-light">View Authors</Link>
        </div>
      </section>
    </main>
  );
}

export default About;
