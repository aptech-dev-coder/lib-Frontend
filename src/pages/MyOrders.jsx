import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';
import './pages.css';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadOrders() {
    try {
      const res = await api.get('/order/my-orders');
      setOrders(res.data.orders || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load orders');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadOrders(); }, []);

  async function cancelOrder(id) {
    if (!window.confirm('Cancel this order?')) return;
    try {
      await api.put(`/order/${id}/cancel`);
      toast.success('Order cancelled');
      loadOrders();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not cancel order');
    }
  }

  if (loading) return <main className="page-wrapper"><p>Loading orders...</p></main>;
  return (
    <main className="page-wrapper">
      <section className="page-header"><h1>My Orders</h1><p>Track and manage your purchases.</p></section>
      {orders.length === 0 ? (
        <div className="theme-card"><p>You have not placed any orders yet.</p></div>
      ) : (
        <div className="activity-list">
          {orders.map((order) => (
            <section className="theme-card activity-item" key={order._id} style={{ alignItems: 'flex-start' }}>
              <div>
                <strong>Order #{order._id.slice(-8).toUpperCase()}</strong>
                <p className="muted-text">{new Date(order.createdAt).toLocaleString()}</p>
                {order.items.map((item, index) => (
                  <p key={index}>{item.quantity} x {item.name} - Rs. {item.price * item.quantity}</p>
                ))}
                <p><strong>Total: Rs. {order.totalAmount}</strong></p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="availability-badge in-stock" style={{ position: 'static' }}>{order.orderStatus}</span>
                {order.orderStatus === 'pending' && (
                  <button type="button" className="btn-outline-danger" style={{ display: 'block', marginTop: '1rem' }} onClick={() => cancelOrder(order._id)}>Cancel</button>
                )}
              </div>
            </section>
          ))}
        </div>
      )}
      <ToastContainer theme="dark" />
    </main>
  );
}

export default MyOrders;
import { useEffect, useState } from 'react';
