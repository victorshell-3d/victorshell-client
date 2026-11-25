import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Footer } from '../../components/layout/Footer';
import { Cpu, Battery, Code2, Globe, Cuboid, Zap } from 'lucide-react';

// ── Data ────────────────────────────────────────────────────────────────────

const CAPABILITIES = [
  {
    icon: <Zap size={32} color="var(--accent-pink, #ec4899)" />,
    title: 'Next-Gen WebGPU Architecture',
    subtitle: 'Beyond Legacy WebGL',
    body: 'Most 3D configurators are constrained by aging WebGL 2.0 architectures. The Trikomi Engine is built on the next-generation Three.js Shading Language (TSL) node system. This allows our platform to execute natively on ultra-fast WebGPU, unlocking compute shaders and drastically lowering CPU overhead, while automatically falling back to WebGL for older mobile browsers.',
  },
  {
    icon: <Cuboid size={32} color="#8b5cf6" />,
    title: 'Client-Side Ray Tracing',
    subtitle: 'Zero Cloud Rendering Costs',
    body: 'Photorealistic jewelry configurators traditionally require merchants to pay massive fees for heavy cloud-rendering server farms. Trikomi handles true physics-based internal dispersion, refraction, and ray-bouncing entirely on the customer’s local device in real-time. Hollywood-level realism at zero server cost.',
  },
  {
    icon: <Battery size={32} color="#10b981" />,
    title: 'Eco-Friendly Battery Saver',
    subtitle: 'Smart On-Demand Rendering',
    body: 'E-commerce sites lose conversions when heavy 3D viewers drain phone batteries or make laptop fans spin loudly. Our intelligent engine sleeps the GPU the millisecond the scene is static and wakes it instantly during animations or user interactions. A highly merchant-friendly feature that guarantees longer, cooler session times.',
  },
  {
    icon: <Globe size={32} color="#3b82f6" />,
    title: 'Multi-Tenant Domain Flexibility',
    subtitle: 'Fair, Global Licensing',
    body: 'SaaS competitors often nickel-and-dime merchants by locking API keys to specific subdomains (e.g., forcing them to buy a new seat for staging). Trikomi validates licenses at the primary root domain level. Merchants have total freedom to deploy viewers across staging, multiple subdomains, and regional TLDs simultaneously, all under a single license.',
  },
  {
    icon: <Code2 size={32} color="#f59e0b" />,
    title: 'Headless SDK Integration',
    subtitle: 'No Restrictive Iframes',
    body: 'Competitors force merchants to embed restrictive <iframe> tags that clash with brand identity. Trikomi offers a true headless monorepo SDK. By exposing MobX reactive states, your developers can build totally custom React, Vue, or Vanilla HTML interfaces flawlessly on top of the 3D engine. It molds exactly to your brand.',
  },
  {
    icon: <Cpu size={32} color="#ef4444" />,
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

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section style={{
        padding: '9rem 5% 6rem',
        textAlign: 'center',
        borderBottom: '1px solid var(--glass-border)',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.15) 0%, rgba(236,72,153,0.08) 40%, transparent 70%)',
      }}>
        <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--accent-purple, #8b5cf6)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          The Trikomi Engine
        </p>
        <h1 style={{
          fontSize: 'clamp(2.8rem, 7vw, 5rem)',
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800,
          lineHeight: 1.05,
          maxWidth: '900px',
          margin: '0 auto 2rem',
          background: 'linear-gradient(135deg, #fff 0%, #a1a1aa 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Enterprise Capabilities.<br/>
          <span style={{ color: 'var(--text-main)', WebkitTextFillColor: 'initial', background: 'none' }}>
            Zero Compromises.
          </span>
        </h1>
        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: 'var(--text-secondary)',
          maxWidth: '700px',
          margin: '0 auto 3rem',
          lineHeight: 1.6,
        }}>
          We didn't just build another 3D viewer. We engineered a robust, high-performance spatial computing stack designed for modern e-commerce. Discover why industry leaders choose the Trikomi engine.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{
            background: 'var(--accent-purple, #8b5cf6)',
            color: '#fff',
            padding: '1rem 2rem',
            borderRadius: '50px',
            textDecoration: 'none',
            fontWeight: 600,
            transition: 'all 0.2s',
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Speak to Engineering
          </Link>
          <Link to="/pilot" style={{
            background: 'transparent',
            color: 'var(--text-main)',
            border: '1px solid var(--glass-border)',
            padding: '1rem 2rem',
            borderRadius: '50px',
            textDecoration: 'none',
            fontWeight: 600,
            transition: 'all 0.2s',
          }}
          onMouseOver={(e) => e.currentTarget.style.background = 'var(--glass-bg)'}
          onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
          >
            Join Pilot Program
          </Link>
        </div>
      </section>

      {/* ── Capabilities Grid ────────────────────────────────────────── */}
      <section style={{ padding: '6rem 5%', background: 'var(--bg-main)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '2rem',
          }}>
            {CAPABILITIES.map((cap, idx) => (
              <div key={idx} style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: '16px',
                padding: '2.5rem',
                transition: 'transform 0.3s ease, border-color 0.3s ease',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'var(--glass-border)';
              }}
              >
                <div style={{ marginBottom: '1.5rem', background: 'rgba(255,255,255,0.03)', width: '64px', height: '64px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {cap.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                  {cap.title}
                </h3>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1.25rem', fontFamily: "'Space Mono', monospace" }}>
                  {cap.subtitle}
                </h4>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>
                  {cap.body}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};
