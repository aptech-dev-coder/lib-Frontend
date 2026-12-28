import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../../api/axios';
import './author.css';

function EditAuthor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', bio: '', image: null });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get(`/author/${id}`)
      .then((res) => setForm({ name: res.data.author.name || '', bio: res.data.author.bio || '', image: null }))
      .catch((error) => toast.error(error.response?.data?.message || 'Could not load author'))
      .finally(() => setLoading(false));
  }, [id]);

  function handleChange(event) {
    const { name, type, value, files } = event.target;
    setForm((current) => ({ ...current, [name]: type === 'file' ? (files?.[0] || null) : value }));
  }

  async function submitAuthor(event) {
    event.preventDefault();
    if (!form.name.trim()) return toast.error('Author name is required');
    setSaving(true);
    try {
      const payload = new FormData();
      payload.append('name', form.name.trim());
      payload.append('bio', form.bio.trim());
      if (form.image) payload.append('image', form.image);
      await api.put(`/author/${id}`, payload);
      toast.success('Author updated');
      navigate('/admin/author-list');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update author');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <h1>Loading author...</h1>;
  return (
    <div>
      <h1 className="text-center p-2 m-2">Edit Author</h1>
      <form encType="multipart/form-data" onSubmit={submitAuthor}>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />
        <input type="file" name="image" accept="image/*" onChange={handleChange} />
        <textarea name="bio" value={form.bio} onChange={handleChange} />
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Update Author'}</button>
      </form>
      <Link to="/admin/author-list" className="btn-outline-dark">Cancel</Link>
      <ToastContainer theme="dark" />
    </div>
  );
}

export default EditAuthor;
