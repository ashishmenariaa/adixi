import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' }
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  // Light / dark theme: the choice is kept in localStorage; public/index.html applies it before
  // the page draws, and App.css holds the dark colours (html[data-theme="dark"]).
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) { /* private mode */ }
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the phone menu when a page opens
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  const solid = scrolled || menuOpen;

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: scrolled ? 80 : 90,
        backgroundColor: solid ? 'rgba(255,255,255,0.96)' : 'transparent',
        backdropFilter: solid ? 'blur(10px)' : 'none',
        boxShadow: solid ? '0 8px 24px rgba(0,0,0,0.06)' : 'none',
        transition: 'all 0.3s ease',
        zIndex: 1000
      }}
    >
      <div
        className="nav-inner"
        style={{
          maxWidth: 1400,
          height: '100%',
          margin: '0 auto',
          padding: '0 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        {/* LOGO */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none' }}>
          <img
            src="/images/logo.png"
            alt="Adixi Engineering"
            style={{
              width: scrolled ? 48 : 56,
              height: scrolled ? 48 : 56,
              objectFit: 'contain',
              transition: 'all 0.3s ease'
            }}
          />

          <div>
            <div
              className="brand-title"
              style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: '-0.4px',
                lineHeight: 1.2,
                background: 'linear-gradient(135deg, #1e40af, #2563eb)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              ADIXI ENGINEERING
            </div>

            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: '#2563eb',
                letterSpacing: 1
              }}
            >
              SERVICES PRIVATE LIMITED
            </div>
          </div>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* NAV LINKS (desktop) */}
          <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: 34, marginRight: 16 }}>
            {LINKS.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* THEME TOGGLE */}
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDark(d => !d)}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={dark ? 'Light theme' : 'Dark theme'}
            style={iconButton}
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          {/* CTA */}
          <Link
            to="/careers"
            className="nav-cta"
            style={{
              padding: '12px 30px',
              borderRadius: 10,
              background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
              color: 'white',
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
              boxShadow: '0 10px 20px rgba(37,99,235,0.25)',
              transition: 'all 0.25s ease'
            }}
          >
            Apply Now
          </Link>

          {/* MENU BUTTON (phones) */}
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            style={{ ...iconButton, display: 'none' }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* PHONE MENU */}
      {menuOpen && (
        <div className="mobile-menu" style={{
          position: 'absolute', top: '100%', left: 0, right: 0, background: 'white',
          borderTop: '1px solid #e5e7eb', boxShadow: '0 16px 32px rgba(0,0,0,0.10)', padding: '8px 16px 16px'
        }}>
          {LINKS.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => 'mobile-link' + (isActive ? ' active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

const iconButton = {
  width: 42,
  height: 42,
  borderRadius: 10,
  border: '1px solid #e2e8f0',
  background: 'white',
  color: '#1e40af',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  flexShrink: 0
};

export default Navbar;
