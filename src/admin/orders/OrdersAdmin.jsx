import { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import api from '../../api/axios';

function OrdersAdmin() {
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadOrders() {
    setLoading(true);
    try {
      const res = await api.get('/order/admin/all', { params: status ? { status } : {} });
      setOrders(res.data.orders || []);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load orders');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadOrders(); }, [status]);

  async function updateOrder(id, field, value) {
    try {
      await api.put(`/order/admin/${id}/status`, { [field]: value });
      toast.success('Order updated');
      loadOrders();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update order');
    }
  }

  return (
    <main className="admin-page-wrapper">
      <div className="admin-page-header">
        <div><h1>Manage Orders</h1><p>Update order and payment statuses.</p></div>
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">All statuses</option>
          {['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      {loading ? <p>Loading orders...</p> : orders.length === 0 ? <p>No orders found.</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {orders.map((order) => (
            <section className="admin-card" key={order._id}>
              <h3>#{order._id.slice(-8).toUpperCase()} - Rs. {order.totalAmount}</h3>
              <p>{order.shippingAddress.fullName} | {order.shippingAddress.phone} | {order.shippingAddress.city}</p>
              <p>{order.items.map((item) => `${item.quantity} x ${item.name}`).join(', ')}</p>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                <label>Order
                  <select value={order.orderStatus} onChange={(event) => updateOrder(order._id, 'orderStatus', event.target.value)}>
                    {['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </label>
                <label>Payment
                  <select value={order.paymentStatus} onChange={(event) => updateOrder(order._id, 'paymentStatus', event.target.value)}>
                    {['unpaid', 'paid', 'refunded'].map((item) => <option key={item} value={item}>{item}</option>)}
                  </select>
                </label>
              </div>
            </section>
          ))}
        </div>
      )}
      <ToastContainer theme="dark" />
    </main>
  );
}

export default OrdersAdmin;
