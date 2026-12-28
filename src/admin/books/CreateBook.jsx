import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './book.css';
import { toast, ToastContainer } from 'react-toastify';
import api from '../../api/axios';

function CreateBook() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    author_id: '',
    category_id: '',
    price: '',
    description: '',
  });
  const [image,setImage] = useState(null)
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadOptions() {
      try {
        const authorsRes = await api.get('author');
        const categoriesRes = await api.get('category');

        const authorsData = authorsRes.data;
        const categoriesData = categoriesRes.data;

        setAuthors(authorsData?.authors);

        setCategories(categoriesData?.categories);
      } catch (error) {
        console.log(error);
        toast.error(error.response?.data?.message || 'Could not load authors and categories.');
      }
    }

    loadOptions();

  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0] || null;
    setImage(file);
  }

  function handleReset() {
    setFormData({
      name: '',
      author_id: '',
      category_id: '',
      price: '',
      description: '',
    });
    setImage(null);
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const payload = new FormData();
      payload.append('name', formData.name.trim());
      payload.append('author_id', formData.author_id);
      payload.append('category_id', formData.category_id);
      payload.append('price', formData.price);

      if (formData.description.trim()) {
        payload.append('description', formData.description.trim());
      }

      if (image) {
        payload.append('image', image);
      }

      const res = await api.post('book', payload);
      const data = await res.data;
      toast.success(data.message)
      navigate('/admin/book-list')
      
    } catch(error) {
      toast.error(error.response.data.message)
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="admin-page-wrapper">
      {/* Top Page Header */}
      <div className="admin-page-header">
        <div>
          <h1>Add New Book</h1>
          <p>Fill in the book details below to publish a new title to the library catalog.</p>
        </div>
        <Link to="/admin/book-list" className="btn-outline-dark">
          &larr; Back to Books
        </Link>
      </div>

      {/* Form Card */}
      <section className="admin-card">
        <form className="admin-form" onSubmit={handleSubmit} onReset={handleReset}>
          {error && <p role="alert">{error}</p>}

          {/* Row 1: Book Name & Author */}
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label htmlFor="name">Book Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. The Silent Horizon"
                minLength={3}
                required
              />
            </div>

            <div className="admin-form-group">
              <label htmlFor="author_id">Author</label>
              <select
                id="author_id"
                name="author_id"
                value={formData.author_id}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select an author
                </option>
                {authors.map((author) => (
                  <option key={author._id} value={author._id}>
                    {author.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 2: Category & Price */}
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label htmlFor="category_id">Category / Genre</label>
              <select
                id="category_id"
                name="category_id"
                value={formData.category_id}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Choose category
                </option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-form-group">
              <label htmlFor="price">Price (Rs.)</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 1500"
                min={1}
                required
              />
            </div>
          </div>

          {/* Cover Image Upload */}
          <div className="admin-form-group">
            <label htmlFor="image">Book Cover Image</label>
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              className="file-input"
              onChange={handleFileChange}
            />
          </div>

          {/* Description */}
          <div className="admin-form-group">
            <label htmlFor="description">Book Description / Summary</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write a brief overview of the book..."
              minLength={10}
              maxLength={5000}
            />
          </div>

          {/* Action Buttons */}
          <div className="admin-form-actions">
            <button type="reset" className="btn-outline-dark" disabled={submitting}>
              Clear Form
            </button>
            <button type="submit" className="btn-indigo" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save Book'}
            </button>
          </div>
        </form>
      </section>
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
    </main>
  );
}

export default CreateBook;
