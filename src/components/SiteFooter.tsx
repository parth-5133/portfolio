'use client';

import Link from 'next/link';

interface SiteFooterProps {
  onOpenResume?: () => void;
  onOpenTerminal?: () => void;
}

const CORE_STACK = [
  'Laravel 11',
  'PHP 8.3',
  'MySQL / InnoDB',
  'RESTful APIs',
  'Vue.js / React.js',
  'Git & GitHub',
  'HTML / CSS / JS',
];

export function SiteFooter({ onOpenResume, onOpenTerminal }: SiteFooterProps) {
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('patelparth5133@gmail.com');
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <footer className="footer">
      <div className="footer-glow-bar" />
      <canvas id="footer-galaxy-canvas" className="footer-galaxy-canvas" aria-hidden="true" />

      <div className="container">
        <div className="footer-grid">
          {/* Col 1: Brand & Bio */}
          <div className="footer-col footer-col-brand">
            <Link href="/" className="footer-brand-header">
              <div className="brand-monogram">
                <span className="monogram-bracket">&lt;</span>
                <span className="monogram-text">P</span>
                <span className="monogram-slash">/</span>
                <span className="monogram-bracket">&gt;</span>
              </div>
              <div className="footer-brand-title">
                <div className="footer-brand-name">Parth Patel</div>
                <div className="footer-brand-subtitle">Full Stack Developer</div>
              </div>
            </Link>

            <p className="footer-bio">
              Engineering resilient backend architectures, robust Laravel &amp; MySQL systems, and
              reactive interfaces with deterministic precision.
            </p>

            <div className="footer-status-pill">
              <span className="status-dot pulse" />
              <span>Available for Freelance &amp; Full-Time</span>
            </div>

            <div className="footer-social-row">
              <a
                href="https://wa.me/916355048196?text=Hi%20Parth,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                title="Chat on WhatsApp"
                aria-label="Chat on WhatsApp"
              >
                <svg className="social-svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </a>
              <a
                href="https://github.com/parth-5133"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <svg className="social-svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/patel-parth-9a3a88282"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <svg className="social-svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <button
                type="button"
                className="footer-social-btn copy-email-btn"
                title="Copy Email Address"
                aria-label="Copy Email"
                onClick={handleCopyEmail}
              >
                <span className="material-symbols-outlined">mail</span>
              </button>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="footer-col">
            <div className="footer-col-title">Navigation</div>
            <ul className="footer-menu">
              <li>
                <Link href="/" className="footer-link">
                  <span className="material-symbols-outlined">home</span>
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/projects" className="footer-link">
                  <span className="material-symbols-outlined">work</span>
                  <span>Projects</span>
                </Link>
              </li>
              <li>
                <Link href="/#about" className="footer-link">
                  <span className="material-symbols-outlined">person</span>
                  <span>About</span>
                </Link>
              </li>
              <li>
                <Link href="/#skills" className="footer-link">
                  <span className="material-symbols-outlined">code</span>
                  <span>Skills &amp; Stack</span>
                </Link>
              </li>
              <li>
                <Link href="/#services" className="footer-link">
                  <span className="material-symbols-outlined">design_services</span>
                  <span>Services</span>
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="footer-link">
                  <span className="material-symbols-outlined">mail</span>
                  <span>Get in Touch</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Core Stack */}
          <div className="footer-col">
            <div className="footer-col-title">Core Stack</div>
            <div className="footer-tags">
              {CORE_STACK.map((tag) => (
                <span key={tag} className="footer-tag-item">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Col 4: Interactive Tools */}
          <div className="footer-col footer-col-actions">
            <div className="footer-col-title">Interactive Tools</div>
            <p className="footer-action-desc">
              Explore built-in interactive tools in this portfolio:
            </p>
            <div className="footer-action-buttons">
              {onOpenTerminal && (
                <button
                  type="button"
                  className="footer-tool-btn trigger-terminal"
                  onClick={onOpenTerminal}
                >
                  <span className="material-symbols-outlined">terminal</span>
                  <span>Launch CLI Terminal</span>
                </button>
              )}
              {onOpenResume ? (
                <button
                  type="button"
                  className="footer-tool-btn trigger-resume"
                  onClick={onOpenResume}
                >
                  <span className="material-symbols-outlined">description</span>
                  <span>View Full Resume</span>
                </button>
              ) : (
                <a
                  href="/assets/CURRICULUM_VITAE_PARTH.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-tool-btn"
                >
                  <span className="material-symbols-outlined">description</span>
                  <span>View Full Resume</span>
                </a>
              )}
              <Link href="/#contact" className="footer-hire-cta">
                <span>Start a Project</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Big Typography & Glow Banner */}
      <div className="footer-hero-banner">
        <div className="footer-hero-glow" aria-hidden="true" />
        <div className="footer-big-text-track" aria-hidden="true">
          <h2 className="footer-big-text">LET&apos;S WORK TOGETHER</h2>
        </div>
        <div className="container footer-banner-content">
          <div className="footer-copyright-row">
            <span className="copyright">© Copyright 2026. All rights reserved.</span>
            <span className="footer-note">Designed &amp; Developed by Parth Patel</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
