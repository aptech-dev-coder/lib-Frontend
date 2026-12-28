import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../../api/axios';
import './book.css';

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', author_id: '', category_id: '', price: '', description: '' });
  const [image, setImage] = useState(null);
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([api.get(`/book/${id}`), api.get('/author'), api.get('/category')])
      .then(([bookRes, authorRes, categoryRes]) => {
        const book = bookRes.data.book;
        setForm({
          name: book.name || '',
          author_id: book.author_id?._id || book.author_id || '',
          category_id: book.category_id?._id || book.category_id || '',
          price: book.price || '',
          description: book.description || ''
        });
        setAuthors(authorRes.data.authors || []);
        setCategories(categoryRes.data.categories || []);
      })
      .catch((error) => toast.error(error.response?.data?.message || 'Could not load book'))
      .finally(() => setLoading(false));
  }, [id]);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    try {
      const payload = new FormData();
      payload.append('name', form.name.trim());
      payload.append('author_id', form.author_id);
      payload.append('category_id', form.category_id);
      payload.append('price', form.price);
      payload.append('description', form.description.trim());
      if (image) payload.append('image', image);
      await api.put(`/book/${id}`, payload);
      toast.success('Book updated');
      navigate('/admin/book-list');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update book');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <main className="admin-page-wrapper"><p>Loading book...</p></main>;

  return (
    <main className="admin-page-wrapper">
      <div className="admin-page-header">
        <div><h1>Edit Book</h1><p>Update the selected title.</p></div>
        <Link to="/admin/book-list" className="btn-outline-dark">&larr; Back to Books</Link>
      </div>
      <section className="admin-card">
        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label htmlFor="name">Book Name</label>
              <input id="name" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="admin-form-group">
              <label htmlFor="author_id">Author</label>
              <select id="author_id" name="author_id" value={form.author_id} onChange={handleChange} required>
                <option value="">Select an author</option>
                {authors.map((author) => <option key={author._id} value={author._id}>{author.name}</option>)}
              </select>
            </div>
          </div>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label htmlFor="category_id">Category</label>
              <select id="category_id" name="category_id" value={form.category_id} onChange={handleChange} required>
                <option value="">Choose category</option>
                {categories.map((category) => <option key={category._id} value={category._id}>{category.name}</option>)}
              </select>
            </div>
            <div className="admin-form-group">
              <label htmlFor="price">Price (Rs.)</label>
              <input id="price" name="price" type="number" min="1" value={form.price} onChange={handleChange} required />
            </div>
          </div>
          <div className="admin-form-group">
            <label htmlFor="image">Replace Cover Image</label>
            <input id="image" type="file" accept="image/*" onChange={(event) => setImage(event.target.files?.[0] || null)} />
          </div>
          <div className="admin-form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" rows="5" value={form.description} onChange={handleChange} />
          </div>
          <div className="admin-form-actions">
            <Link to="/admin/book-list" className="btn-outline-dark">Cancel</Link>
            <button type="submit" className="btn-indigo" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
          </div>
        </form>
      </section>
      <ToastContainer theme="dark" />
    </main>
  );
}

export default EditBook;
