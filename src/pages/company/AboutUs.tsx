import { Helmet } from 'react-helmet-async';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { Link } from 'react-router-dom';
import { GlassCard } from '../../components/ui';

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

      <Navbar />

      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="vs-hero-banner">
        <h1>
          We Are Building The Global<br />
          <span className="vs-gradient-text">
            Web3D SaaS Platform
          </span>
        </h1>
        <p className="vs-hero-lead">
          VictorShell is a deep-tech product company building the infrastructure layer for immersive 3D commerce — from product configurators and virtual try-ons to AR experiences, motion capture, and fully custom interactive 3D applications, all served through a browser API.
        </p>
        <div className="vs-stat-row">
          {VALUES.map(v => (
            <div key={v.label}>
              <div className="vs-stat-value">{v.value}</div>
              <div className="vs-stat-label">{v.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Mission ─────────────────────────────────────────────────── */}
      <section className="vs-section">
        <div className="vs-grid-2">
          <div>
            <p className="vs-eyebrow vs-eyebrow--cyan">Our Mission</p>
            <h2 className="vs-section-title">
              Democratising High-Performance 3D for Every Brand
            </h2>
            <p className="vs-solution-desc">
              Traditional 3D product viewers require heavy app downloads, suffer from poor frame rates on mobile, and demand six-figure custom development budgets. We set out to solve this at the infrastructure level.
            </p>
            <p className="vs-solution-desc">
              VictorShell is the API-first Web3D platform that lets any brand — from indie DTC to Fortune 500 retail — deploy photorealistic, interactive 3D configurators and immersive web experiences in hours, not months.
            </p>
          </div>
          <GlassCard>
            <p className="vs-eyebrow vs-eyebrow--purple">The Problem We Solve</p>
            <p className="vs-text-muted"><strong>❌ Before VictorShell</strong></p>
            <p className="vs-card-body">6–18 months of custom dev</p>
            <p className="vs-card-body">$50,000–$500,000 in project costs</p>
            <p className="vs-card-body">Clunky WebAR apps with poor UX</p>
            <p className="vs-card-body">Vendor lock-in &amp; platform dependency</p>
            <div className="vs-divider" />
            <p><strong>✅ With VictorShell</strong></p>
            <p className="vs-card-body">Deploy in under 30 minutes</p>
            <p className="vs-card-body">Subscription-based pricing from $49/mo</p>
            <p className="vs-card-body">60 FPS WebGL, zero plugins</p>
            <p className="vs-card-body">API-first, platform agnostic</p>
          </GlassCard>
        </div>
      </section>

      {/* ── Tech Pillars ─────────────────────────────────────────────── */}
      <section className="vs-section-band">
        <div className="vs-section-band-inner">
          <p className="vs-eyebrow vs-eyebrow--blue vs-eyebrow--center">Technology</p>
          <h2 className="vs-section-title vs-section-title--center">
            Six Engineering Pillars
          </h2>
          <div className="vs-grid">
            {PILLARS.map(p => (
              <GlassCard key={p.title}>
                <div className="vs-card-icon">{p.icon}</div>
                <h3 className="vs-card-title">{p.title}</h3>
                <p className="vs-card-body">{p.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Roadmap ────────────────────────────────────────────────────── */}
      <section className="vs-section">
        <div className="vs-grid-2">
          <div>
            <p className="vs-eyebrow vs-eyebrow--pink">The Roadmap</p>
            <h2 className="vs-section-title">
              Pioneering the Next Era of Spatial Commerce
            </h2>
            <p className="vs-solution-desc">
              While our current Trikomi SDK powers individual product experiences, our engineering team is actively building the infrastructure for fully immersive, multi-user environments and generative 3D workflows.
            </p>
          </div>
          <div className="vs-stack">
            <GlassCard>
              <div className="vs-card-icon--sm">🏛️</div>
              <h4 className="vs-card-title">3D Virtual Exhibitions (In Development)</h4>
              <p className="vs-card-body">
                Moving beyond single-product configurators, we are building large-scale, multiplayer virtual showrooms. Brands will be able to host global trade shows, virtual flagship stores, and immersive brand activations directly in the browser using WebGPU — no app required.
              </p>
            </GlassCard>
            <GlassCard>
              <div className="vs-card-icon--sm">🧠</div>
              <h4 className="vs-card-title">Local On-Device AI (In Development)</h4>
              <p className="vs-card-body">
                We are pioneering edge-based AI for 3D commerce. Our goal is to run a fully offline, intelligent spatial assistant—like your own personal Jarvis—directly on mid-range mobile devices without requiring cloud compute. By leveraging WebGPU and WebNN, our proprietary AI will run locally, ensuring zero latency and absolute privacy.
              </p>
            </GlassCard>
            <GlassCard>
              <div className="vs-card-icon--sm">🎲</div>
              <h4 className="vs-card-title">AI-Driven Educational Web3D Games</h4>
              <p className="vs-card-body">
                We are redirecting screen time into skill-building by developing interactive 3D learning environments for children. Powered by our on-device AI, these educational modules adapt to a child's pace. Additionally, we are reviving ancient knowledge games—such as Vaikuntapali (Snakes & Ladders / Paramapada Sopanam)—into immersive, intelligent 3D formats to seamlessly blend traditional wisdom with modern spatial computing.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────── */}
      <section className="vs-section vs-section--narrow">
        <p className="vs-eyebrow">Get Started</p>
        <h2 className="vs-section-title">
          Ready to bring your products to life in 3D?
        </h2>
        <p className="vs-solution-desc">
          VictorShell is a <strong>product company</strong>. We build and operate proprietary Web3D technology licensed to B2B clients globally — not a service agency. Start with a free trial or talk to our team.
        </p>
        <div className="vs-row vs-row--center">
          <Link to="/contact" className="cta-button primary large">
            Contact Sales
          </Link>
          <Link to="/register" className="cta-button secondary large">
            Start Free →
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};
