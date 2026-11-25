import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Footer } from '../../components/layout/Footer';

const PILOT_PERKS = [
  {
    icon: '🎁',
    title: 'Free 1-Month Commercial License',
    description: 'Receive a full, unrestricted commercial license for the entire VictorShell 3D suite — including 3D Viewer, Sportswear Customizer, Jewelry Studio, and AR Face Try-On — at zero cost for 1 month ($400+ value).'
  },
  {
    icon: '⚙️',
    title: 'Direct VIP Setup Support',
    description: 'Our technical team will assist in preparing your initial 3D models and integrating the Trikomi SDK directly into your Shopify or WooCommerce store.'
  },
  {
    icon: '⚡',
    title: 'Zero PageSpeed Impact',
    description: 'Our 3D engine loads in under 50ms cold start and integrates seamlessly alongside your existing product image galleries — no layout changes, no Core Web Vitals penalty, no native app required.'
  },
  {
    icon: '💎',
    title: 'Priority Feature Requests',
    description: 'Shape our product roadmap by requesting custom UI features or specialised 3D configurator workflows tailored to your store.'
  },
  {
    icon: '🏅',
    title: 'Official "Pioneer Partner" Badge',
    description: 'Display the official VictorShell Pioneer Innovation Partner badge on your store PDPs and footer to build consumer trust — powered by Trikomi 3D Engine.'
  },
  {
    icon: '🎯',
    title: '20–30% Lifetime Renewal Discount',
    description: 'After your complimentary 1-month commercial license period, renew at a locked-in 20–30% lifetime discount when you transition to a paid subscription.'
  },
  {
    icon: '📰',
    title: 'Co-Branded Case Study & PR',
    description: 'We publish a featured case study across all Trikomi channels showcasing your store, driving free referral traffic and earned media to your brand.'
  },
  {
    icon: '🚀',
    title: 'Free Access to Future Apps',
    description: 'Pilot partners receive complimentary early access to all upcoming VictorShell launch applications, including 360° Virtual Tours and Virtual 3D Exhibitions.'
  }
];

export const PilotProgram: React.FC = () => {
  const [formData, setFormData] = useState({
    storeName: '',
    email: '',
    storeUrl: '',
    productCategory: 'Sportswear',
    monthlyTraffic: '10k-50k',
    notes: ''
  });
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/pilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(formData)
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitted(true);
    }
  };

  return (
    <>
      <Helmet>
        <title>Design Partner Pilot Program | VictorShell 3D Commerce</title>
        <meta name="description" content="Apply for the VictorShell Design Partner Pilot Program. Receive a free 1-month commercial license for the full VictorShell 3D Configurator suite for your Shopify or WooCommerce store." />
      </Helmet>

      {/* Header Navigation Link */}
      <div className="landing-header" style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(13, 17, 23, 0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-subtle)', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--brand-primary, #6366f1)' }}>VictorShell</span> 3D
        </Link>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link to="/why-victorshell" style={{ color: 'var(--text-secondary, #94a3b8)', textDecoration: 'none', fontSize: '0.9rem' }}>Why VictorShell</Link>
          <Link to="/partners" style={{ color: 'var(--text-secondary, #94a3b8)', textDecoration: 'none', fontSize: '0.9rem' }}>Partners</Link>
          <Link to="/pilot" style={{ color: '#fff', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>Pilot Program</Link>
          <Link to="/login" className="btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', background: '#6366f1', color: '#fff', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>Client Portal</Link>
        </div>
      </div>

      {/* Hero Section */}
      <section style={{ padding: '80px 24px 60px', textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '20px', background: 'rgba(0, 242, 254, 0.12)', border: '1px solid rgba(0, 242, 254, 0.3)', color: '#00f2fe', fontSize: '0.85rem', fontWeight: 600, marginBottom: '24px' }}>
          COMMERCIAL LICENSE PROGRAM — 1 MONTH FREE FOR ALL
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: '20px' }}>
          Supercharge Your Storefront with <span style={{ background: 'linear-gradient(135deg, #00f2fe, #4facfe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>3D & AR</span> — 100% Free
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#94a3b8', maxWidth: '750px', margin: '0 auto 40px', lineHeight: 1.6 }}>
          Open to <strong style={{ color: '#00f2fe' }}>all e-commerce brands</strong>. Receive a <strong style={{ color: '#00f2fe' }}>free 1-month commercial license</strong> for the full VictorShell 3D suite — including white-glove setup, a Pioneer Partner badge, co-branded case study PR, and a 20–30% lifetime renewal discount — in exchange for honest feedback and a store testimonial.
        </p>
      </section>

      {/* Perks Grid */}
      <section style={{ maxWidth: '1100px', margin: '0 auto 80px', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {PILOT_PERKS.map((p, idx) => (
            <div key={idx} style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(0, 242, 254, 0.15)', borderRadius: '16px', padding: '32px 24px', textAlign: 'left' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{p.icon}</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>{p.title}</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Application Form Section */}
      <section style={{ maxWidth: '700px', margin: '0 auto 100px', padding: '0 24px' }}>
        <div style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(0, 242, 254, 0.25)', borderRadius: '24px', padding: '40px 32px', backdropFilter: 'blur(16px)' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', marginBottom: '8px', textAlign: 'center' }}>
            Apply for Your Free 1-Month Commercial License
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', textAlign: 'center', marginBottom: '32px' }}>
            Open to <strong style={{ color: '#00f2fe' }}>all e-commerce brands</strong> selling physical products. Applications are reviewed within 24 hours.
          </p>

          {submitted ? (
            <div style={{ padding: '32px', background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.3)', borderRadius: '16px', textAlign: 'center' }}>
              <span style={{ fontSize: '3rem' }}>🛍️</span>
              <h3 style={{ color: '#00f2fe', fontSize: '1.4rem', marginTop: '16px' }}>Application Received!</h3>
              <p style={{ color: '#94a3b8', marginTop: '8px' }}>Thank you for applying. Our technical team will review your store and issue your 1-month commercial license within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Store or Brand Name *</label>
                <input required type="text" value={formData.storeName} onChange={e => setFormData({ ...formData, storeName: e.target.value })} placeholder="Aura Athleticwear" style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Work Email *</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="founder@auraapparel.com" style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Store URL *</label>
                <input required type="url" value={formData.storeUrl} onChange={e => setFormData({ ...formData, storeUrl: e.target.value })} placeholder="https://aurastore.com" style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Product Category</label>
                <select value={formData.productCategory} onChange={e => setFormData({ ...formData, productCategory: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }}>
                  <option value="Sportswear">Sportswear & Team Apparel</option>
                  <option value="Jewelry">Jewelry & Gemstone Rings</option>
                  <option value="Eyewear">Eyewear & Sunglasses</option>
                  <option value="Packaging">Packaging & Custom Boxes</option>
                  <option value="Furniture">Furniture & Home Decor</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Estimated Monthly Visitors</label>
                <select value={formData.monthlyTraffic} onChange={e => setFormData({ ...formData, monthlyTraffic: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }}>
                  <option value="Under 10k">Under 10,000 visitors/mo</option>
                  <option value="10k-50k">10,000 - 50,000 visitors/mo</option>
                  <option value="50k-200k">50,000 - 200,000 visitors/mo</option>
                  <option value="200k+">200,000+ visitors/mo</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>What 3D / AR feature do you need most?</label>
                <textarea rows={3} value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} placeholder="Tell us about the 3D models or customizer features you want on your product pages..." style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem', resize: 'vertical' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
                <input 
                  type="checkbox" 
                  id="gdpr_consent" 
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                />
                <label htmlFor="gdpr_consent" style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.4 }}>
                  I agree to the <Link to="/privacy" style={{ color: '#00f2fe', textDecoration: 'none' }}>Privacy Policy</Link> and consent to the processing of my personal data in accordance with the GDPR requirements.
                </label>
              </div>
              <button type="submit" style={{ padding: '14px 24px', background: 'linear-gradient(135deg, #00f2fe, #4facfe)', border: 'none', borderRadius: '10px', color: '#070814', fontSize: '1rem', fontWeight: 800, cursor: 'pointer', marginTop: '8px' }}>
                Apply for Free Pilot Access
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};
