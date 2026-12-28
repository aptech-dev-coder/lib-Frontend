import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../../api/axios';
import './category.css';

function EditCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get(`/category/${id}`)
      .then((res) => setName(res.data.category.name))
      .catch((error) => toast.error(error.response?.data?.message || 'Could not load category'))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim()) return toast.error('Category name is required');
    setSaving(true);
    try {
      const payload = new FormData();
      payload.append('name', name.trim());
      if (image) payload.append('image', image);
      await api.put(`/category/${id}`, payload);
      toast.success('Category updated');
      navigate('/admin/category-list');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update category');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <h1>Loading category...</h1>;
  return (
    <div>
      <h1 className="text-center p-2 m-2">Edit Category</h1>
      <form encType="multipart/form-data" onSubmit={handleSubmit}>
        <input type="text" value={name} onChange={(event) => setName(event.target.value)} required />
        <input type="file" accept="image/*" onChange={(event) => setImage(event.target.files?.[0] || null)} />
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Update Category'}</button>
      </form>
      <ToastContainer theme="dark" />
    </div>
  );
}

export default EditCategory;
