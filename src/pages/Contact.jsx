import { toast, ToastContainer } from 'react-toastify';
import api from '../api/axios';
import './pages.css';
import { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  async function submitContact(event) {
    event.preventDefault();
    setSending(true);
    try {
      await api.post('/contact/contact-us', {
        name: form.name,
        email: form.email,
        message: form.subject ? `Subject: ${form.subject}\n\n${form.message}` : form.message
      });
      toast.success('Your query has been sent successfully');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Could not send message');
    } finally {
      setSending(false);
    }
  }
  return (
    <main className="page-wrapper">
      {/* Header Banner */}
      <section className="page-header">
        <h1>Contact Us</h1>
        <p>Have a question about our books, authors, or membership? We would love to hear from you.</p>
      </section>

      <div className="contact-grid">
        {/* Left Column: Library Info */}
        <div className="theme-card contact-info">
          <h2>Library Information</h2>
          <p className="muted-text">
            Reach out directly or visit our main reading room during working hours.
          </p>

          <div className="info-list">
            <div className="info-item">
              <span className="info-label">Location</span>
              <p>Main Library Building, Literary Avenue, Karachi</p>
            </div>

            <div className="info-item">
              <span className="info-label">Email Support</span>
              <p>support@thelibraryapp.com</p>
            </div>

            <div className="info-item">
              <span className="info-label">Phone</span>
              <p>+92 21 3456 7890</p>
            </div>

            <div className="info-item">
              <span className="info-label">Opening Hours</span>
              <p>Mon – Sat: 9:00 AM – 8:00 PM</p>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="theme-card">
          <h2>Send a Message</h2>

          <form className="theme-form" onSubmit={submitContact}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                required
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                required
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Book request, author inquiry, feedback..."
                required
                value={form.subject}
                onChange={(event) => setForm({ ...form, subject: event.target.value })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
              />
            </div>

            <button type="submit" className="btn-primary" disabled={sending}>
              {sending ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
        <ToastContainer theme="dark" />
      </div>
    </main>
  );
}

export default Contact;
