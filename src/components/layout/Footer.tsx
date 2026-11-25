import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--glass-border)',
      padding: '4rem 5% 2rem',
      marginTop: 'auto'
    }}>
      <div className="footer-links-container" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '2rem',
        marginBottom: '3rem',
        justifyContent: 'space-between'
      }}>
        {/* Brand Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: '2 1 250px', minWidth: '250px' }}>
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
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
            Enterprise 3D product configurators and virtual try-ons that integrate seamlessly with your e-commerce stack.
          </p>
        </div>

        {/* Products Column */}
        <div style={{ flex: '1 1 150px' }}>
          <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontWeight: 600 }}>Products</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link to="/solutions/sportswear" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Sportswear Configurator</Link></li>
            <li><a href="https://victorshell-3d.github.io/trikomi-react-demo/viewer/index.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>3D Model Viewer</a></li>
            <li><a href="https://victorshell-3d.github.io/trikomi-react-demo/box-configurator/index.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Box Configurator</a></li>
            <li><a href="https://victorshell-3d.github.io/trikomi-react-demo/eyewear-tryon/index.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Eyewear Try-On</a></li>
            <li><a href="https://victorshell-3d.github.io/trikomi-react-demo/face-mocap/index.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Face MoCap</a></li>
            <li><a href="https://victorshell-3d.github.io/trikomi-react-demo/360tour/index.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>360 Virtual Tour</a></li>
            <li><a href="https://victorshell-3d.github.io/trikomi-react-demo/jewelry-configurator/index.html" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Jewelry Configurator</a></li>
          </ul>
        </div>

        {/* Resources Column */}
        <div style={{ flex: '1 1 150px' }}>
          <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontWeight: 600 }}>Resources & GitHub</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><a href="/docs/index.html" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>API Documentation</a></li>
            <li><a href="https://github.com/victorshell-3d/trikomi-react-demo" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>React Monorepo Showcase</a></li>
            <li><a href="https://github.com/victorshell-3d/trikomi-vanilla-demo" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Vanilla JS Showcase Demos</a></li>
            <li><a href="https://github.com/victorshell-3d" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--brand-primary, #6366f1)', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>GitHub Organization</a></li>
          </ul>
        </div>

        {/* Company Column */}
        <div style={{ flex: '1 1 150px' }}>
          <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontWeight: 600 }}>Company</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link to="/about-us" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>About Us</Link></li>
            <li><Link to="/platform-capabilities" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>The Trikomi Engine</Link></li>
            <li><Link to="/why-victorshell" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Why VictorShell</Link></li>
            <li><Link to="/partners" style={{ color: 'var(--brand-primary, #6366f1)', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>Partner Program</Link></li>
            <li><Link to="/pilot" style={{ color: '#00f2fe', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>Design Partner Pilot</Link></li>
            <li><Link to="/contact" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Contact Sales</Link></li>
          </ul>
        </div>

        {/* Legal Column */}
        <div style={{ flex: '1 1 150px' }}>
          <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontWeight: 600 }}>Legal</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link to="/privacy-policy" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Privacy Policy</Link></li>
            <li><Link to="/terms" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Terms & Conditions</Link></li>
            <li><Link to="/refund-policy" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Refund Policy</Link></li>
          </ul>
        </div>

        {/* Account Column */}
        <div style={{ flex: '1 1 150px' }}>
          <h4 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontWeight: 600 }}>Account</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link to="/login" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Login</Link></li>
            <li><Link to="/register" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Register</Link></li>
            <li><Link to="/dashboard" style={{ color: 'var(--text-muted)', textDecoration: 'none', fontSize: '0.9rem' }}>Dashboard</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        borderTop: '1px solid var(--glass-border)',
        paddingTop: '2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>&copy; 2026 VictorShell. All Rights Reserved.</p>
        <div className="social-links" style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          {[
            {
              href: 'https://www.facebook.com/victorshelltech',
              label: 'Facebook',
              svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>,
            },
            {
              href: 'https://twitter.com/victorshelltech',
              label: 'Twitter / X',
              svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>,
            },
            {
              href: 'https://www.linkedin.com/company/victorshelltech',
              label: 'LinkedIn',
              svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>,
            },
            {
              href: 'https://www.youtube.com/channel/UCGsg66t7Biam88O0HvbqWFA',
              label: 'YouTube',
              svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#050505" /></svg>,
            },
          ].map(({ href, label, svg }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '1px solid var(--glass-border)',
                color: 'var(--text-muted)',
                textDecoration: 'none',
                transition: 'color 0.2s, border-color 0.2s, background 0.2s',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent-blue)';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--accent-blue)';
                (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(0,113,227,0.08)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)';
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--glass-border)';
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
              }}
            >
              {svg}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
