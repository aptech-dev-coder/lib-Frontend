import { useState } from 'react'
import './category.css'
import { ToastContainer, toast } from 'react-toastify';
import api from '../../api/axios';
import { useNavigate } from 'react-router';

const INITIAL_FORM = {
  name: '',
  image: null,
} // model data / properties Category can have

function CreateCategory() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState(INITIAL_FORM) // form ka data handle karnay kay liye.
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

  async function createCategory(e) {
    e.preventDefault() // stop reload
    setLoading(true)
    try{
    const trimmedName = form.name.trim()
    if (!trimmedName) {
      toast.error('Please provide a category name.')
      return
    }

    const formData = new FormData()
    formData.append('name', trimmedName) // name ko add kiya
    if (form.image) {
      formData.append('image', form.image)
    }


    // setLoading(true)
    // setToast('')
    console.log(formData)
    await api.post('/category', formData)
    // setToast(data?.message || 'Category created successfully!')
    toast.success('Category created successfully')
    setForm(INITIAL_FORM)
    navigate('/admin/category-list')
  }catch(error){
    toast.error(error.response?.data.message)
    // console.log(error.response?.data.message)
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
      <h1 className='text-center p-2 m-2'>Add New Category</h1>
      <form encType="multipart/form-data" onSubmit={createCategory}>
        <div>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Category name"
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

        <button type="submit" disabled={loading}>
          {loading ? 'Adding...' : 'Add New Category'}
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

export default CreateCategory