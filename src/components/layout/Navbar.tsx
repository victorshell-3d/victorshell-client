import React, { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { appStore } from '../../store/AppStore';
import { authStore } from '../../store/auth/AuthStore';

interface NavbarProps {
  hasBanner?: boolean;
  onGetStartedClick?: () => void;
}

const TAGLINE_CHARS = 'WE MAKE U STAND ABOVE ALL'.split('');

export const Navbar: React.FC<NavbarProps> = observer(({ hasBanner = false, onGetStartedClick }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleSectionNavigation = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.querySelector(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/${sectionId}`);
    }
  };

  const handlePrimaryAction = () => {
    setMobileMenuOpen(false);
    if (authStore.isAuthenticated) {
      navigate('/dashboard');
      return;
    }
    if (onGetStartedClick) {
      onGetStartedClick();
    } else {
      navigate('/contact');
    }
  };

  const isActivePath = (path: string) => location.pathname === path;

  return (
    <>
      <header className={`navbar ${hasBanner ? 'navbar--with-banner' : ''} ${scrolled ? 'scrolled' : ''} ${mobileMenuOpen ? 'menu-open' : ''}`}>
        <Link
          to="/"
          className="vs-brand"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }
          }}
        >
          <img src="/assets/logo.png" alt="VictorShell Logo" className="vs-brand__logo" />
          <div className="vs-brand__text">
            <span className="vs-brand__name">VICTORSHELL</span>
            <div className="vs-brand__tagline" aria-hidden="true">
              {TAGLINE_CHARS.map((char, i) => (
                <span key={i}>{char === ' ' ? '\u00A0' : char}</span>
              ))}
            </div>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a href="#work" onClick={(e) => handleSectionNavigation(e, '#work')}>Work</a>
          <a
            href="https://victorshell-3d.github.io/trikomi-react-demo/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-demo-link"
          >
            <span className="nav-demo-link__text">Demos</span>
            <span className="nav-demo-link__track" aria-hidden="true">
              <span className="nav-demo-link__bar" />
            </span>
          </a>
          <a href="#pricing" onClick={(e) => handleSectionNavigation(e, '#pricing')}>Pricing</a>
          <Link
            to="/partners"
            className={`nav-link--indigo ${isActivePath('/partners') ? 'nav-link--active' : ''}`}
          >
            Partners
          </Link>
          <Link
            to="/pilot"
            className={`nav-link--cyan ${isActivePath('/pilot') ? 'nav-link--active' : ''}`}
          >
            Pilot Program
          </Link>
          <Link
            to="/about-us"
            className={isActivePath('/about-us') ? 'nav-link--active' : ''}
          >
            About
          </Link>
          <Link
            to="/why-victorshell"
            className={`nav-link--pink ${isActivePath('/why-victorshell') ? 'nav-link--active' : ''}`}
          >
            Why Us
          </Link>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label="Toggle Dark/Light Mode"
            title={appStore.theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            onClick={appStore.toggleTheme}
          >
            {appStore.theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {!authStore.isAuthenticated && (
            <Link to="/login" className="cta-button secondary nav-login-link">
              Login
            </Link>
          )}

          <button type="button" className="cta-button primary desktop-cta" onClick={handlePrimaryAction}>
            {authStore.isAuthenticated ? 'Dashboard' : 'Get Started'}
          </button>

          <button
            type="button"
            className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} aria-hidden={!mobileMenuOpen}>
        <nav className="mobile-nav-links" aria-label="Mobile Navigation">
          <a href="#work" onClick={(e) => handleSectionNavigation(e, '#work')}>Work</a>
          <a
            href="https://victorshell-3d.github.io/trikomi-react-demo/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-demo-link"
          >
            <span className="nav-demo-link__text">Demos</span>
            <span className="nav-demo-link__track" aria-hidden="true">
              <span className="nav-demo-link__bar" />
            </span>
          </a>
          <a href="#pricing" onClick={(e) => handleSectionNavigation(e, '#pricing')}>Pricing</a>
          <Link to="/partners" className="nav-link--indigo" onClick={() => setMobileMenuOpen(false)}>Partners</Link>
          <Link to="/pilot" className="nav-link--cyan" onClick={() => setMobileMenuOpen(false)}>Pilot Program</Link>
          <Link to="/about-us" onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link to="/why-victorshell" className="nav-link--pink" onClick={() => setMobileMenuOpen(false)}>Why Us</Link>

          <div className="mobile-nav-divider" />

          {authStore.isAuthenticated ? (
            <button
              type="button"
              className="cta-button primary mobile-cta"
              onClick={() => {
                navigate('/dashboard');
                setMobileMenuOpen(false);
              }}
            >
              Dashboard →
            </button>
          ) : (
            <>
              <Link to="/login" className="mobile-nav-login" onClick={() => setMobileMenuOpen(false)}>
                Login
              </Link>
              <button type="button" className="cta-button primary mobile-cta" onClick={handlePrimaryAction}>
                Get Started
              </button>
            </>
          )}
        </nav>
      </div>
    </>
  );
});
