import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Link } from 'react-router-dom';
import { appStore } from '../store/AppStore';
import { authStore } from '../store/auth/AuthStore';
import { userStore } from '../store/UserStore';
import { Menu, X } from 'lucide-react';

export const Header = observer(() => {
  const isAuthenticated = authStore.isAuthenticated;

  useEffect(() => {
    if (isAuthenticated) {
      userStore.fetchMyData();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const header = document.getElementById('site-header');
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

  const activeSubs = userStore.subscriptions.filter(s => s.status === 'active');
  const hasActive = activeSubs.length > 0;
  const badgeText = activeSubs.length > 1
    ? `ACTIVE: ${activeSubs.length} MODULES`
    : (activeSubs[0]?.plan?.name?.toUpperCase() || 'ACTIVE');

  return (
    <header id="site-header" className="navbar">
      <div className="container">
        <a href="#home" className="header-logo" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <img src="/images/logo.svg" alt="Victor Shell Logo" style={{ height: '32px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.0', width: 'fit-content' }}>
            <div style={{ position: 'relative', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '0.04em', fontFamily: "'Space Grotesk', sans-serif", paddingBottom: '0.45rem' }}>
              VICTORSHELL
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', fontSize: '0.36rem', fontWeight: 600, color: 'var(--text-muted)', fontFamily: "'Space Mono', monospace", letterSpacing: 'normal' }}>
                {"WE MAKE U STAND ABOVE ALL".split("").map((char, i) => (
                  <span key={i} style={{ display: 'inline-block' }}>{char === " " ? "\u00A0" : char}</span>
                ))}
              </div>
            </div>
          </div>
        </a>

        <button
          className="mobile-toggle"
          onClick={() => appStore.toggleMobileMenu()}
        >
          {appStore.mobileMenuOpen ? <X /> : <Menu />}
        </button>

        <ul className={`navbar-nav ${appStore.mobileMenuOpen ? 'mobile-active' : ''}`}>
          <li><a href="#services" className="nav-link" onClick={() => appStore.setMobileMenu(false)}>Configurators</a></li>
          <li><a href="#specs" className="nav-link" onClick={() => appStore.setMobileMenu(false)}>Technology</a></li>
          <li><a href="#pricing" className="nav-link" onClick={() => appStore.setMobileMenu(false)}>Licensing Plans</a></li>
          <li><a href="#process" className="nav-link" onClick={() => appStore.setMobileMenu(false)}>Deployment</a></li>

          {authStore.isAuthenticated && hasActive && (
            <li style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                background: 'rgba(0, 113, 227, 0.2)',
                color: 'var(--accent-cyan)',
                padding: '4px 8px',
                borderRadius: '4px',
                border: '1px solid rgba(0, 113, 227, 0.4)'
              }}>
                {badgeText}
              </span>
            </li>
          )}

          <li>
            {authStore.isAuthenticated ? (
              <Link to="/dashboard" className="nav-cta" onClick={() => appStore.setMobileMenu(false)}>Dashboard</Link>
            ) : (
              <a href="#contact" className="nav-cta" onClick={() => appStore.setMobileMenu(false)}>Consultation</a>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
});
