import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import api from '../api/axios';

const Dashboard = () => {
  const [stats, setStats] = useState({ books: 0, authors: 0, categories: 0, orders: 0, revenue: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/book', { params: { limit: 1 } }),
      api.get('/author'),
      api.get('/category'),
      api.get('/order/admin/all')
    ]).then(([books, authors, categories, orders]) => {
      const allOrders = orders.data.orders || [];
      setStats({
        books: books.data.totalBook || 0,
        authors: authors.data.authors?.length || 0,
        categories: categories.data.categories?.length || 0,
        orders: allOrders.length,
        revenue: allOrders
          .filter((order) => order.orderStatus !== 'cancelled')
          .reduce((sum, order) => sum + (order.totalAmount || 0), 0)
      });
      setRecentOrders(allOrders.slice(0, 5));
    }).finally(() => setLoading(false));
  }, []);

  const cards = [
    ['Books', stats.books, '/admin/book-list'],
    ['Authors', stats.authors, '/admin/author-list'],
    ['Categories', stats.categories, '/admin/category-list'],
    ['Orders', stats.orders, '/admin/orders']
    ,
    ['Revenue', `Rs. ${stats.revenue}`, '/admin/orders']
  ];

  return (
    <main className="admin-page-wrapper">
      <div className="admin-page-header">
        <div><h1>Admin Dashboard</h1><p>Live library overview.</p></div>
      </div>
      {loading ? <p>Loading dashboard...</p> : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            {cards.map(([label, value, link]) => (
              <Link key={label} to={link} className="admin-card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <p style={{ color: '#6b7280' }}>{label}</p>
                <h2 style={{ fontSize: '2rem', marginTop: '0.25rem' }}>{value}</h2>
              </Link>
            ))}
          </div>
          <section className="admin-card" style={{ marginTop: '1.5rem' }}>
            <h2>Recent Orders</h2>
            {recentOrders.length === 0 ? <p style={{ marginTop: '1rem' }}>No orders yet.</p> : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                {recentOrders.map((order) => (
                  <Link key={order._id} to="/admin/orders" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', textDecoration: 'none', color: 'inherit', borderBottom: '1px solid #f3f4f6', paddingBottom: '0.75rem' }}>
                    <div><strong>#{order._id.slice(-8).toUpperCase()}</strong><p style={{ color: '#6b7280' }}>{order.customer_id?.username || 'Customer'}</p></div>
                    <div style={{ textAlign: 'right' }}><strong>Rs. {order.totalAmount}</strong><p style={{ color: '#6b7280' }}>{order.orderStatus}</p></div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default Dashboard;