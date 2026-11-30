import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Alert, Button, Checkbox, GlassCard, Input, Select, Stack, Textarea } from '../../components/ui';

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

const CATEGORY_OPTIONS = [
  { value: 'Sportswear', label: 'Sportswear & Team Apparel' },
  { value: 'Jewelry', label: 'Jewelry & Gemstone Rings' },
  { value: 'Eyewear', label: 'Eyewear & Sunglasses' },
  { value: 'Packaging', label: 'Packaging & Custom Boxes' },
  { value: 'Furniture', label: 'Furniture & Home Decor' }
];

const TRAFFIC_OPTIONS = [
  { value: 'Under 10k', label: 'Under 10,000 visitors/mo' },
  { value: '10k-50k', label: '10,000 - 50,000 visitors/mo' },
  { value: '50k-200k', label: '50,000 - 200,000 visitors/mo' },
  { value: '200k+', label: '200,000+ visitors/mo' }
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
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <>
      <Helmet>
        <title>Design Partner Pilot Program | VictorShell 3D Commerce</title>
        <meta name="description" content="Apply for the VictorShell Design Partner Pilot Program. Receive a free 1-month commercial license for the full VictorShell 3D Configurator suite for your Shopify or WooCommerce store." />
      </Helmet>

      <Navbar />

      {/* Hero Section */}
      <section className="vs-hero-banner" style={{ borderBottom: 'none', paddingBottom: '3.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <span className="vs-badge vs-badge--cyan">
            COMMERCIAL LICENSE PROGRAM — 1 MONTH FREE FOR ALL
          </span>
        </div>
        <h1>
          Supercharge Your Storefront with{' '}
          <span style={{ background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            3D &amp; AR
          </span>{' '}
          — 100% Free
        </h1>
        <p className="vs-hero-lead" style={{ maxWidth: '750px', marginBottom: 0 }}>
          Open to <strong style={{ color: 'var(--accent-cyan)' }}>all e-commerce brands</strong>. Receive a <strong style={{ color: 'var(--accent-cyan)' }}>free 1-month commercial license</strong> for the full VictorShell 3D suite — including white-glove setup, a Pioneer Partner badge, co-branded case study PR, and a 20–30% lifetime renewal discount — in exchange for honest feedback and a store testimonial.
        </p>
      </section>

      {/* Perks Grid */}
      <section className="vs-section" style={{ paddingTop: '1rem' }}>
        <div className="vs-grid">
          {PILOT_PERKS.map((p, idx) => (
            <GlassCard key={idx}>
              <div className="vs-card-icon">{p.icon}</div>
              <h3 className="vs-card-title" style={{ fontSize: '1.2rem' }}>{p.title}</h3>
              <p className="vs-card-body">{p.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Application Form Section */}
      <section className="vs-section" style={{ maxWidth: '720px', paddingTop: '1rem', paddingBottom: '6rem' }}>
        <GlassCard featured>
          <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.75rem)', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem', textAlign: 'center', fontFamily: 'var(--font-display)' }}>
            Apply for Your Free 1-Month Commercial License
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', textAlign: 'center', marginBottom: '2rem' }}>
            Open to <strong style={{ color: 'var(--accent-cyan)' }}>all e-commerce brands</strong> selling physical products. Applications are reviewed within 24 hours.
          </p>

          {submitted ? (
            <Alert variant="success">
              <div style={{ textAlign: 'center', padding: '1rem' }}>
                <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.75rem' }}>🛍️</span>
                <h3 style={{ color: 'var(--accent-cyan)', fontSize: '1.35rem', marginBottom: '0.5rem' }}>Application Received!</h3>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Thank you for applying. Our technical team will review your store and issue your 1-month commercial license within 24 hours.</p>
              </div>
            </Alert>
          ) : (
            <form onSubmit={handleSubmit}>
              <Stack gap="md">
                <Input
                  label="Store or Brand Name *"
                  required
                  type="text"
                  value={formData.storeName}
                  onChange={e => setFormData({ ...formData, storeName: e.target.value })}
                  placeholder="Aura Athleticwear"
                />
                <Input
                  label="Work Email *"
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="founder@auraapparel.com"
                />
                <Input
                  label="Store URL *"
                  required
                  type="url"
                  value={formData.storeUrl}
                  onChange={e => setFormData({ ...formData, storeUrl: e.target.value })}
                  placeholder="https://aurastore.com"
                />
                <Select
                  label="Product Category"
                  options={CATEGORY_OPTIONS}
                  value={formData.productCategory}
                  onChange={e => setFormData({ ...formData, productCategory: e.target.value })}
                />
                <Select
                  label="Estimated Monthly Visitors"
                  options={TRAFFIC_OPTIONS}
                  value={formData.monthlyTraffic}
                  onChange={e => setFormData({ ...formData, monthlyTraffic: e.target.value })}
                />
                <Textarea
                  label="What 3D / AR feature do you need most?"
                  rows={3}
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Tell us about the 3D models or customizer features you want on your product pages..."
                />
                <Checkbox
                  checked={consent}
                  onChange={setConsent}
                  required
                  label={
                    <>
                      I agree to the{' '}
                      <Link to="/privacy" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', fontWeight: 600 }}>
                        Privacy Policy
                      </Link>{' '}
                      and consent to the processing of my personal data in accordance with the GDPR requirements.
                    </>
                  }
                />
                <Button type="submit" variant="primary" size="lg" fullWidth>
                  Apply for Free Pilot Access
                </Button>
              </Stack>
            </form>
          )}
        </GlassCard>
      </section>

      <Footer />
    </>
  );
};
