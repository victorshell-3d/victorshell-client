import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Footer } from '../../components/layout/Footer';
import { Link } from 'react-router-dom';

const PILLARS = [
  {
    icon: '⚡',
    title: 'Three.js + WebGPU Rendering Stack',
    desc: 'Built on Three.js with a WebGPU-first renderer and WebGL 2.0 fallback — the most modern, battle-tested combination in web 3D. We chose proven open-source foundations and focused our engineering effort on the SaaS platform, product suite, and custom shaders on top of it.',
  },
  {
    icon: '🏗️',
    title: 'Multi-Tenant SaaS Architecture',
    desc: 'Built to handle millions of concurrent spatial API requests. Each tenant gets isolated compute, guaranteed uptime, and auto-scaling infrastructure.',
  },
  {
    icon: '🔗',
    title: 'Platform Agnostic by Design',
    desc: 'The Trikomi SDK provides both a drop-in Widget API and a completely customizable Headless API. It integrates with Shopify, WooCommerce, Magento, or any custom stack in under 30 minutes.',
  },
  {
    icon: '🔐',
    title: 'Cryptographic License Engine & Offline Fail-Safe',
    desc: 'JWT-based API keys are domain-locked and signed with RS256. Designed for edge reliability, the Trikomi SDK includes a zero-dependency offline fail-safe—if our licensing servers are ever unreachable, your 3D experiences will continue to render flawlessly for your customers.',
  },
  {
    icon: '🌍',
    title: 'Built for the World',
    desc: 'Proudly built by a deep-tech engineering team, serving global enterprise clients. Our platform is designed for international scale from day one.',
  },
  {
    icon: '🎮',
    title: 'Full-Spectrum 3D Expertise',
    desc: 'From product configurators and virtual try-ons to AR experiences, 360° virtual tours, motion capture, and bespoke interactive 3D apps — we build the full spectrum of immersive web experiences.',
  },
];

const VALUES = [
  { label: 'Founded', value: '2024' },
  { label: 'Products', value: '9+' },
  { label: 'Renderer', value: 'WebGPU' },
  { label: 'Team', value: 'India' },
];

export const AboutUs = () => {
  return (
    <>
      <Helmet>
        <title>About Us | VictorShell — The Global Web3D SaaS Platform</title>
        <meta
          name="description"
          content="VictorShell is the leading Web3D SaaS Platform. Learn about our mission to democratize high-performance 3D experiences for global e-commerce brands."
        />
      </Helmet>

      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section style={{
        paddingTop: '9rem',
        paddingBottom: '5rem',
        padding: '9rem 5% 5rem',
        textAlign: 'center',
        borderBottom: '1px solid var(--glass-border)',
        background: 'radial-gradient(ellipse at 50% 0%, rgba(139,92,246,0.12) 0%, transparent 70%)',
      }}>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 800,
          lineHeight: 1.1,
          color: 'var(--text-main)',
          marginBottom: '1.5rem',
          maxWidth: '800px',
          margin: '0 auto 1.5rem',
        }}>
          We Are Building The Global<br />
          <span style={{ background: 'linear-gradient(90deg, #ec4899, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Web3D SaaS Platform
          </span>
        </h1>
        <p style={{
          fontSize: '1.15rem',
          color: 'var(--text-secondary)',
          maxWidth: '640px',
          margin: '0 auto 3rem',
          lineHeight: 1.8,
        }}>
          VictorShell is a deep-tech product company building the infrastructure layer for immersive 3D commerce — from product configurators and virtual try-ons to AR experiences, motion capture, and fully custom interactive 3D applications, all served through a browser API.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
          {VALUES.map(v => (
            <div key={v.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '1.8rem',
                fontWeight: 800,
                fontFamily: "'Space Grotesk', sans-serif",
                color: 'var(--text-main)',
              }}>{v.value}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: "'Space Mono', monospace", letterSpacing: '1px', marginTop: '4px' }}>
                {v.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Mission ─────────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 5%', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--accent-cyan, #00f2fe)', marginBottom: '1rem', textTransform: 'uppercase' }}>
              Our Mission
            </p>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, lineHeight: 1.2, color: 'var(--text-main)', marginBottom: '1.5rem' }}>
              Democratising High-Performance 3D for Every Brand
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '1.2rem' }}>
              Traditional 3D product viewers require heavy app downloads, suffer from poor frame rates on mobile, and demand six-figure custom development budgets. We set out to solve this at the infrastructure level.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9 }}>
              VictorShell is the API-first Web3D platform that lets any brand — from indie DTC to Fortune 500 retail — deploy photorealistic, interactive 3D configurators and immersive web experiences in hours, not months.
            </p>
          </div>
          <div style={{
            background: 'var(--card-bg, rgba(255,255,255,0.03))',
            border: '1px solid var(--glass-border)',
            borderRadius: '16px',
            padding: '2.5rem',
          }}>
            <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--accent-purple, #8b5cf6)', marginBottom: '1rem', textTransform: 'uppercase' }}>
              The Problem We Solve
            </p>
            {[
              ['❌ Before VictorShell', 'var(--text-muted)'],
              ['6–18 months of custom dev', 'var(--text-secondary)'],
              ['$50,000–$500,000 in project costs', 'var(--text-secondary)'],
              ['Clunky WebAR apps with poor UX', 'var(--text-secondary)'],
              ['Vendor lock-in & platform dependency', 'var(--text-secondary)'],
            ].map(([text, color], i) => (
              <p key={i} style={{ color: color as string, lineHeight: 1.7, fontWeight: i === 0 ? 700 : 400, marginBottom: '0.5rem' }}>
                {text as string}
              </p>
            ))}
            <div style={{ height: '1px', background: 'var(--glass-border)', margin: '1.5rem 0' }} />
            {[
              ['✅ With VictorShell', 'var(--text-main)'],
              ['Deploy in under 30 minutes', 'var(--text-secondary)'],
              ['Subscription-based pricing from $49/mo', 'var(--text-secondary)'],
              ['60 FPS WebGL, zero plugins', 'var(--text-secondary)'],
              ['API-first, platform agnostic', 'var(--text-secondary)'],
            ].map(([text, color], i) => (
              <p key={i} style={{ color: color as string, lineHeight: 1.7, fontWeight: i === 0 ? 700 : 400, marginBottom: '0.5rem' }}>
                {text as string}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tech Pillars ─────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 5%', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--accent-blue, #0071e3)', marginBottom: '1rem', textTransform: 'uppercase', textAlign: 'center' }}>
            Technology
          </p>
          <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, color: 'var(--text-main)', marginBottom: '3.5rem' }}>
            Six Engineering Pillars
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {PILLARS.map(p => (
              <div key={p.title} style={{
                background: 'var(--card-bg, rgba(255,255,255,0.03))',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '2rem',
                transition: 'border-color 0.2s',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{p.icon}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.75rem', fontFamily: "'Space Grotesk', sans-serif" }}>
                  {p.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Roadmap ────────────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 5%', maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          <div>
            <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--accent-pink, #ec4899)', marginBottom: '1rem', textTransform: 'uppercase' }}>
              The Roadmap
            </p>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, lineHeight: 1.2, color: 'var(--text-main)', marginBottom: '1.5rem' }}>
              Pioneering the Next Era of Spatial Commerce
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9 }}>
              While our current Trikomi SDK powers individual product experiences, our engineering team is actively building the infrastructure for fully immersive, multi-user environments and generative 3D workflows.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
            <div style={{
              background: 'var(--card-bg, rgba(255,255,255,0.03))',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '1.5rem',
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>🏛️</div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem', fontFamily: "'Space Grotesk', sans-serif" }}>3D Virtual Exhibitions (In Development)</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Moving beyond single-product configurators, we are building large-scale, multiplayer virtual showrooms. Brands will be able to host global trade shows, virtual flagship stores, and immersive brand activations directly in the browser using WebGPU — no app required.
              </p>
            </div>
            <div style={{
              background: 'var(--card-bg, rgba(255,255,255,0.03))',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '1.5rem',
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>🧠</div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem', fontFamily: "'Space Grotesk', sans-serif" }}>Local On-Device AI (In Development)</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                We are pioneering edge-based AI for 3D commerce. Our goal is to run a fully offline, intelligent spatial assistant—like your own personal Jarvis—directly on mid-range mobile devices without requiring cloud compute. By leveraging WebGPU and WebNN, our proprietary AI will run locally, ensuring zero latency and absolute privacy.
              </p>
            </div>
            <div style={{
              background: 'var(--card-bg, rgba(255,255,255,0.03))',
              border: '1px solid var(--glass-border)',
              borderRadius: '12px',
              padding: '1.5rem',
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>🎲</div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.5rem', fontFamily: "'Space Grotesk', sans-serif" }}>AI-Driven Educational Web3D Games</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                We are redirecting screen time into skill-building by developing interactive 3D learning environments for children. Powered by our on-device AI, these educational modules adapt to a child's pace. Additionally, we are reviving ancient knowledge games—such as Vaikuntapali (Snakes & Ladders / Paramapada Sopanam)—into immersive, intelligent 3D formats to seamlessly blend traditional wisdom with modern spatial computing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section style={{ padding: '5rem 5%', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: '0.7rem', fontFamily: "'Space Mono', monospace", letterSpacing: '3px', color: 'var(--text-muted)', marginBottom: '1rem', textTransform: 'uppercase' }}>
          Get Started
        </p>
        <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, color: 'var(--text-main)', marginBottom: '1.5rem' }}>
          Ready to bring your products to life in 3D?
        </h2>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9, marginBottom: '2.5rem' }}>
          VictorShell is a <strong style={{ color: 'var(--text-main)' }}>product company</strong>. We build and operate proprietary Web3D technology licensed to B2B clients globally — not a service agency. Start with a free trial or talk to our team.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/contact" style={{
            display: 'inline-block',
            padding: '12px 28px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
            color: 'white',
            textDecoration: 'none',
            fontWeight: 700,
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.85rem',
            letterSpacing: '0.5px',
          }}>
            Contact Sales
          </Link>
          <Link to="/register" style={{
            display: 'inline-block',
            padding: '12px 28px',
            borderRadius: '8px',
            border: '1px solid var(--glass-border)',
            color: 'var(--text-main)',
            textDecoration: 'none',
            fontWeight: 700,
            fontFamily: "'Space Mono', monospace",
            fontSize: '0.85rem',
          }}>
            Start Free →
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};
