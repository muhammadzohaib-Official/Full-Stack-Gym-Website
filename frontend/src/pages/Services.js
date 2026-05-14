import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: '🏋️', name: 'Strength Training',
    desc: 'Build muscle and power with our premium free weights, machines, and expert coaching. Suitable for beginners to advanced lifters.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    features: ['Free Weights Area', 'Cable Machines', 'Power Racks', 'Personal Trainer Support'],
    schedule: 'Open 24/7'
  },
  {
    icon: '🧘', name: 'Yoga & Mindfulness',
    desc: 'Discover the transformative power of yoga — from beginner flows to advanced inversions, taught by certified instructors.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    features: ['Hatha Yoga', 'Vinyasa Flow', 'Ashtanga', 'Meditation Sessions'],
    schedule: 'Daily: 6am, 9am, 6pm'
  },
  {
    icon: '🥊', name: 'Boxing & MMA',
    desc: 'Train like a champion in our dedicated combat sports zone with heavy bags, speed bags, and qualified boxing coaches.',
    image: 'https://images.unsplash.com/photo-1549476464-37392f717541?w=600&q=80',
    features: ['Boxing Fundamentals', 'Kickboxing', 'BJJ Basics', 'Sparring Sessions'],
    schedule: 'Mon–Fri: 7am–9pm'
  },
  {
    icon: '🏃', name: 'Cardio & Endurance',
    desc: 'Over 80 cardio machines including treadmills, rowing machines, bikes, and ellipticals. Chase your personal best.',
    image: 'https://images.unsplash.com/photo-1571019613914-85f342c6a11e?w=600&q=80',
    features: ['80+ Cardio Machines', 'HIIT Classes', 'Indoor Track', 'Heart Rate Monitoring'],
    schedule: 'Open 24/7'
  },
  {
    icon: '🏊', name: 'Aqua Fitness',
    desc: 'Dive into our Olympic-size heated pool for swimming sessions, water aerobics, and aqua therapy programs.',
    image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80',
    features: ['25m Heated Pool', 'Swim Lessons', 'Water Aerobics', 'Aqua Therapy'],
    schedule: 'Mon–Sun: 5am–10pm'
  },
  {
    icon: '🍎', name: 'Nutrition Coaching',
    desc: 'Fuel your fitness with science-backed nutrition plans designed by our registered dietitians and sports nutritionists.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
    features: ['Personalized Meal Plans', 'Body Composition Analysis', '1-on-1 Consultations', 'Supplement Guidance'],
    schedule: 'By Appointment'
  },
];

const Services = () => {
  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 100%)',
        padding: '80px 24px 60px',
        textAlign: 'center'
      }}>
        <div className="container">
          <span className="section-tag">What We Offer</span>
          <h1 className="section-title" style={{ marginTop: 16 }}>World-Class <span>Services</span></h1>
          <p className="section-desc">
            Six comprehensive fitness programs designed to help you achieve any goal — 
            whether it's losing weight, building muscle, or finding inner peace.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map((s, i) => (
              <div key={i} className="service-card">
                <div className="service-image">
                  <img src={s.image} alt={s.name} />
                  <div className="service-overlay" />
                </div>
                <div className="service-body">
                  <div className="service-icon">{s.icon}</div>
                  <h3 className="service-name">{s.name}</h3>
                  <p className="service-desc" style={{ marginBottom: 16 }}>{s.desc}</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                    {s.features.map((f, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ color: 'var(--primary)', fontSize: 13 }}>✓</span>
                        <span style={{ fontSize: 13, color: 'var(--text-light)' }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '8px 12px', background: 'var(--light-gray)',
                    borderRadius: 'var(--radius-sm)', fontSize: 12,
                    color: 'var(--primary)', fontWeight: 600
                  }}>
                    🕐 {s.schedule}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Training Banner */}
      <section className="section" style={{ background: 'var(--light-gray)', paddingTop: 60, paddingBottom: 60 }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg,var(--primary-dark),var(--primary),#0288d1)',
            borderRadius: 'var(--radius-lg)', padding: '60px 56px',
            display: 'grid', gridTemplateColumns: '1fr auto',
            alignItems: 'center', gap: 40, color: 'white'
          }}>
            <div>
              <span style={{ background: 'rgba(255,255,255,0.15)', padding: '6px 16px', borderRadius: 99, fontSize: 12, fontWeight: 700, letterSpacing: 0.5 }}>PERSONAL TRAINING</span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: 1, margin: '16px 0 12px' }}>
                1-on-1 Sessions With Elite Trainers
              </h2>
              <p style={{ fontSize: 16, opacity: 0.85, lineHeight: 1.7, maxWidth: 520 }}>
                Get a fully personalized program tailored to your body, goals, and lifestyle. 
                Your trainer will be with you every step of the way.
              </p>
            </div>
            <div style={{ flexShrink: 0 }}>
              <Link to="/pricing" className="btn-white" style={{ whiteSpace: 'nowrap' }}>View Packages →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <h2 className="cta-title">Ready To Get Started?</h2>
        <p className="cta-desc">Pick a plan and get access to all our world-class services. First week is on us.</p>
        <div className="cta-actions">
          <Link to="/register" className="btn-white">🚀 Start Free Trial</Link>
          <Link to="/pricing" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}>See Pricing</Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
