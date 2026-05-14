import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

const plans = [
  {
    name: 'Basic',
    value: 'basic',
    desc: 'Perfect for beginners starting their journey',
    price: 29,
    features: [
      'Access to Gym Floor',
      'Cardio Equipment',
      '2 Group Classes / week',
      'Locker Room Access',
      'Mobile App Access',
    ],
    notIncluded: ['Personal Training', 'Nutrition Coaching', 'Pool Access'],
    btnClass: 'btn-pricing-outline',
    featured: false,
  },
  {
    name: 'Standard',
    value: 'standard',
    desc: 'Our most popular plan — best value',
    price: 59,
    features: [
      'Everything in Basic',
      'Unlimited Group Classes',
      '2 Personal Training Sessions / mo',
      'Pool & Aqua Classes',
      'Nutrition Consultation',
      'Guest Pass (2/month)',
    ],
    notIncluded: ['Unlimited Personal Training'],
    btnClass: 'btn-pricing-white',
    featured: true,
  },
  {
    name: 'Premium',
    value: 'premium',
    desc: 'The ultimate all-inclusive experience',
    price: 99,
    features: [
      'Everything in Standard',
      'Unlimited Personal Training',
      'Dedicated Trainer Assignment',
      'Full Nutrition Program',
      'Priority Class Booking',
      'Spa & Recovery Zone',
      'Unlimited Guest Passes',
    ],
    notIncluded: [],
    btnClass: 'btn-pricing-outline',
    featured: false,
  },
];

const faqs = [
  { q: 'Is there a joining fee?', a: 'No! We believe in transparent pricing. What you see is what you pay — no hidden fees, no joining fee, no setup costs.' },
  { q: 'Can I cancel anytime?', a: 'Yes. All memberships are month-to-month. You can cancel online or at the front desk at any time with no penalties.' },
  { q: 'Is the 7-day free trial really free?', a: 'Absolutely. Your first 7 days are completely free with no credit card required. Just sign up and walk in.' },
  { q: 'Can I freeze my membership?', a: 'Yes. Standard and Premium members can freeze their membership for up to 3 months per year if needed.' },
  { q: 'Do you offer student or corporate discounts?', a: 'Yes! We offer 20% off for students with valid ID and corporate packages for teams of 5 or more. Contact us for details.' },
];

const Pricing = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSelectPlan = (plan) => {
    if (user) {
      alert(`You're already a member on the ${user.membership_type} plan! Contact us to upgrade.`);
    } else {
      navigate(`/register?plan=${plan.value}`);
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
          <span className="section-tag">Simple, Transparent Pricing</span>
          <h1 className="section-title" style={{ marginTop: 16 }}>Choose Your <span>Plan</span></h1>
          <p className="section-desc">No contracts, no hidden fees. Start with a 7-day free trial on any plan. Cancel anytime.</p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section">
        <div className="container">
          <div className="pricing-grid">
            {plans.map((plan, i) => (
              <div key={i} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
                {plan.featured && <div className="pricing-badge">Most Popular</div>}

                <p className="pricing-name">{plan.name}</p>
                <p className="pricing-desc">{plan.desc}</p>

                <div className="pricing-price">
                  <span className="pricing-currency">$</span>
                  <span className="pricing-amount">{plan.price}</span>
                  <span className="pricing-period">/month</span>
                </div>

                <div className="pricing-features">
                  {plan.features.map((f, j) => (
                    <div key={j} className="pricing-feature">
                      <div className="pricing-check">✓</div>
                      <span>{f}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((f, j) => (
                    <div key={j} className="pricing-feature" style={{ opacity: 0.45 }}>
                      <div className="pricing-check" style={{ background: 'transparent', border: '1px solid currentColor' }}>✗</div>
                      <span style={{ textDecoration: 'line-through' }}>{f}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`btn-pricing ${plan.btnClass}`}
                  onClick={() => handleSelectPlan(plan)}
                >
                  {user ? 'Current / Upgrade' : 'Start Free Trial'}
                </button>
              </div>
            ))}
          </div>

          <p style={{ textAlign: 'center', marginTop: 32, fontSize: 14, color: 'var(--text-light)' }}>
            💳 All plans include a <strong>7-day free trial</strong>. No credit card required to start.
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 40 }}>Full <span>Comparison</span></h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr style={{ background: 'var(--primary)', color: 'white' }}>
                  <th style={{ padding: '16px 20px', textAlign: 'left', borderRadius: '12px 0 0 0' }}>Feature</th>
                  <th style={{ padding: '16px 20px', textAlign: 'center' }}>Basic</th>
                  <th style={{ padding: '16px 20px', textAlign: 'center', background: 'var(--primary-dark)' }}>Standard ★</th>
                  <th style={{ padding: '16px 20px', textAlign: 'center', borderRadius: '0 12px 0 0' }}>Premium</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Gym Floor Access', '✅', '✅', '✅'],
                  ['Group Classes', '2/week', 'Unlimited', 'Unlimited'],
                  ['Personal Training', '❌', '2/month', 'Unlimited'],
                  ['Pool Access', '❌', '✅', '✅'],
                  ['Nutrition Coaching', '❌', '✅', '✅'],
                  ['Dedicated Trainer', '❌', '❌', '✅'],
                  ['Guest Passes', '❌', '2/month', 'Unlimited'],
                  ['Spa & Recovery Zone', '❌', '❌', '✅'],
                  ['Price', '$29/mo', '$59/mo', '$99/mo'],
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? 'var(--off-white)' : 'white', borderBottom: '1px solid var(--gray)' }}>
                    <td style={{ padding: '14px 20px', fontWeight: 600, color: 'var(--text-mid)' }}>{row[0]}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', color: 'var(--text-mid)' }}>{row[1]}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', background: 'rgba(21,101,192,0.04)', fontWeight: 600, color: 'var(--primary)' }}>{row[2]}</td>
                    <td style={{ padding: '14px 20px', textAlign: 'center', color: 'var(--text-mid)' }}>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section" style={{ background: 'var(--off-white)', paddingTop: 60 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="section-header">
            <span className="section-tag">FAQs</span>
            <h2 className="section-title">Frequently Asked <span>Questions</span></h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ background: 'white', borderRadius: 'var(--radius-sm)', padding: '24px 28px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--gray)' }}>
                <p style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-dark)', marginBottom: 10 }}>Q: {faq.q}</p>
                <p style={{ fontSize: 15, color: 'var(--text-light)', lineHeight: 1.7 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <h2 className="cta-title">Start Your Free Trial Today</h2>
        <p className="cta-desc">7 days free. No credit card. Cancel anytime. What are you waiting for?</p>
        <div className="cta-actions">
          <Link to="/register" className="btn-white">🚀 Get Started Free</Link>
          <Link to="/contact" className="btn-secondary" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.5)' }}>Have Questions?</Link>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
