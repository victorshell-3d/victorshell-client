import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Alert, Badge, Button, Checkbox, GlassCard, Input, Select, Stack, Textarea } from '../../components/ui';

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

const PLATFORM_OPTIONS = [
  { value: 'Shopify', label: 'Shopify & Liquid Templates' },
  { value: 'WooCommerce', label: 'WooCommerce & WordPress' },
  { value: 'CustomReact', label: 'Custom React / Next.js Headless' },
  { value: '3DArtist', label: '3D Modeling & Asset Creation' }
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
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <>
      <Helmet>
        <title>Certified Partner Program | VictorShell 3D Platform</title>
        <meta name="description" content="Join the VictorShell Certified 3D Partner Program for Shopify agencies, WooCommerce developers, and 3D studios. Receive client implementation leads and enterprise SDK access." />
      </Helmet>

      <Navbar />

      {/* Hero Section */}
      <section className="vs-hero-banner" style={{ borderBottom: 'none', paddingBottom: '3.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <Badge variant="accent">AGENCY &amp; DEVELOPER PARTNER NETWORK</Badge>
        </div>
        <h1>
          Build the Future of{' '}
          <span style={{ background: 'linear-gradient(135deg, var(--accent-1), var(--accent-cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            3D Commerce
          </span>{' '}
          with VictorShell
        </h1>
        <p className="vs-hero-lead" style={{ maxWidth: '750px', marginBottom: 0 }}>
          Join our global network of Shopify developers, e-commerce agencies, and digital consultants. Earn a <strong style={{ color: 'var(--accent-1)' }}>20% recurring commission</strong> on every client referral, offer state-of-the-art 3D product configurators and WebAR try-on solutions, and white-label our rendering engine as your own in-house 3D capability.
        </p>
      </section>

      {/* Benefits Grid */}
      <section className="vs-section" style={{ paddingTop: '1rem' }}>
        <div className="vs-grid">
          {PARTNER_BENEFITS.map((b, idx) => (
            <GlassCard key={idx}>
              <div className="vs-card-icon">{b.icon}</div>
              <h3 className="vs-card-title" style={{ fontSize: '1.2rem' }}>{b.title}</h3>
              <p className="vs-card-body">{b.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Application Form Section */}
      <section className="vs-section" style={{ maxWidth: '720px', paddingTop: '1rem', paddingBottom: '6rem' }}>
        <GlassCard featured>
          <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 1.75rem)', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem', textAlign: 'center', fontFamily: 'var(--font-display)' }}>
            Apply to Become a Certified Partner
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', textAlign: 'center', marginBottom: '2rem' }}>
            Fill out the application below. Our team reviews submissions within 24 hours.
          </p>

          {submitted ? (
            <Alert variant="success">
              <div style={{ textAlign: 'center', padding: '1rem' }}>
                <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '0.75rem' }}>🎉</span>
                <h3 style={{ color: 'var(--status-success-text)', fontSize: '1.35rem', marginBottom: '0.5rem' }}>Application Submitted!</h3>
                <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Thank you for applying. A VictorShell partner manager will reach out via email within 24 hours.</p>
              </div>
            </Alert>
          ) : (
            <form onSubmit={handleSubmit}>
              <Stack gap="md">
                <Input
                  label="Full Name *"
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                />
                <Input
                  label="Work Email *"
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@agency.com"
                />
                <Input
                  label="Agency or Freelance Name *"
                  required
                  type="text"
                  value={formData.agencyName}
                  onChange={e => setFormData({ ...formData, agencyName: e.target.value })}
                  placeholder="Apex Digital Studio"
                />
                <Input
                  label="Portfolio or Website URL"
                  type="url"
                  value={formData.website}
                  onChange={e => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://agency.com"
                />
                <Select
                  label="Primary Platform Specialization"
                  options={PLATFORM_OPTIONS}
                  value={formData.platform}
                  onChange={e => setFormData({ ...formData, platform: e.target.value })}
                />
                <Textarea
                  label="Additional Details"
                  rows={3}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your experience building 3D or e-commerce stores..."
                />
                <Checkbox
                  checked={consent}
                  onChange={setConsent}
                  required
                  label={
                    <>
                      I agree to the{' '}
                      <Link to="/privacy" style={{ color: 'var(--accent-1)', textDecoration: 'none', fontWeight: 600 }}>
                        Privacy Policy
                      </Link>{' '}
                      and consent to the processing of my personal data in accordance with the GDPR requirements.
                    </>
                  }
                />
                <Button type="submit" variant="primary" size="lg" fullWidth>
                  Submit Partner Application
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
