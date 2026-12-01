import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { GlassCard } from '../../components/ui';

// ── Data ────────────────────────────────────────────────────────────────────

const MARKET_STATS = [
  { value: '$47B', label: 'Global 3D Commerce Market by 2030', source: 'Grand View Research' },
  { value: '94%', label: 'Consumers more likely to buy with 3D/AR', source: 'Shopify Research' },
  { value: '40%', label: 'Reduction in product returns with 3D', source: 'Harvard Business Review' },
  { value: '10x', label: 'ROI compared to traditional photography', source: 'Industry Avg.' },
];

const COMPETITOR_TABLE = [
  { feature: 'Business Model', victorshell: 'SaaS Platform — subscribe & embed', others: 'Custom project / agency billing' },
  { feature: 'Products on One Platform', victorshell: '9 Modules (Viewer, Configurators, AR, MoCap...)', others: '1–2 per vendor' },
  { feature: 'Pricing', victorshell: 'From $49/mo, transparent public pricing', others: '$10K–$200K custom quote' },
  { feature: 'Integration Time', victorshell: '<30 minutes (Trikomi Widget & Headless API)', others: '6–18 months dev cycle' },
  { feature: 'Rendering Stack', victorshell: 'Three.js + WebGPU Renderer (modern, battle-tested)', others: 'Often legacy WebGL 1.0 pipelines' },
  { feature: 'Mobile Performance', victorshell: 'Optimised for 60 FPS on mobile', others: 'Often 15–25 FPS on budget devices' },
  { feature: 'Domain-Locked API Keys', victorshell: '✅ RS256 JWT, per-domain licensing', others: '❌ Basic token or none' },
  { feature: 'Edge Reliability', victorshell: 'Offline fail-safe (renders if licensing server is down)', others: 'Breaks 3D render on server timeout' },
  { feature: 'Free Trial', victorshell: '✅ 1-Month, no credit card', others: 'Demo call required' },
];

const WHY_ITEMS = [
  {
    number: '01',
    title: 'We Built a SaaS Platform — Not Just Another 3D Tool',
    body: 'Most 3D vendors sell you a bespoke project or a single-purpose tool. VictorShell is a full SaaS platform: multi-tenant billing, domain-locked API keys, a self-serve dashboard, and 9 distinct 3D products — all built on a modern Three.js + WebGPU rendering stack. The technology is industry-standard; the platform, product suite, and SaaS infrastructure around it is ours.',
    tag: 'PLATFORM THINKING',
  },
  {
    number: '02',
    title: 'Nine Products. One Platform. One API Key.',
    body: 'Competitors specialise in one thing — a box configurator here, a try-on app there. VictorShell delivers the entire immersive commerce stack under a single SaaS subscription. 3D Viewer, Jewelry Configurator, Sportswear Customiser, AR Try-On, 360° Virtual Tour, Face MoCap — all from one dashboard, one API, one bill.',
    tag: 'PLATFORM BREADTH',
  },
  {
    number: '03',
    title: 'Deploy in 30 Minutes, Not 6 Months',
    body: 'A typical custom 3D integration with a US or EU vendor takes 6–18 months and ₹40L–₹2Cr. VictorShell reduces this to minutes. Our Trikomi SDK provides both a drop-in Widget API for zero-code integration and a Headless API for completely custom frontend experiences. This is the difference between enterprise software and enterprise SaaS — and it\'s why our model scales in a way that custom agencies never can.',
    tag: 'TIME TO VALUE',
  },
  {
    number: '04',
    title: 'Enterprise Infrastructure, Accessible to All',
    body: 'Whether you\'re a global Fortune 500 retailer or a growing D2C brand, our multi-tenant SaaS architecture gives you the same enterprise-grade infrastructure. We replace expensive six-figure custom 3D projects with a predictable, transparent SaaS model that makes high-performance immersive commerce accessible to everyone.',
    tag: 'SCALABILITY',
  },
  {
    number: '05',
    title: 'Enterprise Security Without Enterprise Complexity',
    body: 'API keys in VictorShell are signed with RS256 JWT, domain-locked to your exact origin URL, and scoped per subscription tier. Your 3D models and configuration data cannot be embedded or stolen by a competitor. This level of cryptographic asset protection is absent from every open-source alternative and most paid vendors.',
    tag: 'SECURITY',
  },
  {
    number: '06',
    title: 'A Global Product, Priced for Global Scale',
    body: 'VictorShell serves brands across the US, EU, Middle East, and Southeast Asia — the same platform, the same API, the same price list. Because we operate as a SaaS company rather than a bespoke agency, there is no timezone tax, no travel cost, and no "enterprise negotiation" before you can start. You subscribe, generate an API key, and go live in the same session.',
    tag: 'GLOBAL REACH',
  },
];

const GLOBAL_IMPACT = [
  { icon: '🏭', title: 'Deep Tech R&D & AI', body: 'The WebGPU rendering engine, the multi-tenant SaaS architecture, and our proprietary local on-device AI foundational models — all designed and built by our engineering team.' },
  { icon: '💱', title: 'Global Digital Exports', body: 'Serving clients across the US, EU, Middle East, and Asia, VictorShell represents the new wave of deep-tech SaaS platforms scaling internationally.' },
  { icon: '🏪', title: 'Democratising 3D Commerce', body: 'Small brands anywhere in the world can now compete with international giants on product visualisation — at a fraction of the traditional cost.' },
  { icon: '🛡️', title: 'Disrupting Legacy Pricing', body: 'Replacing six-figure custom 3D projects with a predictable, transparent SaaS model that makes immersive commerce accessible to all.' },
  { icon: '🧑‍💻', title: 'World-Class Tech Talent', body: 'Our platform is powered by computer graphics engineers, WebGPU specialists, and SaaS architects pushing the boundaries of spatial computing on the web.' },
  { icon: '🌐', title: 'Powering Spatial Commerce', body: 'VictorShell is building the 3D commerce layer of the global digital economy — the infrastructure for the next generation of e-commerce.' },
];

// ── Component ───────────────────────────────────────────────────────────────

export const WhyVictorShell = () => {
  return (
    <>
      <Helmet>
        <title>Why VictorShell | India's WebGPU-First 3D Commerce Platform</title>
        <meta name="description" content="Why VictorShell wins: proprietary WebGPU engine, 9 products on one platform, 30-minute integration, India-built, and a ₹500Cr import substitution opportunity." />
      </Helmet>

      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="vs-hero-banner">
        <p className="vs-eyebrow vs-eyebrow--pink" style={{ marginBottom: '1.5rem' }}>
          The Case for VictorShell
        </p>
        <h1 style={{ maxWidth: '900px' }}>
          Why the World's Brands<br />
          <span style={{ background: 'linear-gradient(90deg, var(--accent-pink), var(--accent-purple), var(--accent-blue))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Choose VictorShell
          </span>
        </h1>
        <p className="vs-hero-lead" style={{ maxWidth: '620px' }}>
          A proprietary WebGPU engine. Nine immersive products. Thirty-minute integration. Built in India for the world. This is what genuine platform thinking looks like.
        </p>
        <div className="vs-row vs-row--center">
          <Link to="/register" className="cta-button primary large">
            Start Free Trial
          </Link>
          <Link to="/contact" className="cta-button secondary large">
            Talk to Sales
          </Link>
        </div>
      </section>

      {/* ── Market Stats ─────────────────────────────────────────────── */}
      <section className="vs-section-band">
        <div className="vs-section-band-inner">
          <p className="vs-eyebrow vs-eyebrow--center" style={{ marginBottom: '3rem' }}>
            Market Context
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1.5rem' }}>
            {MARKET_STATS.map(s => (
              <GlassCard key={s.label} style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', background: 'linear-gradient(135deg, var(--accent-pink), var(--accent-purple))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
                  {s.value}
                </div>
                <p style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem', lineHeight: 1.4 }}>{s.label}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', margin: 0 }}>{s.source}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6 Reasons ────────────────────────────────────────────────── */}
      <section className="vs-section" style={{ maxWidth: '1000px' }}>
        <p className="vs-eyebrow">Six Reasons</p>
        <h2 className="vs-section-title" style={{ marginBottom: '3rem' }}>
          The VictorShell Advantage
        </h2>
        <div>
          {WHY_ITEMS.map((item) => (
            <div key={item.number} className="vs-reason-row">
              <div className="vs-reason-num">{item.number}</div>
              <div>
                <span className="vs-tag-pill">{item.tag}</span>
                <h3 className="vs-card-title" style={{ fontSize: '1.25rem' }}>{item.title}</h3>
                <p className="vs-card-body" style={{ lineHeight: 1.85, fontSize: '0.95rem', margin: 0 }}>
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Competitor Comparison ─────────────────────────────────────── */}
      <section className="vs-section-band">
        <div className="vs-section-band-inner" style={{ maxWidth: '1100px' }}>
          <p className="vs-eyebrow vs-eyebrow--center">Competitive Landscape</p>
          <h2 className="vs-section-title vs-section-title--center">
            VictorShell vs. The Market
          </h2>
          <div className="vs-comparison-wrap">
            <table className="vs-comparison-table">
              <thead>
                <tr>
                  <th>FEATURE</th>
                  <th className="vs-comparison-table__hl">VICTORSHELL</th>
                  <th>TYPICAL ALTERNATIVES</th>
                </tr>
              </thead>
              <tbody>
                {COMPETITOR_TABLE.map((row) => (
                  <tr key={row.feature}>
                    <td className="vs-comparison-table__feature">{row.feature}</td>
                    <td className="vs-comparison-table__hl">{row.victorshell}</td>
                    <td>{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Global Impact ─────────────────────────────────────────────── */}
      <section className="vs-section">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '3rem', alignItems: 'start' }}>
          <div>
            <p className="vs-eyebrow" style={{ color: 'var(--status-warning-text)' }}>
              🌍 Global Vision
            </p>
            <h2 className="vs-section-title">
              Engineering Excellence.<br />Global Scale.
            </h2>
            <p className="vs-solution-desc" style={{ marginBottom: '1rem' }}>
              We compete on pure technology and product excellence. Our mission is to build the world's most powerful, accessible 3D commerce infrastructure and deliver it seamlessly to brands across the globe — from independent boutiques to multinational retailers.
            </p>
            <p className="vs-solution-desc" style={{ marginBottom: 0 }}>
              By focusing on deep-tech R&amp;D rather than agency services, we provide the tools that enable every brand to show, not just tell.
            </p>
          </div>
          <div className="vs-impact-grid">
            {GLOBAL_IMPACT.map(item => (
              <GlassCard key={item.title} style={{ padding: '1.5rem' }}>
                <div className="vs-card-icon--sm">{item.icon}</div>
                <h4 className="vs-card-title" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>{item.title}</h4>
                <p className="vs-card-body" style={{ fontSize: '0.82rem', lineHeight: 1.65, margin: 0 }}>{item.body}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────── */}
      <section className="vs-section-band" style={{ borderBottom: 'none', textAlign: 'center', background: 'radial-gradient(ellipse at 50% 100%, var(--accent-bg-subtle) 0%, transparent 70%)' }}>
        <div className="vs-section--narrow" style={{ margin: '0 auto' }}>
          <h2 className="vs-section-title">
            The Question Isn't <em>Why</em> VictorShell.
          </h2>
          <p className="vs-solution-desc" style={{ maxWidth: '540px', margin: '0 auto 2.5rem' }}>
            The question is how much longer you can afford to let your competitors impress customers with 3D while you show them flat images.
          </p>
          <div className="vs-row vs-row--center">
            <Link to="/register" className="cta-button primary large">
              Start Free — No Card Required
            </Link>
            <Link to="/about-us" className="cta-button secondary large">
              Our Story →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};
