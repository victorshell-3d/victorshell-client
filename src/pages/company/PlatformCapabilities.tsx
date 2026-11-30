import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { GlassCard, PageContainer } from '../../components/ui';
import { Cpu, Battery, Code2, Globe, Cuboid, Zap } from 'lucide-react';

// ── Data ────────────────────────────────────────────────────────────────────

const CAPABILITIES = [
  {
    icon: <Zap size={32} color="var(--accent-pink)" />,
    title: 'Next-Gen WebGPU Architecture',
    subtitle: 'Beyond Legacy WebGL',
    body: 'Most 3D configurators are constrained by aging WebGL 2.0 architectures. The Trikomi Engine is built on the next-generation Three.js Shading Language (TSL) node system. This allows our platform to execute natively on ultra-fast WebGPU, unlocking compute shaders and drastically lowering CPU overhead, while automatically falling back to WebGL for older mobile browsers.',
  },
  {
    icon: <Cuboid size={32} color="var(--accent-purple)" />,
    title: 'Client-Side Ray Tracing',
    subtitle: 'Zero Cloud Rendering Costs',
    body: 'Photorealistic jewelry configurators traditionally require merchants to pay massive fees for heavy cloud-rendering server farms. Trikomi handles true physics-based internal dispersion, refraction, and ray-bouncing entirely on the customer’s local device in real-time. Hollywood-level realism at zero server cost.',
  },
  {
    icon: <Battery size={32} color="var(--status-success)" />,
    title: 'Eco-Friendly Battery Saver',
    subtitle: 'Smart On-Demand Rendering',
    body: 'E-commerce sites lose conversions when heavy 3D viewers drain phone batteries or make laptop fans spin loudly. Our intelligent engine sleeps the GPU the millisecond the scene is static and wakes it instantly during animations or user interactions. A highly merchant-friendly feature that guarantees longer, cooler session times.',
  },
  {
    icon: <Globe size={32} color="var(--accent-blue)" />,
    title: 'Multi-Tenant Domain Flexibility',
    subtitle: 'Fair, Global Licensing',
    body: 'SaaS competitors often nickel-and-dime merchants by locking API keys to specific subdomains (e.g., forcing them to buy a new seat for staging). Trikomi validates licenses at the primary root domain level. Merchants have total freedom to deploy viewers across staging, multiple subdomains, and regional TLDs simultaneously, all under a single license.',
  },
  {
    icon: <Code2 size={32} color="var(--status-warning)" />,
    title: 'Headless SDK Integration',
    subtitle: 'No Restrictive Iframes',
    body: 'Competitors force merchants to embed restrictive <iframe> tags that clash with brand identity. Trikomi offers a true headless monorepo SDK. By exposing MobX reactive states, your developers can build totally custom React, Vue, or Vanilla HTML interfaces flawlessly on top of the 3D engine. It molds exactly to your brand.',
  },
  {
    icon: <Cpu size={32} color="var(--status-error)" />,
    title: 'Decentralized Offline Export',
    subtitle: 'OPFS Caching & Standalone Bundles',
    body: '360° virtual tours require hosting gigabytes of panoramic images, resulting in huge AWS bills. Trikomi utilizes the browser\'s Origin Private File System (OPFS) to cache heavy assets locally. Furthermore, our SDK can export self-contained .zip bundles, allowing merchants to host premium, authenticated 3D tours completely offline or on simple static hosting.',
  },
];

// ── Component ───────────────────────────────────────────────────────────────

export const PlatformCapabilities = () => {
  return (
    <>
      <Helmet>
        <title>Core Capabilities | Trikomi Enterprise Engine</title>
        <meta name="description" content="Discover the Trikomi Engine: WebGPU architecture, client-side ray tracing, smart battery saving, and headless SDK integrations." />
      </Helmet>

      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="vs-hero-banner">
        <p className="vs-eyebrow vs-eyebrow--purple" style={{ marginBottom: '1.5rem' }}>
          The Trikomi Engine
        </p>
        <h1 style={{ maxWidth: '900px' }}>
          <span className="gradient-text">Enterprise Capabilities.</span>
          <br />
          <span className="vs-gradient-text">Zero Compromises.</span>
        </h1>
        <p className="vs-hero-lead" style={{ maxWidth: '700px' }}>
          We didn't just build another 3D viewer. We engineered a robust, high-performance spatial computing stack designed for modern e-commerce. Discover why industry leaders choose the Trikomi engine.
        </p>
        <div className="vs-row vs-row--center">
          <Link to="/contact" className="cta-button primary large">
            Speak to Engineering
          </Link>
          <Link to="/pilot" className="cta-button secondary large">
            Join Pilot Program
          </Link>
        </div>
      </section>

      {/* ── Capabilities Grid ────────────────────────────────────────── */}
      <PageContainer size="lg">
        <div className="vs-grid">
          {CAPABILITIES.map((cap, idx) => (
            <GlassCard key={idx}>
              <div className="vs-icon-box">{cap.icon}</div>
              <h3 className="vs-card-title" style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>{cap.title}</h3>
              <h4 style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem', fontFamily: 'var(--font-mono)' }}>
                {cap.subtitle}
              </h4>
              <p className="vs-card-body" style={{ lineHeight: 1.65, fontSize: '0.95rem', margin: 0 }}>
                {cap.body}
              </p>
            </GlassCard>
          ))}
        </div>
      </PageContainer>

      <Footer />
    </>
  );
};
