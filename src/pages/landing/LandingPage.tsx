import React, { useEffect, useState, useRef } from 'react';
import { authStore } from '../../store/auth/AuthStore';
import { appStore } from '../../store/AppStore';
import { observer } from 'mobx-react-lite';
import { useNavigate, Link } from 'react-router-dom';
import { Hero } from '../../components/Hero';
import { Footer } from '../../components/layout/Footer';
import { ErrorBoundary } from '../../components/ErrorBoundary';
import { Menu, X } from 'lucide-react';

export const LandingPage = observer(() => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState('dark');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '', platform: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  const pricingCarouselRef = useRef(null);

  useEffect(() => {
    appStore.fetchPublicData();
  }, []);



  // Sync theme with document class/attribute
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);



  // Header scroll shadow behavior from backup
  useEffect(() => {
    const header = document.querySelector('.navbar');
    if (!header) return;

    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  useEffect(() => {


    // Parallax background glows (static to prevent DOM compositing lag under WebGL on 5K displays)
    const glow1 = document.querySelector('.bg-glow');
    const glow2 = document.querySelector('.bg-glow-2');

    // Animate bars in the hero card on load
    const bars = document.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
      const originalHeight = bar.style.height || getComputedStyle(bar).height;
      bar.style.height = '0';
      bar.style.transition = 'height 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      setTimeout(() => {
        bar.style.height = originalHeight;
      }, 500 + index * 150);
    });

    // Glass Card Magnetic Glow Logic
    const cards = document.querySelectorAll('.glass-card');
    const onCardMove = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    };
    const cardListeners = [];
    cards.forEach((card) => {
      const listener = (e) => onCardMove(e, card);
      card.addEventListener('mousemove', listener);
      cardListeners.push({ card, listener });
    });



    // Scroll Animations (Intersection Observer for fade-in sections)
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
      observer.observe(section);
    });

    // Stats Counter Animation
    let statsAnimated = false;
    const statsSection = document.querySelector('.stats');
    let statsObserver;
    if (statsSection) {
      statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
          statsAnimated = true;
          document.querySelectorAll('.counter').forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const isFloat = target % 1 !== 0;
            const duration = 2000;
            const step = target / (duration / 16);

            let current = 0;
            const updateCounter = () => {
              current += step;
              if (current < target) {
                counter.innerText = isFloat ? current.toFixed(2) : Math.ceil(current);
                requestAnimationFrame(updateCounter);
              } else {
                counter.innerText = isFloat ? target.toFixed(2) : target;
              }
            };
            updateCounter();
          });
        }
      }, { threshold: 0.5 });
      statsObserver.observe(statsSection);
    }

    return () => {
      cardListeners.forEach(({ card, listener }) => {
        card.removeEventListener('mousemove', listener);
      });
      observer.disconnect();
      if (statsObserver) statsObserver.disconnect();
    };
  }, []);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    if (targetId === '#') return;
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  const handleCarouselScroll = (direction) => {
    if (pricingCarouselRef.current) {
      const carousel = pricingCarouselRef.current;
      const scrollAmount = carousel.clientWidth > 768 ? 350 : carousel.clientWidth;
      carousel.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleFAQToggle = (e) => {
    const parent = e.currentTarget.parentElement;
    parent.classList.toggle('active');
  };

  // Pricing configuration mapped from seeding.json
  const pricingPlans = [
    {
      name: "3D Viewer",
      prices: { monthly: "$29", yearly: "$290", onetime: "$790" },
      trial: "1-Month Free Trial (Watermarked, Session Limit)",
      features: [
        "✓ Real-Time Global Illumination",
        "✓ Screen Space Reflections (SSR)",
        "✓ GLB Import & Export",
        "✓ High-Res PNG Screenshot Export"
      ],
      featured: false
    },
    {
      name: "Face Motion Capture",
      prices: { monthly: "$29", yearly: "$290", onetime: "$790" },
      trial: "1-Month Free Trial (Watermarked, Session Limit)",
      features: [
        "✓ MediaPipe Facial Landmark Tracking",
        "✓ Real-Time Webcam AR Overlay Engine",
        "✓ Aspect-Ratio Auto Scaling & Text Sync",
        "✓ WebSocket Stream to Unity & Unreal Engine"
      ],
      featured: false
    },
    {
      name: "360° Virtual Tour",
      prices: { monthly: "$69", yearly: "$690", onetime: "$1,690" },
      trial: "1-Month Free Trial (Watermarked, Session Limit)",
      features: [
        "✓ Seamless Teleport Transitions",
        "✓ Interactive Hotspots & Floor Plans",
        "✓ Spatial Audio Integration",
        "✓ Custom Branding & Analytics"
      ],
      featured: false
    },
    {
      name: "Box Packaging Configurator",
      prices: { monthly: "$99", yearly: "$990", onetime: "$2,490" },
      trial: "1-Month Free Trial (Watermarked, Session Limit)",
      features: [
        "✓ Drag & Drop Layout Designer",
        "✓ Die-Cut Template Support",
        "✓ Production-Ready Die Line Export",
        "✓ Custom Shape Support"
      ],
      featured: false
    },
    {
      name: "Eyewear Virtual Try-On",
      prices: { monthly: "$99", yearly: "$990", onetime: "$2,490" },
      trial: "1-Month Free Trial (Watermarked, Session Limit)",
      features: [
        "✓ Smooth Real-Time Head Tracking",
        "✓ Face Occlusion Mask Support",
        "✓ Automatic IPD Measurements",
        "✓ Virtual Lipstick Try-On"
      ],
      featured: false
    },
    {
      name: "Sportswear Configurator",
      prices: { monthly: "$149", yearly: "$1,490", onetime: "$3,690" },
      trial: "1-Month Free Trial (Watermarked, Session Limit)",
      features: [
        "✓ Drag & Drop Logo & Text Placement",
        "✓ Instant Color Swapping",
        "✓ Custom Fabric Material Library",
        "✓ PDF Order Form Export"
      ],
      featured: true
    },
    {
      name: "Jewelry Configurator",
      prices: { monthly: "$189", yearly: "$1,890", onetime: "$4,490" },
      trial: "1-Month Free Trial (Watermarked, Session Limit)",
      features: [
        "✓ Physically-Based Diamond Shader",
        "✓ Screen Space Reflections (SSR)",
        "✓ Custom Gold & Metal Alloys",
        "✓ Progressive Shadow Rendering"
      ],
      featured: false
    }
  ];

  return (
    <>

      <div className="bg-glow"></div>
      <div className="bg-glow-2"></div>
      <style>{`
        @keyframes infinite-slide {
          0% { transform: translateX(-150%); }
          100% { transform: translateX(250%); }
        }
        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .maintenance-banner {
          background: #ffaa00;
          color: #000;
          padding: 6px 0;
          overflow: hidden;
          white-space: nowrap;
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1001;
          font-family: 'Space Mono', monospace;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 1px;
        }
        .marquee-content {
          display: inline-block;
          padding-left: 100%;
          animation: marquee-scroll 20s linear infinite;
        }
        .navbar {
          margin-top: 30px;
        }
      `}</style>

      <div className="maintenance-banner">
        <div className="marquee-content">
          🚀 VICTOR-SHELL 3D COMMERCE IS NOW LIVE — 1 MONTH FREE ACCESS FOR ALL STOREFRONTS &nbsp;•&nbsp; AGENCIES & DEVELOPERS: JOIN OUR CERTIFIED PARTNER NETWORK &nbsp;•&nbsp; EARLY ACCESS: SUPPORT@VICTORSHELL.COM 🚀
        </div>
      </div>

      <header className="navbar">
        <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img src="/assets/logo.png" alt="VictorShell Logo" style={{ height: '40px', display: 'block' }} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.0', textAlign: 'left', width: 'fit-content' }}>
            <span style={{ fontWeight: 800, color: 'var(--text-main)', letterSpacing: '0.04em', fontFamily: "'Space Grotesk', sans-serif" }}>VICTORSHELL</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '0.45rem', fontWeight: 600, color: 'var(--text-muted)', fontFamily: "'Space Mono', monospace", marginTop: '2px' }}>
              {"WE MAKE U STAND ABOVE ALL".split("").map((char, i) => (
                <span key={i} style={{ display: 'inline-block' }}>{char === " " ? "\u00A0" : char}</span>
              ))}
            </div>
          </div>
        </div>
        <nav className="nav-links">
          <a href="#work" onClick={(e) => handleSmoothScroll(e, '#work')}>Work</a>
          <a href="http://victorshell-3d.github.io/trikomi-react-demo/" target="_blank" rel="noopener noreferrer" style={{ position: 'relative', display: 'inline-block' }}>
            <span className="gradient-text" style={{ fontWeight: 800 }}>Demos</span>
            <span style={{ position: 'absolute', bottom: '-4px', left: 0, height: '2px', width: '100%', overflow: 'hidden', background: 'rgba(0,242,254,0.2)', borderRadius: '2px' }}>
              <span style={{ display: 'block', width: '40%', height: '100%', background: '#00f2fe', boxShadow: '0 0 5px #00f2fe', animation: 'infinite-slide 1.5s infinite linear', borderRadius: '2px' }}></span>
            </span>
          </a>
          <a href="#pricing" onClick={(e) => handleSmoothScroll(e, '#pricing')}>Pricing</a>
          <Link to="/partners" style={{ color: '#818cf8', fontWeight: 700 }}>Partners</Link>
          <Link to="/pilot" style={{ color: '#00f2fe', fontWeight: 700 }}>Pilot Program</Link>
          <Link to="/about-us">About</Link>
          <Link to="/why-victorshell" style={{ color: '#ec4899', fontWeight: 700 }}>Why Us</Link>
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" aria-label="Toggle Dark/Light Mode" onClick={toggleTheme}>
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button className="cta-button primary desktop-cta" onClick={() => setModalOpen(true)}>Get Started</button>
          <button className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ background: 'none', border: 'none', color: 'var(--text-main)', cursor: 'pointer', alignItems: 'center', justifyContent: 'center' }}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <nav className="mobile-nav-links">
          <a href="#work" onClick={(e) => handleSmoothScroll(e, '#work')}>Work</a>
          <a href="http://victorshell-3d.github.io/trikomi-react-demo/" target="_blank" rel="noopener noreferrer" style={{ position: 'relative', display: 'inline-block' }}>
            <span className="gradient-text" style={{ fontWeight: 800 }}>Demos</span>
            <span style={{ position: 'absolute', bottom: '-4px', left: 0, height: '2px', width: '100%', overflow: 'hidden', background: 'rgba(0,242,254,0.2)', borderRadius: '2px' }}>
              <span style={{ display: 'block', width: '40%', height: '100%', background: '#00f2fe', boxShadow: '0 0 5px #00f2fe', animation: 'infinite-slide 1.5s infinite linear', borderRadius: '2px' }}></span>
            </span>
          </a>
          <a href="#pricing" onClick={(e) => handleSmoothScroll(e, '#pricing')}>Pricing</a>
          <Link to="/about-us" onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link to="/why-victorshell" onClick={() => setMobileMenuOpen(false)} style={{ color: '#ec4899', fontWeight: 700 }}>Why Us</Link>
          {authStore.isAuthenticated ? (
            <button className="cta-button primary mobile-cta" onClick={() => { navigate('/dashboard'); setMobileMenuOpen(false); }}>
              Dashboard →
            </button>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: 'block',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                  fontSize: '0.95rem',
                  padding: '10px 0',
                  borderTop: '1px solid var(--glass-border)',
                  fontFamily: "'Space Mono', monospace",
                }}
              >
                Login
              </Link>
              <button className="cta-button primary mobile-cta" onClick={() => { setModalOpen(true); setMobileMenuOpen(false); }}>Get Started</button>
            </>
          )}
        </nav>
      </div>

      <main>
        <ErrorBoundary fallback={<div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><h2>Failed to load 3D Scene</h2></div>}>
          <Hero />
        </ErrorBoundary>

        <section className="stats fade-in-section">
          <div className="stat-item">
            <h3 className="counter" data-target="9">0</h3><span></span>
            <p>XR Configurators</p>
          </div>
          <div className="stat-item">
            <h3 className="counter" data-target="60">0</h3><span>+</span>
            <p>FPS Performance</p>
          </div>
          <div className="stat-item">
            <h3 className="counter" data-target="100">0</h3><span>%</span>
            <p>Custom 3D Solutions</p>
          </div>
        </section>

        <section id="services" className="services fade-in-section">
          <h2>Why VictorShell?</h2>
          <div className="services-grid">
            <div className="service-card glass-card">
              <h3>⚡ Instant Access, Zero Friction</h3>
              <p>Our mathematical 3D web engines compute complex physics and matrices locally on standard smartphones.</p>
            </div>
            <div className="service-card glass-card">
              <h3>⚙️ Multi-Tenant Architecture</h3>
              <p>Scalable SaaS infrastructure built to handle millions of concurrent spatial API requests.</p>
            </div>
            <div className="service-card glass-card">
              <h3>🎯 Platform Agnostic</h3>
              <p>Seamless integration with existing e-commerce platforms (Shopify, Magento, Custom Stacks) via lightweight API pipelines.</p>
            </div>
          </div>
        </section>

        <section id="work" className="work fade-in-section">
          <h2>Featured Work</h2>
          <p className="section-desc">Glimpse into the future of digital products.</p>
          <div className="portfolio-grid">
            <a href="http://victorshell-3d.github.io/trikomi-react-demo/viewer/index.html" target="_blank" rel="noopener noreferrer" className="portfolio-item glass-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <img src="/assets/saas_3dviewer.jpg" alt="3D Viewer" />
              <div className="portfolio-overlay">
                <h3>3D Viewer</h3>
                <p>High-Performance WebGL Engine</p>
              </div>
            </a>
            <a href="http://victorshell-3d.github.io/trikomi-react-demo/sportswear-configurator/index.html" target="_blank" rel="noopener noreferrer" className="portfolio-item glass-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <img src="/assets/saas_sportswear.jpg" alt="Sportswear Configurator" />
              <div className="portfolio-overlay">
                <h3>Sportswear Customizer</h3>
                <p>Interactive 3D Apparel</p>
              </div>
            </a>
            <a href="http://victorshell-3d.github.io/trikomi-react-demo/box-configurator/index.html" target="_blank" rel="noopener noreferrer" className="portfolio-item glass-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <img src="/assets/saas_packaging.jpg" alt="Packaging Box Configurator" />
              <div className="portfolio-overlay">
                <h3>Packaging Configurator</h3>
                <p>Real-Time Box Design & Quote</p>
              </div>
            </a>
            <a href="http://victorshell-3d.github.io/trikomi-react-demo/eyewear-tryon/index.html" target="_blank" rel="noopener noreferrer" className="portfolio-item glass-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <img src="/assets/saas_eyewear.jpg" alt="Virtual Eyewear Try-On" />
              <div className="portfolio-overlay">
                <h3>Virtual Eyewear Try-On</h3>
                <p>AR Face Tracking</p>
              </div>
            </a>
            <a href="http://victorshell-3d.github.io/trikomi-react-demo/face-mocap/index.html" target="_blank" rel="noopener noreferrer" className="portfolio-item glass-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <img src="/assets/saas_mocap.jpg" alt="Face MoCap" />
              <div className="portfolio-overlay">
                <h3>Face MoCap</h3>
                <p>Real-Time Facial Tracking</p>
              </div>
            </a>
            <a href="http://victorshell-3d.github.io/trikomi-react-demo/360tour/index.html" target="_blank" rel="noopener noreferrer" className="portfolio-item glass-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <img src="/assets/saas_virtualtour.jpg" alt="360 Virtual Tour" />
              <div className="portfolio-overlay">
                <h3>360° Virtual Tour</h3>
                <p>Immersive Web Experiences</p>
              </div>
            </a>
            <a href="http://victorshell-3d.github.io/trikomi-react-demo/jewelry-configurator/index.html" target="_blank" rel="noopener noreferrer" className="portfolio-item glass-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
              <img src="/assets/saas_jewelry.jpg" alt="Jewelry Configurator" />
              <div className="portfolio-overlay">
                <h3>Jewelry Configurator</h3>
                <p>Premium Diamond Shaders</p>
              </div>
            </a>
          </div>
        </section>

        <section id="pricing" className="pricing fade-in-section">
          <h2>Configurator Pricing</h2>
          <p className="section-desc">Flexible plans for our specialized products.</p>
          <div className="carousel-wrapper">
            <button className="carousel-btn prev-btn" aria-label="Previous" onClick={() => handleCarouselScroll('left')}>❮</button>
            <div className="pricing-carousel" ref={pricingCarouselRef}>

              {((appStore.plans?.length || 0) > 0 ? appStore.plans : pricingPlans).map((plan, idx) => {
                // Map DB plan attributes to pricing layout keys
                const prices = {
                  monthly: plan.monthlyPrice !== null ? `$${plan.monthlyPrice}` : 'Custom',
                  yearly: plan.yearlyPrice !== null ? `$${plan.yearlyPrice}` : 'Custom',
                  onetime: plan.oneTimePrice !== null ? `$${plan.oneTimePrice}` : 'Quote'
                };
                const trialText = plan.trialDays ? `${plan.trialDays}-Day Free Trial` : 'No Trial';

                // Dynamically render plan features from DB (features / highlights / services) with static fallback
                const staticPlan = pricingPlans.find(p => p.name.toLowerCase().includes(plan.name.toLowerCase())) || pricingPlans[0];
                const dbFeatures = (plan as any).features || (plan as any).highlights || (plan.services?.length ? plan.services.map((s: any) => s.name || s.description) : null);
                const displayFeatures = (Array.isArray(dbFeatures) && dbFeatures.length > 0) ? dbFeatures : staticPlan.features;
                const isFeatured = plan.name.toLowerCase().includes('sportswear');

                return (
                  <div key={idx} className={`glass-card pricing-card ${isFeatured ? 'featured' : ''}`}>
                    {isFeatured && <div className="badge-featured">Most Popular</div>}
                    <h3>{plan.name}</h3>
                    <div className="price-grid">
                      <div className="price-col">
                        <span className="price-label">Monthly</span>
                        <div className="price-val">{prices.monthly}</div>
                      </div>
                      <div className="price-col">
                        <span className="price-label">Yearly</span>
                        <div className="price-val">{prices.yearly}</div>
                      </div>
                      <div className="price-col">
                        <span className="price-label">One-time</span>
                        <div className="price-val">{prices.onetime}</div>
                      </div>
                    </div>
                    <div className="trial-badge">
                      {plan.name.toLowerCase().includes('custom') || plan.name.toLowerCase().includes('free')
                        ? 'Tailored to requirements'
                        : '1-Month Free Trial (Watermarked, Session Limit)'}
                    </div>
                    <ul className="features">
                      {displayFeatures.map((feat, fidx) => (
                        <li key={fidx}>{feat}</li>
                      ))}
                    </ul>
                    {prices.monthly === 'Custom' || plan.name.toLowerCase().includes('custom') ? (
                      <button
                        className="cta-button primary w-100"
                        onClick={() => setModalOpen(true)}
                      >
                        Contact Sales
                      </button>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <button
                          className="cta-button primary w-100"
                          style={{
                            background: 'linear-gradient(45deg, var(--accent-1), var(--accent-2))',
                            border: 'none',
                            color: 'white',
                            fontWeight: 700,
                            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)',
                            transition: 'all 0.3s ease'
                          }}
                          onClick={() => {
                            localStorage.setItem('selected_plan_id', String(plan.id));
                            localStorage.setItem('checkout_intent', 'monthly');
                            if (authStore.isAuthenticated) {
                              navigate('/dashboard/subscriptions');
                            } else {
                              navigate('/register');
                            }
                          }}
                        >
                          Buy Now
                        </button>
                        <button
                          className="cta-button secondary w-100"
                          style={{
                            background: 'transparent',
                            border: '1px solid var(--accent-1)',
                            color: 'var(--text-main)',
                            fontSize: '0.85rem',
                            padding: '0.5rem 1rem'
                          }}
                          onClick={() => {
                            localStorage.setItem('selected_plan_id', String(plan.id));
                            localStorage.setItem('checkout_intent', 'trial');
                            if (authStore.isAuthenticated) {
                              navigate('/dashboard/subscriptions');
                            } else {
                              navigate('/register');
                            }
                          }}
                        >
                          Start 1-Month Trial
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

            </div>
            <button className="carousel-btn next-btn" aria-label="Next" onClick={() => handleCarouselScroll('right')}>❯</button>
          </div>
        </section>

        <section id="faq" className="faq fade-in-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-container">

            <div className="faq-item">
              <button className="faq-question" onClick={handleFAQToggle}>What exactly is VictorShell? <span className="icon">+</span></button>
              <div className="faq-answer"><p>VictorShell is a WebGPU-first Web3D SaaS Platform. We provide interactive 3D configurators, virtual try-ons, AR experiences, 360° virtual tours, motion capture tools, and fully custom interactive 3D applications — all delivered via a lightweight JavaScript SDK and a secure API key. You embed a single script tag; we handle the rendering engine, CDN, and licensing.</p></div>
            </div>

            <div className="faq-item">
              <button className="faq-question" onClick={handleFAQToggle}>How do I integrate VictorShell into my website? <span className="icon">+</span></button>
              <div className="faq-answer"><p>Integration takes under 30 minutes. After subscribing and generating an API key from your dashboard, you load our lightweight JavaScript SDK bundle or open-source component template into your product page. It seamlessly embeds into Shopify, WooCommerce, Magento, custom React/Vue/Next.js apps, or plain HTML storefronts with zero native app dependencies.</p></div>
            </div>

            <div className="faq-item">
              <button className="faq-question" onClick={handleFAQToggle}>Do I need a 3D model to get started? <span className="icon">+</span></button>
              <div className="faq-answer"><p>Yes — you will need a GLB or GLTF file of your product. If you don't have one, our team can assist with 3D modelling as part of a custom onboarding package. Contact sales for details. Once you have the model, you simply pass its URL as an attribute to the viewer component.</p></div>
            </div>

            <div className="faq-item">
              <button className="faq-question" onClick={handleFAQToggle}>What is the difference between Monthly, Yearly, and One-Time pricing? <span className="icon">+</span></button>
              <div className="faq-answer"><p>Monthly plans give you full flexibility to cancel any time. Yearly plans are billed annually and offer a significant discount (roughly 2 months free). One-Time / Lifetime plans are a single perpetual payment — you own the license for that product version indefinitely with no recurring fees. All plans include the same feature set for the chosen tier.</p></div>
            </div>

            <div className="faq-item">
              <button className="faq-question" onClick={handleFAQToggle}>Can I use the same API key across multiple domains and staging environments? <span className="icon">+</span></button>
              <div className="faq-answer"><p>Yes! Our license engine validates on the <strong>root main-domain</strong> level. A single license for <code>brand.com</code> will automatically work across all its subdomains (like <code>shop.brand.com</code> or <code>staging.brand.com</code>) and regional TLDs (like <code>brand.co.uk</code> or <code>brand.ca</code>) without requiring extra seats. For completely separate brands or entirely different root domains, you can add extra seats from your dashboard at a 50% discount.</p></div>
            </div>

            <div className="faq-item">
              <button className="faq-question" onClick={handleFAQToggle}>What is the 1-Month Free Trial? <span className="icon">+</span></button>
              <div className="faq-answer"><p>Every paid configurator plan includes a 1-month free trial for all users. During the trial, the viewer renders with a small VictorShell watermark and has session limits to prevent commercial use before payment. No credit card is required to start a trial — simply register, subscribe to a trial tier, and generate your key.</p></div>
            </div>

            <div className="faq-item">
              <button className="faq-question" onClick={handleFAQToggle}>How do I cancel my subscription? <span className="icon">+</span></button>
              <div className="faq-answer"><p>You can cancel any active subscription at any time directly from your Dashboard under Billing &amp; Subscriptions. Your access remains active until the end of the current billing period. For refund requests within the first 7 days of a new subscription, submit a refund request from the same screen and our team will review it within 2 business days.</p></div>
            </div>

            <div className="faq-item">
              <button className="faq-question" onClick={handleFAQToggle}>Does VictorShell work on mobile devices? <span className="icon">+</span></button>
              <div className="faq-answer"><p>Yes. Our engine is WebGPU-first with a WebGL 2.0 fallback, covering the vast majority of modern smartphones and tablets. The viewer component is fully responsive and touch-optimised — supporting pinch-to-zoom, swipe-to-rotate, and gyroscope-driven AR where supported by the device.</p></div>
            </div>

            <div className="faq-item">
              <button className="faq-question" onClick={handleFAQToggle}>Can you integrate these configurators into my existing website? <span className="icon">+</span></button>
              <div className="faq-answer"><p>Absolutely. VictorShell is platform agnostic by design. Our SDK integrates cleanly into Shopify, WooCommerce, Magento, BigCommerce, and any custom web stack. For headless or API-first e-commerce setups, we also provide a REST API for triggering renders and querying configuration state programmatically.</p></div>
            </div>

          </div>
        </section>

        <section className="marquee-section fade-in-section">
          <div className="marquee-content">
            <span className="marquee-item">E-COMMERCE</span>
            <span className="marquee-item">FASHION & APPAREL</span>
            <span className="marquee-item">FURNITURE</span>
            <span className="marquee-item">FINE JEWELRY</span>
            <span className="marquee-item">AUTOMOTIVE</span>
            <span className="marquee-item">SPORTSWEAR</span>
            {/* Duplicate for seamless scroll */}
            <span className="marquee-item">E-COMMERCE</span>
            <span className="marquee-item">FASHION & APPAREL</span>
            <span className="marquee-item">FURNITURE</span>
            <span className="marquee-item">FINE JEWELRY</span>
            <span className="marquee-item">AUTOMOTIVE</span>
            <span className="marquee-item">SPORTSWEAR</span>
          </div>
        </section>
      </main>

      {/* Contact Modal */}
      <div className={`modal-overlay ${modalOpen ? 'active' : ''}`} onClick={(e) => {
        if (e.target.classList.contains('modal-overlay')) {
          setModalOpen(false);
          setStatus('idle');
        }
      }}>
        <div className="modal-content">
          <button className="close-modal" onClick={() => { setModalOpen(false); setStatus('idle'); }}>&times;</button>
          <h3>Get in Touch</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Let's discuss how we can accelerate your business. Our engineering team responds to all inquiries within 24 hours.</p>

          {status === 'success' ? (
            <div style={{ padding: '20px', background: 'rgba(0, 255, 128, 0.1)', border: '1px solid var(--accent-cyan)', borderRadius: '8px', color: 'white', textAlign: 'center' }}>
              Thank you! Your message has been received successfully. Our team will be in touch shortly.
            </div>
          ) : (
            <form onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Business Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  required
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>E-Commerce Platform</label>
                <select
                  required
                  value={formData.platform}
                  onChange={e => setFormData({ ...formData, platform: e.target.value })}
                  style={{ width: '100%', padding: '12px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: 'white', borderRadius: '4px', marginBottom: '16px', fontFamily: 'inherit' }}
                >
                  <option value="" disabled style={{ color: 'var(--text-muted)' }}>Select your platform</option>
                  <option value="shopify" style={{ color: 'black' }}>Shopify</option>
                  <option value="woocommerce" style={{ color: 'black' }}>WooCommerce</option>
                  <option value="magento" style={{ color: 'black' }}>Magento</option>
                  <option value="bigcommerce" style={{ color: 'black' }}>BigCommerce</option>
                  <option value="custom" style={{ color: 'black' }}>Custom / Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Project Details</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your vision..."
                  required
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>
              {status === 'error' && <p style={{ color: '#ff4d4f', fontSize: '0.9rem', marginBottom: '1rem' }}>Message failed to send. Please try again or email us directly.</p>}
              <button type="submit" className="cta-button primary w-100" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
});
