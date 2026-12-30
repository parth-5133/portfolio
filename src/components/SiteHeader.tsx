'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const THEME_STORAGE_KEY = 'parth_portfolio_theme';

export function SiteHeader() {
  const pathname = usePathname();
  const isProjects = pathname === '/projects';
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    } catch {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <header
      id="main-header"
      className={`header arch-header${scrolled ? ' scrolled' : ''}`}
    >
      <div className="arch-nav-frame" id="header-container">
        {/* Left: Brand + Architectural Nav Cells */}
        <div className="arch-nav-left">
          <Link href="/" className="arch-brand" id="brand-logo" aria-label="Parth Patel Home">
            <span>Parth Patel</span>
          </Link>

          <nav className="arch-nav-menu" aria-label="Main Navigation">
            <Link
              href="/projects"
              className={`arch-nav-link nav-link${isProjects ? ' is-current' : ''}`}
              id="nav-link-projects"
              aria-current={isProjects ? 'page' : undefined}
            >
              <span className="nav-corner nav-corner-tl" aria-hidden="true" />
              <span className="nav-corner nav-corner-tr" aria-hidden="true" />
              <span className="nav-corner nav-corner-bl" aria-hidden="true" />
              <span className="nav-corner nav-corner-br" aria-hidden="true" />
              <span>Projects</span>
            </Link>
            <Link href="/#services" className="arch-nav-link nav-link" id="nav-link-services">
              <span className="nav-corner nav-corner-tl" aria-hidden="true" />
              <span className="nav-corner nav-corner-tr" aria-hidden="true" />
              <span className="nav-corner nav-corner-bl" aria-hidden="true" />
              <span className="nav-corner nav-corner-br" aria-hidden="true" />
              <span>Services</span>
            </Link>
          </nav>
        </div>

        {/* Right: Theme Toggle + Availability Cell + Mobile Toggle */}
        <div className="arch-nav-right">
          <button
            type="button"
            className="arch-theme-btn"
            id="theme-toggle-btn"
            title="Toggle Light / Dark Theme"
            aria-label="Toggle Theme"
            onClick={toggleTheme}
          >
            <span className="material-symbols-outlined" id="theme-icon">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <Link href="/#contact" className="arch-availability-cell nav-link" id="nav-link-contact">
            <span className="arch-status-dot-wrap" aria-hidden="true">
              <span className="arch-status-halo" />
              <span className="arch-status-dot" />
            </span>
            <span>Available for work</span>
          </Link>

          <button
            type="button"
            id="mobile-toggle"
            className={`mobile-toggle arch-mobile-toggle${mobileMenuOpen ? ' is-active' : ''}`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        className="nav-scroll-progress"
        id="nav-scroll-progress"
        aria-hidden="true"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Minimal Mobile Drawer */}
      <div
        id="mobile-drawer"
        className={`mobile-drawer${mobileMenuOpen ? ' is-open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="mobile-nav-list">
          <Link href="/projects" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span className="mobile-link-inner">
              <span className="material-symbols-outlined">work</span>
              <span>Projects</span>
            </span>
            <span className="material-symbols-outlined chevron">chevron_right</span>
          </Link>
          <Link href="/#services" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span className="mobile-link-inner">
              <span className="material-symbols-outlined">design_services</span>
              <span>Services</span>
            </span>
            <span className="material-symbols-outlined chevron">chevron_right</span>
          </Link>
          <Link href="/#contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
            <span className="mobile-link-inner">
              <span className="material-symbols-outlined">mail</span>
              <span>Available for work</span>
            </span>
            <span className="material-symbols-outlined chevron">chevron_right</span>
          </Link>
        </div>

        <div className="mobile-drawer-footer">
          <button
            type="button"
            className="btn btn-secondary"
            id="mobile-theme-toggle-btn"
            style={{ width: '100%', justifyContent: 'space-between' }}
            onClick={() => {
              toggleTheme();
              setMobileMenuOpen(false);
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span className="material-symbols-outlined" id="mobile-theme-icon">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
              <span id="mobile-theme-text">
                {theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              </span>
            </span>
            <span
              className="material-symbols-outlined"
              style={{ fontSize: 16, color: 'var(--text-muted)' }}
            >
              swap_horiz
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
