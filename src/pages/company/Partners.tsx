import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Footer } from '../../components/layout/Footer';

const PARTNER_BENEFITS = [
  {
    icon: '💸',
    title: '20% Recurring Commission',
    description: 'Earn a 20% recurring commission on every new client license purchase and ongoing subscription renewal you refer — paid monthly with no cap on earnings.'
  },
  {
    icon: '⚡',
    title: 'Turnkey 3D Configurator Engine',
    description: 'Offer cutting-edge 3D product customisers to your clients while VictorShell handles all 3D engine development, rendering shaders, and hosting.'
  },
  {
    icon: '🛡️',
    title: 'VIP Partner SDK & API Access',
    description: 'Gain full access to the Trikomi 3D Platform SDK, open-source GitHub repositories (React Monorepo & Vanilla JS Showcase), integration APIs, and developer sandboxes for seamless client store embeds.'
  },
  {
    icon: '🏅',
    title: 'Official Partner Certification',
    description: 'Receive an official VictorShell Certified Partner badge and leverage co-marketing opportunities to grow your agency.'
  },
  {
    icon: '💰',
    title: 'License Reselling & Margin Control',
    description: 'Bundle 3D configurator licenses directly into your client retainers and project quotes. White-label our technology as your in-house 3D capability and control your own margins.'
  },
  {
    icon: '🔬',
    title: 'Early Beta Access Pipeline',
    description: 'Certified partners receive early access to unreleased WebGPU TSL features, custom shader nodes, and new launch applications before general availability.'
  }
];

export const Partners: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    agencyName: '',
    website: '',
    platform: 'Shopify',
    message: ''
  });
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/partners', {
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
        <title>Certified Partner Program | VictorShell 3D Platform</title>
        <meta name="description" content="Join the VictorShell Certified 3D Partner Program for Shopify agencies, WooCommerce developers, and 3D studios. Receive client implementation leads and enterprise SDK access." />
      </Helmet>

      {/* Header Navigation Link */}
      <div className="landing-header" style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(13, 17, 23, 0.9)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-subtle)', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--brand-primary, #6366f1)' }}>VictorShell</span> 3D
        </Link>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link to="/why-victorshell" style={{ color: 'var(--text-secondary, #94a3b8)', textDecoration: 'none', fontSize: '0.9rem' }}>Why VictorShell</Link>
          <Link to="/partners" style={{ color: '#fff', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>Partners</Link>
          <Link to="/pilot" style={{ color: 'var(--text-secondary, #94a3b8)', textDecoration: 'none', fontSize: '0.9rem' }}>Pilot Program</Link>
          <Link to="/login" className="btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', background: '#6366f1', color: '#fff', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}>Client Portal</Link>
        </div>
      </div>

      {/* Hero Section */}
      <section style={{ padding: '80px 24px 60px', textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '20px', background: 'rgba(99, 102, 241, 0.12)', border: '1px solid rgba(99, 102, 241, 0.3)', color: '#818cf8', fontSize: '0.85rem', fontWeight: 600, marginBottom: '24px' }}>
          AGENCY & DEVELOPER PARTNER NETWORK
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, color: '#fff', lineHeight: 1.2, marginBottom: '20px' }}>
          Build the Future of <span style={{ background: 'linear-gradient(135deg, #6366f1, #00f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>3D Commerce</span> with VictorShell
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#94a3b8', maxWidth: '750px', margin: '0 auto 40px', lineHeight: 1.6 }}>
          Join our global network of Shopify developers, e-commerce agencies, and digital consultants. Earn a <strong style={{ color: '#818cf8' }}>20% recurring commission</strong> on every client referral, offer state-of-the-art 3D product configurators and WebAR try-on solutions, and white-label our rendering engine as your own in-house 3D capability.
        </p>
      </section>

      {/* Benefits Grid */}
      <section style={{ maxWidth: '1100px', margin: '0 auto 80px', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {PARTNER_BENEFITS.map((b, idx) => (
            <div key={idx} style={{ background: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '16px', padding: '32px 24px', textAlign: 'left' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{b.icon}</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>{b.title}</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>{b.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Application Form Section */}
      <section style={{ maxWidth: '700px', margin: '0 auto 100px', padding: '0 24px' }}>
        <div style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(99, 102, 241, 0.25)', borderRadius: '24px', padding: '40px 32px', backdropFilter: 'blur(16px)' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', marginBottom: '8px', textAlign: 'center' }}>
            Apply to Become a Certified Partner
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '0.95rem', textAlign: 'center', marginBottom: '32px' }}>
            Fill out the application below. Our team reviews submissions within 24 hours.
          </p>

          {submitted ? (
            <div style={{ padding: '32px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '16px', textAlign: 'center' }}>
              <span style={{ fontSize: '3rem' }}>🎉</span>
              <h3 style={{ color: '#10b981', fontSize: '1.4rem', marginTop: '16px' }}>Application Submitted!</h3>
              <p style={{ color: '#94a3b8', marginTop: '8px' }}>Thank you for applying. A VictorShell partner manager will reach out via email within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Full Name *</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="John Doe" style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Work Email *</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="john@agency.com" style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Agency or Freelance Name *</label>
                <input required type="text" value={formData.agencyName} onChange={e => setFormData({ ...formData, agencyName: e.target.value })} placeholder="Apex Digital Studio" style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Portfolio or Website URL</label>
                <input type="url" value={formData.website} onChange={e => setFormData({ ...formData, website: e.target.value })} placeholder="https://agency.com" style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }} />
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Primary Platform Specialization</label>
                <select value={formData.platform} onChange={e => setFormData({ ...formData, platform: e.target.value })} style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem' }}>
                  <option value="Shopify">Shopify & Liquid Templates</option>
                  <option value="WooCommerce">WooCommerce & WordPress</option>
                  <option value="CustomReact">Custom React / Next.js Headless</option>
                  <option value="3DArtist">3D Modeling & Asset Creation</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: '#cbd5e1', fontSize: '0.875rem', fontWeight: 600, marginBottom: '8px' }}>Additional Details</label>
                <textarea rows={3} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} placeholder="Tell us about your experience building 3D or e-commerce stores..." style={{ width: '100%', padding: '12px 16px', background: '#090d16', border: '1px solid rgba(255, 255, 255, 0.12)', borderRadius: '8px', color: '#fff', fontSize: '0.95rem', resize: 'vertical' }} />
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
                  I agree to the <Link to="/privacy" style={{ color: '#6366f1', textDecoration: 'none' }}>Privacy Policy</Link> and consent to the processing of my personal data in accordance with the GDPR requirements.
                </label>
              </div>
              <button type="submit" style={{ padding: '14px 24px', background: 'linear-gradient(135deg, #6366f1, #4f46e5)', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '1rem', fontWeight: 700, cursor: 'pointer', marginTop: '8px' }}>
                Submit Partner Application
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};
