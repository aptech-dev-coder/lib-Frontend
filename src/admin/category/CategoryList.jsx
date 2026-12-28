import { useEffect, useState } from 'react'
import './Category.css'
import api from '../../api/axios';
import { Link } from 'react-router';
import { toast } from 'react-toastify';


function CategoryList() {
    const [Category, setCategory] = useState([]) // use state
    async function getCategory() {
        try {
            const res = await api.get('/category');
            const data = res.data
            setCategory(data.categories || [])
        } catch (error) {
            toast.error(error.response?.data?.message || 'Could not load categories')
        }
    }
    useEffect(() => {
        getCategory()
    }, [])

    const deleteHandle = async (id) => {
        if (confirm('Are You Sure You want to delete this ' + id)) {
          try {
            await api.delete('/category/' + id)
            const afterDelete = Category.filter(a => a._id != id)
            setCategory(afterDelete);
            toast.success('Category deleted')
          } catch (error) {
            toast.error(error.response?.data?.message || 'Could not delete category')
          }
        } else {
            return;
        }
    }
    if (Category.length === 0) {
        return (
            <div className="container text-center">
                <h1>No Category.</h1>
            </div>
        )
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    {Category?.map(({ image, name, _id }) => (
                        <div className="col md:col-3">

                            <section className="card" style={{ maxWidth: 320 }}>
                                <img src={image} className="card-img-top" alt="..." />
                                <div className="card-body">
                                    <h4 className="card-title">{name}</h4>
                                    <div style={{ display: 'flex', gap: '8px' }}>
                                        <Link className="btn-solid" to={`/admin/edit-category/${_id}`}>Edit</Link>
                                        <button className="btn-solid theme-danger" onClick={() => deleteHandle(_id)}>Delete</button>
                                    </div>
                                </div>
                            </section>

                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default CategoryList