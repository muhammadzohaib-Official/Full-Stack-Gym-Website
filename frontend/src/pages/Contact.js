import React, { useState } from 'react';
import { submitContact } from '../api';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess('');
    setError('');
    try {
      const res = await submitContact(form);
      setSuccess(res.data.message);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 100%)',
        padding: '80px 24px 60px', textAlign: 'center'
      }}>
        <div className="container">
          <span className="section-tag">Get In Touch</span>
          <h1 className="section-title" style={{ marginTop: 16 }}>We'd Love To <span>Hear From You</span></h1>
          <p className="section-desc">Have a question, want to book a tour, or ready to join? Our team is here to help you every step of the way.</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 38, letterSpacing: 1, marginBottom: 18, color: 'var(--text-dark)' }}>
                Let's Start A <span style={{ background: 'linear-gradient(135deg,var(--primary),var(--accent))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Conversation</span>
              </h2>
              <p style={{ fontSize: 15, color: 'var(--text-light)', lineHeight: 1.8, marginBottom: 40 }}>
                Whether you're ready to sign up, want to visit the facility, or just have a question — we're always happy to chat. Our team typically responds within 2 hours.
              </p>

              <div className="contact-items">
                {[
                  { icon: '📍', title: 'Visit Us', text: '123 FitZone Avenue, Sports City, SC 12345' },
                  { icon: '📞', title: 'Call Us', text: '+1 (555) 123-4567\nMon–Fri: 8am–8pm' },
                  { icon: '✉️', title: 'Email Us', text: 'hello@fitzone.gym\nWe reply within 2 hours' },
                  { icon: '🕐', title: 'Opening Hours', text: 'Mon–Fri: 5am–11pm\nSat–Sun: 7am–9pm' },
                ].map((item, i) => (
                  <div key={i} className="contact-item">
                    <div className="contact-item-icon">{item.icon}</div>
                    <div className="contact-item-text">
                      <strong>{item.title}</strong>
                      <span style={{ whiteSpace: 'pre-line' }}>{item.text}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div style={{
                marginTop: 36, borderRadius: 'var(--radius-md)', overflow: 'hidden',
                height: 220, background: 'linear-gradient(135deg,var(--light-gray),var(--gray))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--gray)'
              }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 40, marginBottom: 8 }}>📍</div>
                  <p style={{ fontSize: 14, color: 'var(--text-light)', fontWeight: 500 }}>123 FitZone Avenue, Sports City</p>
                  <p style={{ fontSize: 12, color: 'var(--text-light)', marginTop: 4 }}>Easily accessible by all major transport routes</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-wrap">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 26, letterSpacing: 0.5, marginBottom: 8, color: 'var(--text-dark)' }}>Send Us a Message</h3>
              <p style={{ fontSize: 14, color: 'var(--text-light)', marginBottom: 28 }}>Fill out the form below and we'll get back to you as soon as possible.</p>

              {success && <div className="success-banner" style={{ marginBottom: 20 }}>✅ {success}</div>}
              {error && <div className="error-banner" style={{ marginBottom: 20 }}>❌ {error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="contact-form-grid">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="John Smith" required />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@email.com" required />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 555 123 4567" />
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <select className="form-select" name="subject" value={form.subject} onChange={handleChange}>
                      <option value="">Select a subject...</option>
                      <option>Membership Inquiry</option>
                      <option>Personal Training</option>
                      <option>Group Classes</option>
                      <option>Facility Tour</option>
                      <option>Pricing & Plans</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ gridColumn: 'span 2' }}>
                    <label>Message *</label>
                    <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} placeholder="Tell us how we can help you..." required />
                  </div>
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                  {loading ? <><span className="loading-spinner"></span> Sending...</> : '📩 Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <h2 className="cta-title">Ready To Join FitZone?</h2>
        <p className="cta-desc">Don't wait — start your free 7-day trial today and see why we're the city's #1 gym.</p>
        <div className="cta-actions">
          <a href="/register" className="btn-white">🚀 Start Free Trial</a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
