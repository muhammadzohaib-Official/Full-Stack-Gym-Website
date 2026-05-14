import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

const UNSPLASH_GYM = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80';
const UNSPLASH_YOGA = 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80';
const UNSPLASH_BOXING = 'https://images.unsplash.com/photo-1549476464-37392f717541?w=600&q=80';
const UNSPLASH_CARDIO = 'https://images.unsplash.com/photo-1571019613914-85f342c6a11e?w=600&q=80';
const UNSPLASH_WEIGHTS = 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80';
const UNSPLASH_SWIM = 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80';
const UNSPLASH_TRAINER = 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80';

const highlights = [
  { icon: '🏋️', label: 'Strength Zone', desc: 'State-of-the-art weight equipment for every level.' },
  { icon: '🧘', label: 'Yoga & Mindfulness', desc: 'Find your inner peace and flexibility.' },
  { icon: '🥊', label: 'Boxing & MMA', desc: 'Full combat sports training facility.' },
  { icon: '🍎', label: 'Nutrition Plans', desc: 'Personalized diet advice from experts.' },
  { icon: '🏊', label: 'Aqua Fitness', desc: 'Olympic-size pool for swim training.' },
  { icon: '🔥', label: 'HIIT Classes', desc: 'High-intensity sessions for rapid results.' },
];

const testimonials = [
  {
    name: 'Ayesha Khan', role: 'Lost 20kg in 6 months', stars: 5,
    text: 'FitZone completely transformed my life. The trainers are world-class and the community keeps you motivated every single day.',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&q=80'
  },
  {
    name: 'Ahmed Raza', role: 'Marathon Runner', stars: 5,
    text: 'The cardio facilities and coaching here are unmatched. I ran my first marathon 8 months after joining. Absolutely incredible!',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&q=80'
  },
  {
    name: 'Sara Malik', role: 'Yoga Enthusiast', stars: 5,
    text: 'The yoga classes and mindfulness programs are exceptional. I feel stronger, calmer, and more focused than ever before.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80'
  },
];

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="page-wrapper">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot"></span>
              #1 Gym in the City — 2025 Award Winner
            </div>

            <h1 className="hero-title">
              FORGE YOUR
              <span>BEST SELF</span>
            </h1>
            <h2 className="hero-sub">Start Today. Transform Forever.</h2>
            <p className="hero-desc">
              Join thousands who have unlocked their peak potential at FitZone — 
              where elite coaching, premium equipment, and an unstoppable community 
              come together.
            </p>

            <div className="hero-actions">
              {user ? (
                <Link to="/services" className="btn-primary">Explore Classes →</Link>
              ) : (
                <>
                  <Link to="/register" className="btn-primary">🚀 Start Free Trial</Link>
                  <Link to="/about" className="btn-secondary">Learn More</Link>
                </>
              )}
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-number">5,000+</span>
                <span className="hero-stat-label">Active Members</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">50+</span>
                <span className="hero-stat-label">Expert Trainers</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-number">12+</span>
                <span className="hero-stat-label">Years of Excellence</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img src={UNSPLASH_GYM} alt="FitZone Gym Floor" />
            </div>
            <div className="hero-float-card card-1">
              <div className="hero-float-icon">🔥</div>
              <div className="hero-float-text">
                <strong>200+ Classes/Week</strong>
                <span>All fitness levels</span>
              </div>
            </div>
            <div className="hero-float-card card-2">
              <div className="hero-float-icon">⭐</div>
              <div className="hero-float-text">
                <strong>4.9 Star Rating</strong>
                <span>3,200+ reviews</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HIGHLIGHTS ── */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why FitZone</span>
            <h2 className="section-title">Everything You Need To <span>Succeed</span></h2>
            <p className="section-desc">From strength training to mindfulness, we offer a complete ecosystem for your fitness journey.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {highlights.map((h, i) => (
              <div key={i} className="card" style={{ padding: '32px 28px' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 16,
                  background: 'linear-gradient(135deg, rgba(21,101,192,0.1), rgba(0,180,216,0.1))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 26, marginBottom: 16
                }}>{h.icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, letterSpacing: 1, marginBottom: 8, color: 'var(--text-dark)' }}>{h.label}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-light)', lineHeight: 1.7 }}>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRAINER SPOTLIGHT ── */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-xl)' }}>
                <img src={UNSPLASH_TRAINER} alt="Expert Trainer" style={{ width: '100%', height: 500, objectFit: 'cover' }} />
              </div>
              <div style={{
                position: 'absolute', bottom: -20, right: -20,
                background: 'linear-gradient(135deg,var(--primary),var(--accent))',
                borderRadius: 'var(--radius-md)', padding: '24px 28px', color: 'white',
                boxShadow: 'var(--shadow-lg)'
              }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 36, letterSpacing: 1 }}>15+</p>
                <p style={{ fontSize: 13, opacity: 0.85 }}>Years Experience</p>
              </div>
            </div>

            <div>
              <span className="section-tag">Expert Coaching</span>
              <h2 className="section-title" style={{ textAlign: 'left', margin: '16px 0 20px' }}>
                Train With The <span>Best In The Field</span>
              </h2>
              <p style={{ fontSize: 16, color: 'var(--text-light)', lineHeight: 1.8, marginBottom: 28 }}>
                Our certified trainers bring decades of combined experience across strength, cardio, martial arts, yoga, and sports performance. Your goals become their mission.
              </p>
              {[
                { label: 'Certified Personal Trainers', val: '98%' },
                { label: 'Member Satisfaction Rate', val: '96%' },
                { label: 'Members Reaching Goals', val: '89%' },
              ].map((s, i) => (
                <div key={i} style={{ marginBottom: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-mid)' }}>{s.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>{s.val}</span>
                  </div>
                  <div style={{ height: 6, background: 'var(--gray)', borderRadius: 99 }}>
                    <div style={{
                      height: '100%', borderRadius: 99,
                      background: 'linear-gradient(90deg,var(--primary),var(--accent))',
                      width: s.val
                    }} />
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 36 }}>
                <Link to="/services" className="btn-primary">Meet Our Trainers →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section" style={{ background: 'var(--light-gray)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Success Stories</span>
            <h2 className="section-title">Real People. <span>Real Results.</span></h2>
            <p className="section-desc">Hear from our members who transformed their lives at FitZone.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
            {testimonials.map((t, i) => (
              <div key={i} className="card" style={{ padding: '32px 28px' }}>
                <div style={{ color: '#fbbf24', fontSize: 18, marginBottom: 14 }}>
                  {'★'.repeat(t.stars)}
                </div>
                <p style={{ fontSize: 15, color: 'var(--text-mid)', lineHeight: 1.8, marginBottom: 24, fontStyle: 'italic' }}>
                  "{t.text}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img src={t.avatar} alt={t.name} style={{ width: 46, height: 46, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary-light)' }} />
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-dark)' }}>{t.name}</p>
                    <p style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 600 }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <h2 className="cta-title">Your Transformation Starts Today</h2>
        <p className="cta-desc">Join over 5,000 members who chose FitZone. First 7 days completely free.</p>
        <div className="cta-actions">
          {user ? (
            <Link to="/services" className="btn-white">Browse Classes →</Link>
          ) : (
            <>
              <Link to="/register" className="btn-white">🚀 Start Free Trial</Link>
              <Link to="/pricing" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}>
                View Plans
              </Link>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
