import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { registerUser } from '../api';
import { useAuth } from '../components/AuthContext';

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultPlan = searchParams.get('plan') || 'basic';

  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    phone: '', membership_type: defaultPlan,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await registerUser({
        name: form.name,
        email: form.email,
        password: form.password,
        phone: form.phone,
        membership_type: form.membership_type,
      });
      login(res.data.token, res.data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const planPrices = { basic: '$29/mo', standard: '$59/mo', premium: '$99/mo' };

  return (
    <div className="auth-page">
      <div className="auth-card fade-in-up" style={{ maxWidth: 540 }}>
        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">💪</div>
          <span className="auth-logo-text">FitZone</span>
        </div>

        <h1 className="auth-title">Create Your Account</h1>
        <p className="auth-subtitle">Start your 7-day free trial today — no credit card required</p>

        {error && <div className="error-banner" style={{ marginBottom: 20 }}>❌ {error}</div>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="John Smith" required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 555 123 4567" />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@email.com" required autoComplete="email" />
          </div>

          <div className="auth-row">
            <div className="form-group">
              <label>Password *</label>
              <input className="form-input" type="password" name="password" value={form.password} onChange={handleChange} placeholder="Min. 6 characters" required autoComplete="new-password" />
            </div>
            <div className="form-group">
              <label>Confirm Password *</label>
              <input className="form-input" type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat password" required />
            </div>
          </div>

          <div className="form-group">
            <label>Membership Plan *</label>
            <select className="form-select" name="membership_type" value={form.membership_type} onChange={handleChange}>
              <option value="basic">Basic — $29/month</option>
              <option value="standard">Standard — $59/month (Most Popular)</option>
              <option value="premium">Premium — $99/month</option>
            </select>
          </div>

          {/* Plan summary */}
          <div style={{
            background: 'linear-gradient(135deg,rgba(21,101,192,0.06),rgba(0,180,216,0.06))',
            border: '1.5px solid rgba(21,101,192,0.15)',
            borderRadius: 'var(--radius-sm)', padding: '14px 18px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <span style={{ fontSize: 14, color: 'var(--text-mid)', fontWeight: 500 }}>
              🎯 Selected: <strong style={{ textTransform: 'capitalize' }}>{form.membership_type}</strong> Plan
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>
              {planPrices[form.membership_type]}
            </span>
          </div>

          <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }} disabled={loading}>
            {loading ? <><span className="loading-spinner"></span> Creating Account...</> : '🚀 Start Free Trial'}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account?{' '}
          <Link to="/login">Sign in →</Link>
        </div>

        <p style={{ fontSize: 12, color: 'var(--text-light)', textAlign: 'center', marginTop: 16, lineHeight: 1.6 }}>
          By creating an account, you agree to our Terms of Service and Privacy Policy. First 7 days are always free.
        </p>
      </div>
    </div>
  );
};

export default Register;
