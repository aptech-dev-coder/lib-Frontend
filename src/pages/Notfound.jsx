import { Link } from 'react-router'
import './pages.css'

const Notfound = () => {
  return (
    <main className="page-wrapper">
      <section className="theme-card" style={{ textAlign: 'center', maxWidth: '620px', margin: '4rem auto' }}>
        <h1>404 - Page Not Found</h1>
        <p className="muted-text" style={{ margin: '1rem 0' }}>The page you requested does not exist.</p>
        <Link to="/" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>Back to Home</Link>
      </section>
    </main>
  )
}

export default Notfound