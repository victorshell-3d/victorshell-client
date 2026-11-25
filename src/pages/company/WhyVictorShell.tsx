import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Footer } from '../../components/layout/Footer';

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

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section style={{
        padding: '9rem 5% 6rem',
        textAlign: 'center',
        borderBottom: '1px solid var(--glass-border)',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(236,72,153,0.1) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)',
      }}>
        <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--accent-pink, #ec4899)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          The Case for VictorShell
        </p>
        <h1 style={{
          fontSize: 'clamp(2.8rem, 7vw, 5rem)',
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800,
          lineHeight: 1.05,
          maxWidth: '900px',
          margin: '0 auto 1.5rem',
          color: 'var(--text-main)',
        }}>
          Why the World's Brands<br />
          <span style={{ background: 'linear-gradient(90deg, #ec4899, #8b5cf6, #3b82f6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Choose VictorShell
          </span>
        </h1>
        <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', maxWidth: '620px', margin: '0 auto 3rem', lineHeight: 1.8 }}>
          A proprietary WebGPU engine. Nine immersive products. Thirty-minute integration. Built in India for the world. This is what genuine platform thinking looks like.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/register" style={{ padding: '14px 32px', borderRadius: '8px', background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: 'white', textDecoration: 'none', fontWeight: 700, fontFamily: "'Space Mono', monospace", fontSize: '0.85rem' }}>
            Start Free Trial
          </Link>
          <Link to="/contact" style={{ padding: '14px 32px', borderRadius: '8px', border: '1px solid var(--glass-border)', color: 'var(--text-main)', textDecoration: 'none', fontWeight: 700, fontFamily: "'Space Mono', monospace", fontSize: '0.85rem' }}>
            Talk to Sales
          </Link>
        </div>
      </section>

      {/* ── Market Stats ─────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 5%', background: 'rgba(255,255,255,0.01)', borderBottom: '1px solid var(--glass-border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'center', marginBottom: '3rem' }}>
            Market Context
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {MARKET_STATS.map(s => (
              <div key={s.label} style={{
                background: 'var(--card-bg, rgba(255,255,255,0.03))',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '2rem',
                textAlign: 'center',
              }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
                  {s.value}
                </div>
                <p style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem', lineHeight: 1.4 }}>{s.label}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', fontFamily: "'Space Mono', monospace" }}>{s.source}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6 Reasons ────────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 5%' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '1rem' }}>
            Six Reasons
          </p>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, color: 'var(--text-main)', marginBottom: '4rem', lineHeight: 1.2 }}>
            The VictorShell Advantage
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {WHY_ITEMS.map((item, i) => (
              <div key={item.number} style={{
                display: 'grid',
                gridTemplateColumns: '80px 1fr',
                gap: '2rem',
                padding: '2.5rem 0',
                borderBottom: i < WHY_ITEMS.length - 1 ? '1px solid var(--glass-border)' : 'none',
                alignItems: 'start',
              }}>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '2rem', fontWeight: 800, color: 'rgba(255,255,255,0.08)', lineHeight: 1 }}>
                  {item.number}
                </div>
                <div>
                  <span style={{
                    display: 'inline-block',
                    fontSize: '0.6rem',
                    fontFamily: "'Space Mono', monospace",
                    fontWeight: 700,
                    letterSpacing: '2px',
                    color: '#ec4899',
                    border: '1px solid rgba(236,72,153,0.3)',
                    padding: '2px 10px',
                    borderRadius: '999px',
                    marginBottom: '0.75rem',
                  }}>
                    {item.tag}
                  </span>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem', fontFamily: "'Space Grotesk', sans-serif" }}>
                    {item.title}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, fontSize: '0.95rem' }}>
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Competitor Comparison ─────────────────────────────────────── */}
      <section style={{ padding: '5rem 5%', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'center', marginBottom: '1rem' }}>
            Competitive Landscape
          </p>
          <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, color: 'var(--text-main)', marginBottom: '3rem' }}>
            VictorShell vs. The Market
          </h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: "'Inter', sans-serif", fontSize: '0.9rem' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', padding: '1rem 1.25rem', color: 'var(--text-muted)', fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', letterSpacing: '2px', borderBottom: '1px solid var(--glass-border)', fontWeight: 600 }}>FEATURE</th>
                  <th style={{ textAlign: 'left', padding: '1rem 1.25rem', background: 'rgba(236,72,153,0.08)', borderRadius: '8px 8px 0 0', color: '#ec4899', fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', letterSpacing: '2px', borderBottom: '1px solid rgba(236,72,153,0.3)', fontWeight: 700 }}>VICTORSHELL</th>
                  <th style={{ textAlign: 'left', padding: '1rem 1.25rem', color: 'var(--text-muted)', fontFamily: "'Space Mono', monospace", fontSize: '0.7rem', letterSpacing: '2px', borderBottom: '1px solid var(--glass-border)', fontWeight: 600 }}>TYPICAL ALTERNATIVES</th>
                </tr>
              </thead>
              <tbody>
                {COMPETITOR_TABLE.map((row, i) => (
                  <tr key={row.feature} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.015)' }}>
                    <td style={{ padding: '1rem 1.25rem', color: 'var(--text-secondary)', borderBottom: '1px solid rgba(255,255,255,0.04)', fontWeight: 500 }}>{row.feature}</td>
                    <td style={{ padding: '1rem 1.25rem', color: 'var(--text-main)', borderBottom: '1px solid rgba(255,255,255,0.04)', background: 'rgba(236,72,153,0.04)', fontWeight: 600 }}>{row.victorshell}</td>
                    <td style={{ padding: '1rem 1.25rem', color: 'var(--text-muted)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Global Impact ─────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 5%' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start', marginBottom: '4rem' }}>
            <div>
              <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: '#f59e0b', textTransform: 'uppercase', marginBottom: '1rem' }}>
                🌍 Global Vision
              </p>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.2, marginBottom: '1.5rem' }}>
                Engineering Excellence.<br />Global Scale.
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '1rem' }}>
                We compete on pure technology and product excellence. Our mission is to build the world's most powerful, accessible 3D commerce infrastructure and deliver it seamlessly to brands across the globe — from independent boutiques to multinational retailers.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9 }}>
                By focusing on deep-tech R&D rather than agency services, we provide the tools that enable every brand to show, not just tell.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {GLOBAL_IMPACT.map(item => (
                <div key={item.title} style={{
                  background: 'var(--card-bg, rgba(255,255,255,0.03))',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem', fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────── */}
      <section style={{
        padding: '6rem 5%',
        textAlign: 'center',
        borderTop: '1px solid var(--glass-border)',
        background: 'radial-gradient(ellipse at 50% 100%, rgba(139,92,246,0.1) 0%, transparent 70%)',
      }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, color: 'var(--text-main)', marginBottom: '1rem' }}>
          The Question Isn't <em>Why</em> VictorShell.
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '540px', margin: '0 auto 3rem', lineHeight: 1.8 }}>
          The question is how much longer you can afford to let your competitors impress customers with 3D while you show them flat images.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/register" style={{ padding: '14px 32px', borderRadius: '8px', background: 'linear-gradient(135deg, #ec4899, #8b5cf6)', color: 'white', textDecoration: 'none', fontWeight: 700, fontFamily: "'Space Mono', monospace", fontSize: '0.85rem' }}>
            Start Free — No Card Required
          </Link>
          <Link to="/about-us" style={{ padding: '14px 32px', borderRadius: '8px', border: '1px solid var(--glass-border)', color: 'var(--text-main)', textDecoration: 'none', fontWeight: 700, fontFamily: "'Space Mono', monospace", fontSize: '0.85rem' }}>
            Our Story →
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};
