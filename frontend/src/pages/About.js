import React from 'react';
import { Link } from 'react-router-dom';

const team = [
  { name: 'Marcus Johnson', role: 'Head Trainer & CEO', bio: 'Former professional athlete with 15+ years in fitness coaching.', avatar: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&q=80' },
  { name: 'Sofia Chen', role: 'Yoga Director', bio: 'Certified Iyengar and Ashtanga yoga instructor with 12 years of teaching.', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80' },
  { name: 'David Torres', role: 'Strength Coach', bio: 'Olympic weightlifter turned coach, specializing in powerlifting.', avatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=200&q=80' },
  { name: 'Priya Sharma', role: 'Nutrition Expert', bio: 'Registered dietitian helping members fuel their fitness goals.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
];

const values = [
  { icon: '🎯', title: 'Results Driven', desc: 'Every program, every class, every session is designed with your specific goals in mind. We measure success by your transformation.' },
  { icon: '🤝', title: 'Community First', desc: 'We believe in the power of community. At FitZone, you\'re never alone in your fitness journey — we lift each other up.' },
  { icon: '🔬', title: 'Science-Based', desc: 'Our methods are grounded in exercise science and nutrition research. No fads — just proven techniques that work.' },
  { icon: '♾️', title: 'Inclusive Space', desc: 'FitZone welcomes everyone regardless of age, fitness level, or background. Your starting point doesn\'t define your potential.' },
  { icon: '🏆', title: 'Excellence Always', desc: 'We hold ourselves to the highest standards — in our facility, our coaching, and our member experience.' },
  { icon: '💡', title: 'Continuous Innovation', desc: 'We constantly evolve our programs, equipment, and techniques to stay ahead of the latest in fitness science.' },
];

const About = () => {
  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="about-hero">
        <h1 className="about-hero-title">OUR STORY</h1>
        <p className="about-hero-desc">
          Founded in 2012 with a single mission: make elite fitness accessible to everyone. 
          Today, FitZone stands as a testament to what passion, science, and community can achieve together.
        </p>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
            <div>
              <span className="section-tag">Our Mission</span>
              <h2 className="section-title" style={{ textAlign: 'left', margin: '16px 0 20px' }}>
                Transforming Lives Through <span>Fitness & Community</span>
              </h2>
              <p style={{ fontSize: 16, color: 'var(--text-light)', lineHeight: 1.85, marginBottom: 20 }}>
                FitZone was born from a simple belief: everyone deserves access to world-class fitness resources, expert coaching, and a supportive community that pushes them toward their best self.
              </p>
              <p style={{ fontSize: 16, color: 'var(--text-light)', lineHeight: 1.85, marginBottom: 32 }}>
                Over 12 years, we've grown from a single room with 5 machines to a 25,000 sq ft state-of-the-art facility, but our core philosophy has never changed — people first, results always.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                {[
                  { n: '5,000+', l: 'Active Members' },
                  { n: '50+', l: 'Expert Trainers' },
                  { n: '200+', l: 'Weekly Classes' },
                  { n: '12+', l: 'Years in Business' },
                ].map((s, i) => (
                  <div key={i} style={{ background: 'var(--light-gray)', borderRadius: 'var(--radius-sm)', padding: '20px 24px' }}>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: 32, letterSpacing: 1, color: 'var(--primary)' }}>{s.n}</p>
                    <p style={{ fontSize: 13, color: 'var(--text-light)', fontWeight: 500 }}>{s.l}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, height: 520 }}>
              <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', gridRow: 'span 2' }}>
                <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&q=80" alt="Gym" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1571019613914-85f342c6a11e?w=400&q=80" alt="Training" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&q=80" alt="Yoga" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: 'var(--off-white)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Values</span>
            <h2 className="section-title">What We <span>Stand For</span></h2>
            <p className="section-desc">These principles guide everything we do at FitZone, from program design to member interactions.</p>
          </div>
          <div className="about-values">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3 className="value-title">{v.title}</h3>
                <p className="value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Meet the Team</span>
            <h2 className="section-title">The People Behind <span>Your Success</span></h2>
            <p className="section-desc">Our world-class trainers and experts are here to guide you every step of the way.</p>
          </div>
          <div className="team-grid">
            {team.map((m, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar">
                  <img src={m.avatar} alt={m.name} />
                </div>
                <p className="team-name">{m.name}</p>
                <p className="team-role">{m.role}</p>
                <p className="team-bio">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <h2 className="cta-title">Become Part of Our Story</h2>
        <p className="cta-desc">Join thousands of members who found their community, strength, and purpose at FitZone.</p>
        <div className="cta-actions">
          <Link to="/register" className="btn-white">🚀 Join FitZone Today</Link>
          <Link to="/contact" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}>Get in Touch</Link>
        </div>
      </section>
    </div>
  );
};

export default About;
