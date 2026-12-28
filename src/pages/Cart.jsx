import { Link, useNavigate } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';
import './pages.css';
import { useEffect, useState } from 'react';

function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(true);
  const [checkout, setCheckout] = useState(false);
  const [address, setAddress] = useState({ fullName: '', phone: '', address: '', city: '', postalCode: '', paymentMethod: 'COD' });

  async function loadCart() {
    try {
      const res = await api.get('/cart');
      setItems(res.data.carts || []);
      setTotalAmount(res.data.totalAmount || 0);
      setTotalItems(res.data.totalItems || 0);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not load cart');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadCart(); }, []);

  async function changeQuantity(item, quantity) {
    if (quantity < 1) return;
    try {
      await api.put(`/cart/${item._id}`, { quantity });
      loadCart();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not update quantity');
    }
  }

  async function removeItem(id) {
    try {
      await api.delete(`/cart/${id}`);
      toast.success('Item removed');
      loadCart();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not remove item');
    }
  }

  async function placeOrder(event) {
    event.preventDefault();
    try {
      const { paymentMethod, ...shippingAddress } = address;
      await api.post('/order/checkout', { shippingAddress, paymentMethod });
      toast.success('Order placed successfully');
      navigate('/my-orders');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Checkout failed');
    }
  }

  if (loading) return <main className="page-wrapper"><p>Loading cart...</p></main>;
  return (
    <main className="page-wrapper">
      {/* Header Banner */}
      <section className="page-header">
        <h1>Your Reading Cart</h1>
        <p>Review your selected books before completing your order or reservation.</p>
      </section>

      <div className="cart-layout">
        {/* Left Column: Cart Items List */}
        <section className="cart-items-list">
          {items.length === 0 ? <div className="theme-card"><p>Your cart is empty.</p></div> : items.map((item) => (
            <div className="theme-card cart-item" key={item._id}>
              <div className="cart-item-cover">{item.book_id?.image ? <img src={item.book_id.image} alt={item.book_id.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'Book Cover'}</div>
              <div className="cart-item-details">
                <h3>{item.book_id?.name}</h3>
                <span className="cart-unit-price">Rs. {item.book_id?.price}</span>
              </div>
              <div className="cart-item-actions">
                <div className="qty-control">
                  <button type="button" className="qty-btn" onClick={() => changeQuantity(item, item.quantity - 1)}>-</button>
                  <span className="qty-value">{item.quantity}</span>
                  <button type="button" className="qty-btn" onClick={() => changeQuantity(item, item.quantity + 1)}>+</button>
                </div>
                <button type="button" className="btn-remove" onClick={() => removeItem(item._id)}>Remove</button>
              </div>
            </div>
          ))}

          <div className="cart-continue">
            <Link to="/books" className="section-link">&larr; Continue Browsing Books</Link>
          </div>
        </section>

        {/* Right Column: Order Summary */}
        <aside className="theme-card cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-rows">
            <div className="summary-row">
              <span>Subtotal ({totalItems} items)</span>
              <span>Rs. {totalAmount}</span>
            </div>
            <div className="summary-row">
              <span>Delivery / Handling</span>
              <span>Rs. {totalAmount >= 2000 ? 0 : 200}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Total</span>
              <span>Rs. {totalAmount + (totalAmount >= 2000 ? 0 : 200)}</span>
            </div>
          </div>

          <div className="promo-box">
            <input type="text" placeholder="Promo or member code" />
            <button type="button" className="btn-secondary">Apply</button>
          </div>

          <button type="button" className="btn-primary btn-block" disabled={!items.length} onClick={() => setCheckout(true)}>
            Proceed to Checkout
          </button>
        </aside>
      </div>
      {checkout && (
        <div className="checkout-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckout(false) }}>
          <div className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
            <div className="checkout-modal-header">
              <h2 id="checkout-title">Shipping Details</h2>
              <button type="button" className="checkout-modal-close" aria-label="Close checkout" onClick={() => setCheckout(false)}>×</button>
            </div>
            <form className="theme-form" onSubmit={placeOrder}>
            {['fullName', 'phone', 'address', 'city', 'postalCode'].map((field) => (
              <div className="form-group" key={field}>
                <label>{field === 'fullName' ? 'Full Name' : field === 'postalCode' ? 'Postal Code' : field[0].toUpperCase() + field.slice(1)}</label>
                <input required={field !== 'postalCode'} value={address[field]} onChange={(event) => setAddress({ ...address, [field]: event.target.value })} />
              </div>
            ))}
            <div className="form-group"><label>Payment Method</label><select value={address.paymentMethod} onChange={(event) => setAddress({ ...address, paymentMethod: event.target.value })}><option value="COD">Cash on Delivery</option><option value="Card">Card</option></select></div>
              <button type="submit" className="btn-primary">Place Order</button>
            </form>
          </div>
        </div>
      )}
      <ToastContainer theme="dark" />
    </main>
  );
}

export default Cart;
