'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ABOUT_METRICS,
  CREDENTIALS,
  LOCATIONS,
  SERVICES,
  SKILL_CATEGORIES,
  TECH_MARQUEE,
  TYPEWRITER_WORDS,
} from '@/data/portfolio';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { initPortfolioAnimations } from '@/lib/portfolioAnimations';

const TICKER_ITEMS = [
  { text: '• PHP', cls: 'accent-green' },
  { text: '• LARAVEL V10', cls: '' },
  { text: '• MYSQL', cls: 'accent-mint' },
  { text: '• JAVASCRIPT', cls: '' },
  { text: '• JQUERY', cls: 'accent-green' },
  { text: '• ELECTRON.JS', cls: '' },
  { text: '• RESTFUL APIs', cls: 'accent-mint' },
  { text: '• AJAX', cls: '' },
  { text: '• GIT & GITHUB', cls: 'accent-green' },
  { text: '• POSTMAN', cls: '' },
  { text: '• HOSTINGER', cls: 'accent-mint' },
  { text: '• CPANEL', cls: '' },
  { text: '• VERCEL', cls: 'accent-green' },
  { text: '• RENDER', cls: '' },
  { text: '• THIRD-PARTY APIs', cls: 'accent-mint' },
  { text: '• RESEND', cls: '' },
  { text: '• BREVO', cls: 'accent-green' },
  { text: '• AI-ASSISTED DEVELOPMENT', cls: 'accent-mint' },
];

export function HomeClient() {
  // Hero typewriter state
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(TYPEWRITER_WORDS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  // Modals
  const [resumeOpen, setResumeOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Scroll back to top
  const [showBackToTop, setShowBackToTop] = useState(false);

  // CLI Terminal
  const [cliInput, setCliInput] = useState('');
  const [cliHistory, setCliHistory] = useState<{ type: 'cmd' | 'out'; text: string }[]>([
    { type: 'out', text: "Welcome to Parth Patel's interactive terminal v2.6." },
    { type: 'out', text: 'Type "help" to see available commands or "skills" to view tech stack.' },
  ]);

  // Contact form
  const [inquiry, setInquiry] = useState('project');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('hourly');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  // Typewriter animation
  useEffect(() => {
    const word = TYPEWRITER_WORDS[wordIndex];
    const delay = isDeleting ? 55 : charIndex === word.length ? 1800 : 95;
    const timer = window.setTimeout(() => {
      if (!isDeleting && charIndex < word.length) {
        setCharIndex((c) => c + 1);
      } else if (!isDeleting && charIndex === word.length) {
        setIsDeleting(true);
      } else if (isDeleting && charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % TYPEWRITER_WORDS.length);
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex]);

  // Initialize live canvas animations (hero aurora, footer galaxy, cursor, parallax)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      initPortfolioAnimations();
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);

  // Scroll listener
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Reveal observer so `.reveal` elements animate cleanly on scroll
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Escape closes modals
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setResumeOpen(false);
        setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('patelparth5133@gmail.com');
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleCliSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cmd = cliInput.trim().toLowerCase();
    if (!cmd) return;
    const next = [...cliHistory, { type: 'cmd' as const, text: cmd }];
    switch (cmd) {
      case 'help':
        next.push({ type: 'out', text: 'Commands: help, about, skills, projects, contact, clear' });
        break;
      case 'about':
        next.push({
          type: 'out',
          text: 'Parth Patel — PHP, Laravel & Full Stack Developer based in Ahmedabad (2+ yrs experience).',
        });
        break;
      case 'skills':
        next.push({
          type: 'out',
          text: 'Stack: PHP, Laravel, CodeIgniter, MySQL, JavaScript, jQuery, Next.js, React, REST APIs.',
        });
        break;
      case 'projects':
        next.push({
          type: 'out',
          text: '6 showcased projects at /projects (Aurelia Henna, FutureRoots, Luxe Velocity, Portfolio, CMS, HRMS).',
        });
        break;
      case 'contact':
        next.push({
          type: 'out',
          text: 'Email: patelparth5133@gmail.com | WhatsApp: +91 63550 48196',
        });
        break;
      case 'clear':
        setCliHistory([]);
        setCliInput('');
        return;
      default:
        next.push({ type: 'out', text: `Command not found: "${cmd}". Type "help".` });
    }
    setCliHistory(next);
    setCliInput('');
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({ ok: false, text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFeedback({ ok: false, text: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 10) {
      setFeedback({ ok: false, text: 'Please provide at least 10 characters detailing your request.' });
      return;
    }

    const inquiryLabels: Record<string, string> = {
      project: 'New Full Stack Project',
      laravel: 'Custom Laravel Engineering',
      audit: 'Code Audit / Performance Optimization',
      role: 'Full-Time / Contract Engineering Role',
      custom: 'Other Consultation',
    };

    const budgetLabels: Record<string, string> = {
      hourly: 'Hourly Based',
      fixed: 'Fixed Price Based',
      monthly: 'Monthly Salary Based',
    };

    setSubmitting(true);
    try {
      const cleanName = name.trim();
      const cleanEmail = email.trim();
      const cleanInquiry = inquiryLabels[inquiry] || inquiry;
      const cleanBudget = budgetLabels[budget] || budget;
      const cleanMessage = message.trim();

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          inquiry: cleanInquiry,
          budget: cleanBudget,
          message: cleanMessage,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        fallback?: string;
        recipient?: string;
        message?: string;
      };

      // If server has no RESEND_API_KEY, submit directly from browser to FormSubmit
      if (data.fallback === 'formsubmit') {
        const recipient = data.recipient || 'patelparth5133@gmail.com';
        const fsRes = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            inquiry_category: cleanInquiry,
            budget_scope: cleanBudget,
            message: cleanMessage,
            _subject: `New Project Proposal from ${cleanName}`,
            _template: 'table',
            _captcha: 'false',
            _replyto: cleanEmail,
          }),
        });

        const fsData = (await fsRes.json().catch(() => ({}))) as {
          success?: string | boolean;
          message?: string;
        };

        const fsOk = fsRes.ok && (fsData.success === true || fsData.success === 'true');
        if (!fsOk) {
          const rawMessage = fsData.message || '';
          const needsActivation = /activation|confirm|activate/i.test(rawMessage);
          setFeedback({
            ok: false,
            text: needsActivation
              ? `FormSubmit requires one-time activation! Please open ${recipient} (check Spam too) and click "Activate Form", then retry.`
              : rawMessage || `Unable to send message automatically. Please email directly at ${recipient}.`,
          });
          return;
        }

        setFeedback({
          ok: true,
          text: `Thank you, ${cleanName}! Your proposal has been sent to ${recipient}.`,
        });
        setName('');
        setEmail('');
        setMessage('');
        setInquiry('project');
        setBudget('hourly');
        return;
      }

      if (!res.ok || !data.ok) {
        setFeedback({
          ok: false,
          text:
            data.message ||
            'Unable to send message automatically. Please email directly at patelparth5133@gmail.com.',
        });
        return;
      }

      setFeedback({
        ok: true,
        text:
          data.message ||
          `Thank you, ${cleanName}! Your proposal has been sent to patelparth5133@gmail.com.`,
      });
      setName('');
      setEmail('');
      setMessage('');
      setInquiry('project');
      setBudget('hourly');
    } catch {
      setFeedback({
        ok: false,
        text: 'Network error while sending message. Please email directly at patelparth5133@gmail.com.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const displayWord = TYPEWRITER_WORDS[wordIndex].slice(0, charIndex);

  return (
    <>
      <SiteHeader />

      <main>
        {/* SECTION 1: HERO SECTION (Exact Architectural Live UI) */}
        <section id="hero" className="hero-section hero-arch-section">
          <div className="hero-bottom-aura" aria-hidden="true" />
          <canvas id="hero-aurora-canvas" className="hero-aurora-canvas" aria-hidden="true" />

          <div className="hero-arch-frame">
            <div className="hero-arch-left">
              <div className="hero-arch-copy">
                <div className="hero-arch-eyebrow">
                  Parth Patel Portfolio · PHP &amp; Laravel Developer in Ahmedabad
                </div>

                <h1 className="hero-arch-title" id="hero-heading">
                  <span className="hero-arch-static">I engineer web systems that</span>
                  <span className="hero-arch-typewriter-line">
                    <span
                      id="hero-typewriter-word"
                      className="hero-typewriter-word"
                      style={{ color: '#ea6c11' }}
                    >
                      {displayWord}
                    </span>
                    <span className="hero-typewriter-cursor" aria-hidden="true">
                      |
                    </span>
                  </span>
                </h1>

                <p className="hero-arch-subtitle" id="hero-description">
                  Professional PHP &amp; Laravel Developer in Ahmedabad with 2+ years of experience
                  building scalable web applications, RESTful APIs, and MySQL systems for clients
                  in Gujarat &amp; worldwide.
                </p>
              </div>

              <div className="hero-arch-actions" id="hero-cta-buttons">
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="hero-arch-cta"
                  id="hero-cta-resume"
                >
                  <span className="cta-corner cta-corner-tl" aria-hidden="true" />
                  <span className="cta-corner cta-corner-tr" aria-hidden="true" />
                  <span className="cta-corner cta-corner-bl" aria-hidden="true" />
                  <span className="cta-corner cta-corner-br" aria-hidden="true" />
                  <span className="cta-label">View Resume</span>
                  <span className="cta-arrow-swap" aria-hidden="true">
                    <svg
                      className="arrow-default"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                    <svg
                      className="arrow-hover"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            <div className="hero-arch-right">
              <div className="hero-arch-portrait">
                <img
                  id="developer-profile-photo"
                  src="/assets/upscalemedia-transformed.png"
                  alt="Parth Patel - Full Stack & PHP Developer in Ahmedabad"
                />
                <div className="hero-portrait-grid-overlay" aria-hidden="true" />
              </div>

              <div className="hero-arch-metrics" aria-label="Key Career Metrics">
                <div className="hero-metric-cell">
                  <div className="hero-metric-num">
                    <span className="hero-countup">2</span>
                    <span className="hero-metric-plus">+</span>
                  </div>
                  <div className="hero-metric-label">YEARS EXPERIENCE</div>
                </div>

                <div className="hero-metric-cell">
                  <div className="hero-metric-num">
                    <span className="hero-countup">10</span>
                    <span className="hero-metric-plus">+</span>
                  </div>
                  <div className="hero-metric-label">WEB PROJECTS</div>
                </div>

                <div className="hero-metric-cell">
                  <div className="hero-metric-num">
                    <span className="hero-countup">9</span>
                    <span className="hero-metric-plus">+</span>
                  </div>
                  <div className="hero-metric-label">CORE TECHNOLOGIES</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bordered Tech Stack Marquee Strip Directly Beneath Hero */}
        <div className="hero-tech-marquee-strip" aria-label="Core Technologies">
          <div className="hero-tech-marquee-track">
            <div className="hero-tech-marquee-group">
              {TECH_MARQUEE.map((item) => (
                <span key={`a-${item.name}`} style={{ display: 'contents' }}>
                  <span className="hero-marquee-item">
                    <img src={item.icon} alt={item.name} />
                    {item.name}
                  </span>
                  <span
                    className="hero-marquee-dot"
                    style={{ background: item.dot }}
                  />
                </span>
              ))}
            </div>
            <div className="hero-tech-marquee-group" aria-hidden="true">
              {TECH_MARQUEE.map((item) => (
                <span key={`b-${item.name}`} style={{ display: 'contents' }}>
                  <span className="hero-marquee-item">
                    <img src={item.icon} alt="" />
                    {item.name}
                  </span>
                  <span
                    className="hero-marquee-dot"
                    style={{ background: item.dot }}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* SECTION 2: ABOUT */}
        <section id="about" className="section section-alt">
          <div className="container about-grid">
            <div className="about-text-content reveal">
              <div>
                <div className="section-tag">
                  <span className="material-symbols-outlined">psychology</span>
                  <span>PROFESSIONAL PROFILE</span>
                </div>
                <h2 className="section-title">
                  Professional PHP Developer in Ahmedabad Building Reliable Web Applications.
                </h2>
              </div>

              <p>
                Hi, I am <strong>Parth Patel</strong> (also known as <em>Patel Parth</em>), a
                dedicated <strong>PHP Developer in Ahmedabad</strong> with 2+ years of professional
                experience developing robust web applications, RESTful APIs, database architectures,
                and business management software. Based in Ahmedabad, Gujarat, I work primarily with
                PHP, Laravel, MySQL, JavaScript, and modern web technologies.
              </p>
              <p>
                During my professional career as a <strong>PHP developer</strong>, I have worked on
                10+ web development projects across diverse industries. My core expertise covers
                backend architecture, third-party API integration, database schema optimization, and
                delivering clean, maintainable web solutions tailored to business goals.
              </p>

              <div>
                <Link href="/projects" className="btn-link" id="about-cta-link">
                  <span>View My Projects</span>
                  <span className="material-symbols-outlined">chevron_right</span>
                </Link>
              </div>
            </div>

            <div className="metrics-grid reveal">
              {ABOUT_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`metric-card${idx % 2 === 1 ? ' accent-mint' : ''}`}
                >
                  <div className="metric-icon-box">
                    <span className="material-symbols-outlined">{metric.icon}</span>
                  </div>
                  <div>
                    <div className="metric-value">{metric.value}</div>
                    <div className="metric-label">{metric.label}</div>
                    <div className="metric-sub">{metric.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: SKILLS */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header center reveal">
              <div className="section-tag">
                <span className="material-symbols-outlined">layers</span>
                <span>CAPABILITIES</span>
              </div>
              <h2 className="section-title">Technical Expertise &amp; Modern Tooling</h2>
              <p className="section-desc">
                Comprehensive web development tech stack and tools utilized by PHP Developer Parth
                Patel for building fast, secure, and production-ready applications in Ahmedabad and
                beyond.
              </p>
            </div>

            <div className="skills-grid reveal">
              {SKILL_CATEGORIES.map((cat, idx) => (
                <div
                  key={cat.title}
                  className={`skill-category-card${idx % 2 === 1 ? ' mint' : ''}`}
                >
                  <div className="skill-card-header">
                    <div className="skill-icon-wrap">
                      <span className="material-symbols-outlined">{cat.icon}</span>
                    </div>
                    <h3 className="skill-category-title">{cat.title}</h3>
                    <p className="skill-category-desc">{cat.desc}</p>
                  </div>
                  <div className="skill-tags-wrap">
                    {cat.tags.map((tag) => (
                      <span key={tag} className="skill-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="marquee-container reveal">
              <div className="marquee-content">
                {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                  <span key={`${item.text}-${idx}`} className={`marquee-item ${item.cls}`}>
                    {item.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: SERVICES */}
        <section id="services" className="section section-alt">
          <div className="container">
            <div className="section-header-split reveal">
              <div>
                <div className="section-tag">
                  <span className="material-symbols-outlined">handshake</span>
                  <span>FOR CLIENTS &amp; FOUNDERS</span>
                </div>
                <h2 className="section-title">Specialized Development Services</h2>
                <p className="section-desc">
                  Tailored engineering services for fast-moving startups, scale-ups, and established
                  digital agencies.
                </p>
              </div>
              <a href="#contact" className="btn-link">
                <span>Request a Project Quote</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>

            <div className="services-grid">
              {SERVICES.map((svc, idx) => (
                <div
                  key={svc.title}
                  className={`service-card reveal${idx % 2 === 1 ? ' mint' : ''}`}
                >
                  <div className="service-icon-box">
                    <span className="material-symbols-outlined">{svc.icon}</span>
                  </div>
                  <h3 className="service-title">{svc.title}</h3>
                  <p className="service-desc">{svc.desc}</p>
                </div>
              ))}
            </div>

            <div className="services-hook-banner reveal">
              <div className="banner-left">
                <div className="banner-icon">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <div>
                  <div className="banner-title">Have a project or deadline in mind?</div>
                  <div className="banner-desc">
                    Let&apos;s discuss your timeline, specs, and engineering milestones.
                  </div>
                </div>
              </div>
              <a href="#contact" className="btn btn-primary">
                Let&apos;s Talk
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 5: LOCATIONS */}
        <section id="locations" className="section">
          <div className="container">
            <div className="section-header center reveal">
              <div className="section-tag">
                <span className="material-symbols-outlined">location_on</span>
                <span>GEOGRAPHIC RELEVANCE</span>
              </div>
              <h2 className="section-title">Serving Clients Across Gujarat &amp; Remotely</h2>
              <p className="section-desc">
                Based in Gujarat, providing full stack web development services for companies,
                startups, and remote teams.
              </p>
            </div>

            <div className="metrics-grid reveal">
              {LOCATIONS.map((loc, idx) => (
                <div
                  key={loc.title}
                  className={`metric-card${idx === 2 ? ' accent-mint' : ''}`}
                >
                  <div className="metric-icon-box">
                    <span className="material-symbols-outlined">{loc.icon}</span>
                  </div>
                  <div>
                    <div className="metric-value" style={{ fontSize: 20 }}>
                      {loc.title}
                    </div>
                    <div className="metric-label">{loc.label}</div>
                    <div className="metric-sub">{loc.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: CREDENTIALS */}
        <section className="section">
          <div className="container">
            <div className="section-header center reveal">
              <div className="section-tag">
                <span className="material-symbols-outlined">verified_user</span>
                <span>DEV CREDENTIALS</span>
              </div>
              <h2 className="section-title">Why Teams &amp; Clients Partner With Me</h2>
              <p className="section-desc">
                Beyond writing code, I bring ownership, predictable velocity, and senior engineering
                clarity to your roadmap.
              </p>
            </div>

            <div className="credentials-grid">
              {CREDENTIALS.map((cred, idx) => (
                <div
                  key={cred.title}
                  className={`credential-card reveal${idx % 2 === 1 ? ' mint' : ''}`}
                >
                  <div className="credential-header">
                    <span className="material-symbols-outlined">{cred.icon}</span>
                    <span>{cred.title}</span>
                  </div>
                  <p className="credential-desc">{cred.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: RECRUITER RESUME CALLOUT */}
        <section className="section section-alt">
          <div className="container">
            <div className="recruiter-callout-card reveal">
              <div className="recruiter-info">
                <span className="recruiter-badge">HIRING RECRUITERS &amp; TECH LEADS</span>
                <h2 className="recruiter-title">Looking for a seasoned Full Stack Engineer?</h2>
                <p className="recruiter-desc">
                  Download my updated developer CV with full project breakdowns, technical
                  references, and architectural credentials. Available for immediate interview
                  scheduling.
                </p>
              </div>
              <div className="recruiter-actions">
                <a
                  href="/assets/CURRICULUM_VITAE_PARTH.pdf"
                  download="CURRICULUM_VITAE_PARTH.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  id="recruiter-cv-download"
                >
                  <span className="material-symbols-outlined">download</span>
                  <span>Download Resume (PDF)</span>
                </a>
                <a href="#contact" className="btn btn-secondary">
                  Schedule Intro Call
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 9: CONTACT */}
        <section id="contact" className="section section-alt">
          <div className="container contact-grid">
            <div className="contact-info-col reveal">
              <div>
                <div className="section-tag">
                  <span className="material-symbols-outlined">alternate_email</span>
                  <span>GET IN TOUCH</span>
                </div>
                <h2 className="section-title">
                  Let&apos;s Build Something Exceptional Together.
                </h2>
                <p className="section-desc">
                  Have a product to build, an existing system to optimize, or an engineering role to
                  fill? Reach out and I&apos;ll get back to you within 24 hours.
                </p>
              </div>

              <div className="contact-channels">
                <a
                  href="https://wa.me/916355048196?text=Hi%20Parth,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="channel-card"
                  title="Chat directly on WhatsApp"
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    className="channel-icon"
                    style={{ background: 'rgba(37, 211, 102, 0.12)', color: '#25D366' }}
                  >
                    <svg className="social-svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                  </div>
                  <div className="channel-details">
                    <div className="channel-label">WhatsApp (Direct Chat)</div>
                    <span className="channel-val">+91 63550 48196</span>
                  </div>
                </a>

                <div
                  className="channel-card copy-email-btn"
                  style={{ cursor: 'pointer' }}
                  title="Click to copy email address"
                  onClick={handleCopyEmail}
                >
                  <div className="channel-icon">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div className="channel-details">
                    <div className="channel-label">Direct Email (Click to copy)</div>
                    <span className="channel-val">patelparth5133@gmail.com</span>
                  </div>
                </div>

                <div className="channel-card">
                  <div className="channel-icon mint">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div className="channel-details">
                    <div className="channel-label">Location &amp; Working Hours</div>
                    <div className="channel-val">UTC+5:30 (IST) • Global Remote Flexible</div>
                  </div>
                </div>

                <div className="channel-card">
                  <div className="channel-icon">
                    <span className="material-symbols-outlined">hub</span>
                  </div>
                  <div className="channel-details">
                    <div className="channel-label">Professional Networks</div>
                    <div className="social-links-inline">
                      <a href="https://github.com/parth-5133" target="_blank" rel="noopener noreferrer">
                        GitHub
                      </a>
                      <span>•</span>
                      <a
                        href="https://www.linkedin.com/in/patel-parth-9a3a88282"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-card reveal">
              <div className="contact-form-header">
                <div className="form-header-title">
                  <div className="form-header-badge">
                    <span className="material-symbols-outlined">terminal</span>
                    <span>DIRECT INQUIRY</span>
                  </div>
                  <h3 className="form-header-heading">Send a Proposal</h3>
                </div>
                <div className="form-status-indicator">
                  <span className="status-dot pulse" />
                  <span className="status-text">Average response: &lt; 24 hrs</span>
                </div>
              </div>

              <div className="quick-inquiry-section">
                <div className="quick-inquiry-label">Select Project Scope:</div>
                <div className="quick-inquiry-chips" id="quick-inquiry-chips">
                  {[
                    { value: 'project', icon: 'layers', label: 'Full Stack App' },
                    { value: 'laravel', icon: 'database', label: 'Laravel / Backend' },
                    { value: 'audit', icon: 'speed', label: 'Performance Audit' },
                    { value: 'role', icon: 'badge', label: 'Full-time / Contract' },
                  ].map((chip) => (
                    <button
                      key={chip.value}
                      type="button"
                      className={`inquiry-chip${inquiry === chip.value ? ' is-active' : ''}`}
                      onClick={() => setInquiry(chip.value)}
                    >
                      <span className="material-symbols-outlined">{chip.icon}</span>
                      <span>{chip.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <form id="contact-form" onSubmit={handleContactSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">
                      <span>Your Name</span>
                      <span className="req-star">*</span>
                    </label>
                    <div className="input-with-icon">
                      <span className="material-symbols-outlined input-icon">person</span>
                      <input
                        type="text"
                        id="contact-name"
                        className="form-input"
                        placeholder="e.g. Alex Morgan"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">
                      <span>Email Address</span>
                      <span className="req-star">*</span>
                    </label>
                    <div className="input-with-icon">
                      <span className="material-symbols-outlined input-icon">mail</span>
                      <input
                        type="email"
                        id="contact-email"
                        className="form-input"
                        placeholder="e.g. alex@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-inquiry" className="form-label">
                      <span>Inquiry Category</span>
                    </label>
                    <div className="select-with-icon">
                      <span className="material-symbols-outlined input-icon">category</span>
                      <select
                        id="contact-inquiry"
                        className="form-select appearance-none"
                        value={inquiry}
                        onChange={(e) => setInquiry(e.target.value)}
                      >
                        <option value="project">New Full Stack Project</option>
                        <option value="laravel">Custom Laravel Engineering</option>
                        <option value="audit">Code Audit / Performance Optimization</option>
                        <option value="role">Full-Time / Contract Engineering Role</option>
                        <option value="custom">Other Consultation</option>
                      </select>
                      <span className="material-symbols-outlined select-arrow">expand_more</span>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-budget" className="form-label">
                      <span>Estimated Budget / Scope</span>
                    </label>
                    <div className="select-with-icon">
                      <span className="material-symbols-outlined input-icon">payments</span>
                      <select
                        id="contact-budget"
                        className="form-select appearance-none"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                      >
                        <option value="hourly">Hourly Based</option>
                        <option value="fixed">Fixed Price Based</option>
                        <option value="monthly">Monthly Salary Based</option>
                      </select>
                      <span className="material-symbols-outlined select-arrow">expand_more</span>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <div className="form-label-row">
                    <label htmlFor="contact-message" className="form-label">
                      <span>Project Details &amp; Objectives</span>
                      <span className="req-star">*</span>
                    </label>
                    <span className="char-count">{message.length} / 1000</span>
                  </div>
                  <div className="textarea-wrapper">
                    <textarea
                      id="contact-message"
                      className="form-textarea"
                      placeholder="Describe your project goals, timelines, current tech stack, or engineering specs..."
                      maxLength={1000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary btn-submit"
                  id="contact-submit-btn"
                >
                  <span className="material-symbols-outlined btn-submit-icon">
                    {submitting ? 'sync' : 'send'}
                  </span>
                  <span className="btn-submit-text">
                    {submitting ? 'Sending Proposal...' : 'Send Message'}
                  </span>
                  <span className="material-symbols-outlined btn-submit-arrow">arrow_forward</span>
                </button>

                <div className="form-trust-banner">
                  <div className="trust-item">
                    <span className="material-symbols-outlined">lock</span>
                    <span>100% Confidential</span>
                  </div>
                  <span className="trust-dot">•</span>
                  <div className="trust-item">
                    <span className="material-symbols-outlined">mark_email_read</span>
                    <span>Direct Inbox</span>
                  </div>
                  <span className="trust-dot">•</span>
                  <div className="trust-item">
                    <span className="material-symbols-outlined">verified</span>
                    <span>No Spam Guarantee</span>
                  </div>
                </div>

                {feedback && (
                  <div
                    id="form-feedback"
                    className={`form-feedback-banner ${feedback.ok ? 'success' : 'error'}`}
                    style={{ display: 'flex' }}
                  >
                    <span className="material-symbols-outlined">
                      {feedback.ok ? 'check_circle' : 'error'}
                    </span>
                    <div>{feedback.text}</div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        onOpenResume={() => setResumeOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Floating Buttons Stack (Back to top + WhatsApp cleanly separated) */}
      <div className="floating-stack">
        <button
          type="button"
          id="back-to-top"
          className={`back-to-top-btn${showBackToTop ? ' is-visible' : ''}`}
          title="Back to top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="material-symbols-outlined">expand_less</span>
        </button>

        <a
          href="https://wa.me/916355048196?text=Hi%20Parth,%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float-btn"
          id="whatsapp-float-btn"
          aria-label="Chat with Parth Patel on WhatsApp (+91 6355048196)"
          title="Chat on WhatsApp"
        >
          <span className="whatsapp-float-ripple" aria-hidden="true" />
          <span className="whatsapp-float-badge">Chat on WhatsApp</span>
          <svg
            className="whatsapp-icon"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        </a>
      </div>

      {/* Resume Preview Modal */}
      {resumeOpen && (
        <div
          id="resume-modal"
          className="modal-overlay is-active"
          role="dialog"
          aria-modal="true"
          aria-label="Parth Patel Resume"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="modal-content"
            style={{
              maxWidth: 920,
              width: '95%',
              maxHeight: '90vh',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              id="close-resume-modal"
              aria-label="Close resume modal"
              onClick={() => setResumeOpen(false)}
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div
              style={{
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: 16,
                marginBottom: 16,
                paddingRight: 48,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 12,
                }}
              >
                <div>
                  <h2
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 22,
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      margin: 0,
                    }}
                  >
                    Parth Patel — Curriculum Vitae
                  </h2>
                  <div
                    style={{
                      color: 'var(--primary)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 13,
                      marginTop: 4,
                    }}
                  >
                    PHP Developer • 2+ Years Professional Experience
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  <a
                    href="/assets/CURRICULUM_VITAE_PARTH.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                      open_in_new
                    </span>
                    <span>Open in Tab</span>
                  </a>
                  <a
                    href="/assets/CURRICULUM_VITAE_PARTH.pdf"
                    download="CURRICULUM_VITAE_PARTH.pdf"
                    className="btn btn-primary btn-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
                      download
                    </span>
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>

            <div
              className="resume-iframe-container"
              style={{
                width: '100%',
                height: '75vh',
                minHeight: 500,
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                border: '1px solid var(--border-card)',
                background: '#ffffff',
              }}
            >
              <iframe
                src="/assets/CURRICULUM_VITAE_PARTH.pdf#toolbar=1&navpanes=0&view=FitH"
                style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
                title="Parth Patel Resume PDF"
              />
            </div>
          </div>
        </div>
      )}

      {/* Interactive Terminal Drawer */}
      {terminalOpen && (
        <div
          id="terminal-modal"
          className="modal-overlay terminal-modal is-active"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Developer Console"
          onClick={() => setTerminalOpen(false)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              id="close-terminal-modal"
              aria-label="Close terminal"
              onClick={() => setTerminalOpen(false)}
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div className="cli-window">
              <div
                style={{
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingBottom: 10,
                  marginBottom: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div className="window-dots">
                  <span className="dot-red" />
                  <span className="dot-yellow" />
                  <span className="dot-green" />
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  parth@dev-cluster:~ (interactive terminal)
                </span>
              </div>

              <div className="cli-output" id="cli-output">
                {cliHistory.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      color: item.type === 'cmd' ? 'var(--secondary)' : undefined,
                      marginBottom: 4,
                    }}
                  >
                    {item.type === 'cmd' ? `visitor@parth.dev:~$ ${item.text}` : item.text}
                  </div>
                ))}
              </div>

              <form onSubmit={handleCliSubmit} className="cli-prompt-line">
                <span>visitor@parth.dev:~$</span>
                <input
                  autoFocus
                  type="text"
                  id="cli-input"
                  className="cli-input"
                  placeholder="type a command..."
                  autoComplete="off"
                  spellCheck={false}
                  value={cliInput}
                  onChange={(e) => setCliInput(e.target.value)}
                />
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
