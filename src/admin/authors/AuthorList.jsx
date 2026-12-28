import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'
import './author.css'
import api from '../../api/axios';


function AuthorList() {
    const location = useLocation()
    const isAdmin = location.pathname.startsWith('/admin')
    const [authors, setAuthors] = useState([]) // use state
    async function getAuthors() {
        try {
            const res = await api.get('/author');
            const data = res.data
            setAuthors(data.authors)
            console.log(data.authors)
        } catch (error) {
            toast.error(error.response?.data?.message || 'Could not load authors')
        }
    }
    useEffect(() => {
        getAuthors()
    }, [])

    const deleteHandle = async (id) => {
        if (confirm('Are You Sure You want to delete this ' + id)) {
            await api.delete('/author/' + id)
            const afterDelete = authors.filter(a => a._id != id)
            setAuthors(afterDelete);
            toast.success('Author deleted')
        } else {
            return;
        }
    }
    if (authors.length === 0) {
        return (
            <div className="container text-center">
                <h1>No authors.</h1>
            </div>
        )
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    {authors?.map(({ image, name, bio, _id }) => (
                        <div className="col md:col-3">

                            <section className="card" style={{ maxWidth: 320 }}>
                                <img src={image} className="card-img-top" alt="..." />
                                <div className="card-body">
                                    <h4 className="card-title">{name}</h4>
                                    <p className="card-text">{bio}</p>
                                    {isAdmin && (
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <Link className="btn-solid" to={`/admin/edit-author/${_id}`}>Edit</Link>
                                            <button className="btn-solid theme-danger" onClick={() => deleteHandle(_id)}>Delete</button>
                                        </div>
                                    )}
                                </div>
                            </section>

                        </div>
                    ))}
                </div>
            </div>
            <ToastContainer theme="dark" />
        </>
    )
}

export default AuthorList