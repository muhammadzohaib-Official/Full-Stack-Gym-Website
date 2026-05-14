import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'linear-gradient(135deg,#1565c0,#00b4d8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 20
            }}>💪</div>
            <span style={{
              fontFamily: 'var(--font-display)', fontSize: 26, letterSpacing: 1,
              background: 'linear-gradient(135deg,#60a5fa,#38bdf8)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
            }}>FitZone</span>
          </div>
          <p>Your premier destination for fitness, health, and transformation. We're committed to helping you reach your peak potential.</p>
        </div>

        <div>
          <p className="footer-heading">Quick Links</p>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <p className="footer-heading">Services</p>
          <div className="footer-links">
            <a href="#services">Personal Training</a>
            <a href="#services">Group Classes</a>
            <a href="#services">Yoga & Mindfulness</a>
            <a href="#services">Nutrition Coaching</a>
            <a href="#services">Cardio Zone</a>
          </div>
        </div>

        <div>
          <p className="footer-heading">Contact</p>
          <div className="footer-links" style={{ gap: 12 }}>
            <span>📍 123 FitZone Ave, Sports City</span>
            <span>📞 +1 (555) 123-4567</span>
            <span>✉️ hello@fitzone.gym</span>
            <span>🕐 Mon–Fri: 5am–11pm</span>
            <span>🕐 Sat–Sun: 7am–9pm</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 FitZone Gym. All rights reserved.</p>
        <p style={{ display: 'flex', gap: 24 }}>
          <a href="#" style={{ color: 'rgba(255,255,255,0.5)', transition: 'color 0.2s' }}>Privacy Policy</a>
          <a href="#" style={{ color: 'rgba(255,255,255,0.5)', transition: 'color 0.2s' }}>Terms of Service</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
