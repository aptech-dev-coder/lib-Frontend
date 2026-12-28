import './pages.css';
import { useState } from 'react';

import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import api from '../api/axios';
import { toast, ToastContainer } from 'react-toastify';

function BooksCatalog() {
  const [searchParams] = useSearchParams();
  const [books, setBooks] = useState([])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [limit] = useState(10)
  const [sort, setSort] = useState('');
  const [totalPages , setTotalPages] = useState(1)
  const [categories, setCategories] = useState([])
  const [authors, setAuthors] = useState([])
  const [category, setCategory] = useState(searchParams.get('category') || '')
  const [author, setAuthor] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('library_wishlist') || '[]'))

  useEffect(() => {
    Promise.all([api.get('/category'), api.get('/author')])
      .then(([categoryRes, authorRes]) => {
        setCategories(categoryRes.data.categories || [])
        setAuthors(authorRes.data.authors || [])
      })
      .catch((error) => toast.error(error.response?.data?.message || 'Could not load filters'))
  }, [])
  
  const getData = async () => {
    try {
      let params = { page, limit }
      if (search != '') {
        params.search = search.trim()
      }
      if (sort != '') {
        params.sort = sort
      }
      if (category) params.category = category
      if (author) params.author = author
      if (minPrice) params.minPrice = minPrice
      if (maxPrice) params.maxPrice = maxPrice
      const result = await api.get('book', { params })
      setBooks(result.data.books)   
      setTotalPages(result.data.totalPage || 1)
       console.log(result.data, params)
    } catch (error) {
      console.log(error.response?.data.message)
    }
  }
  useEffect(()=>{
    getData()
  },[search,sort,page,category,author,minPrice,maxPrice])

  function toggleWishlist(book) {
    const exists = wishlist.some((item) => item._id === book._id)
    const next = exists ? wishlist.filter((item) => item._id !== book._id) : [...wishlist, book]
    setWishlist(next)
    localStorage.setItem('library_wishlist', JSON.stringify(next))
    window.dispatchEvent(new Event('wishlist-updated'))
    toast.success(exists ? 'Removed from wishlist' : 'Saved to wishlist')
  }

  async function addToCart(bookId) {
    try {
      await api.post('/cart', { book_id: bookId, quantity: 1 });
      toast.success('Added to cart');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Please log in to add books to cart');
    }
  }
  return (
    <main className="page-wrapper">
      {/* Header Banner */}
      <section className="page-header">
        <h1>Books Catalog</h1>
        <p>Browse our complete collection of books across every genre and author.</p>
      </section>

      {/* Search & Filter Bar */}
      <section className="theme-card catalog-toolbar">
        <div className="search-box">
          <input
          value={search}
          onChange={(e)=> setSearch(e.target.value)}
            type="text"
            placeholder="Search by book title, author, or keyword..."
          />
        </div>

        <div className="filter-controls">
          <select value={category} onChange={(event) => { setCategory(event.target.value); setPage(1) }}>
            <option value="">All Categories</option>
            {categories.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}
          </select>
          <select value={author} onChange={(event) => { setAuthor(event.target.value); setPage(1) }}>
            <option value="">All Authors</option>
            {authors.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}
          </select>

          <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1) }}>
            <option value="">Sort: Newest First</option>
            <option value="asc">Price: Low  to High</option>
            <option value="des">Price: High to Low</option>
          </select>
          <input type="number" min="0" placeholder="Min Rs." value={minPrice} onChange={(event) => { setMinPrice(event.target.value); setPage(1) }} />
          <input type="number" min="0" placeholder="Max Rs." value={maxPrice} onChange={(event) => { setMaxPrice(event.target.value); setPage(1) }} />
        </div>
      </section>

      {/* Books Grid */}
      <section className="catalog-grid">
        {/* Book Card 1 */}
        {books.map(book => (
          <article className="theme-card catalog-card" key={book._id}>
            <div className="catalog-cover">
              <span className="card-image"><img src={book.image} alt="" /></span>
              <span className="availability-badge in-stock">Available</span>
            </div>
            <div className="catalog-body">
              <span className="tag-badge">{book.category_id.name}</span>
              <h3>{book.name}</h3>
              <p className="book-author">By {book.author_id.name}</p>
              {/* <p className="book-desc">
                {book.description.slice(0,50)}...
              </p> */}
                <p> Rs.{book.price} </p>

              <div className="catalog-footer">
                <Link to={`/books/${book._id}`} className="btn-outline-dark btn-sm">View</Link>
                <button type="button" className="btn-primary btn-sm" onClick={() => addToCart(book._id)}>Add to Cart</button>
                <button type="button" className="btn-outline-dark btn-sm" onClick={() => toggleWishlist(book)}>
                  {wishlist.some((item) => item._id === book._id) ? 'Saved' : 'Wishlist'}
                </button>
              </div>
            </div>
          </article>
        ))}

      </section>

      {/* Pagination Bar */}
      <nav className="catalog-pagination" aria-label="Catalog pagination">
        <button type="button" className="page-btn" disabled={page <= 1} onClick={() => setPage(e => e - 1)}>&larr; Prev</button>
        <button type="button" className="page-btn active">{page}</button>
        
        <button type="button" className="page-btn" disabled={page >= totalPages} onClick={() => setPage(e => e + 1)}>Next &rarr;</button>
      </nav>
      <ToastContainer theme="dark" />
    </main>
  );
}

export default BooksCatalog;
