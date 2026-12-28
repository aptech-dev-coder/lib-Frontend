import { useState } from 'react'
import { useNavigate } from 'react-router'
import './author.css'
import { ToastContainer, toast } from 'react-toastify';
import api from '../../api/axios';

const INITIAL_FORM = {
  name: '',
  bio: '',
  image: null,
} // model data / properties author can have

function CreateAuthor() {
  const navigate = useNavigate()
  const [form, setForm] = useState(INITIAL_FORM) // form ka data handle karnay kay liye.
  const [loading, setLoading] = useState(false)
  // const [loading, setLoading] = useState(false)
  // const [toast, setToast] = useState('')
  // const fileInputRef = useRef(null)

  function handleChange(e) {

    const {
      name, // input name
      type, // text,email,password,
      value,// input value
      files // file wala input
    } = e.target

    setForm((prev) => ({
      ...prev,
      [name]: type === 'file' ? (files?.[0] ?? null) : value,
    }))
  }

  async function createAuthor(e) {
    e.preventDefault() // stop reload
    setLoading(true)

    try {
    const trimmedName = form.name.trim()
    if (!trimmedName) {
      toast.error('Please provide an author name.')
      return
    }

    const formData = new FormData()
    formData.append('name', trimmedName) // name ko add kiya
    formData.append('bio', form.bio.trim())
    if (form.image) {
      formData.append('image', form.image)
    }


    // setLoading(true)
    // setToast('')
    await api.post('/author', formData)
    // setToast(data?.message || 'Author created successfully!')
    toast.success('Author created successfully')
    setForm(INITIAL_FORM)
    navigate('/admin/author-list')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not create author')
    } finally {
      setLoading(false)
    }
    // if (fileInputRef.current) {
    //   fileInputRef.current.value = ''
    // }

  }

  return (
    <div>

      {/* {toast && <p>{toast}</p>} */}
      <h1 className='text-center p-2 m-2'>Add New Author</h1>
      <form encType="multipart/form-data" onSubmit={createAuthor}>
        <div>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Author name"
            required
          />
        </div>

        <div>
          <input
            // ref={fileInputRef}
            type="file"
            name="image"
            accept="image/*"
            // onChange={(e) => setForm({...form, name: e.target.value})}
            onChange={handleChange}
          />
        </div>

        <div>
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Short bio..."
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add New Author'}
        </button>
      </form>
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
    </div>
  )
}

export default CreateAuthor