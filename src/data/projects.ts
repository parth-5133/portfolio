export type ProjectCategory = 'all' | 'laravel' | 'react' | 'websites' | 'systems';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectMockup {
  gradient: string;
  icon: string;
  tag: string;
  title: string;
  subtitle: string;
}

export interface Project {
  id: string;
  title: string;
  categoryLabel: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  year: string;
  duration: string;
  organization: string;
  badge: string;
  mockup: ProjectMockup;
  summary: string;
  description: string;
  metrics: ProjectMetric[];
  stack: string[];
  highlights: string[];
  liveUrl?: string;
}

export const FILTER_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'laravel', label: 'PHP & Laravel' },
  { id: 'react', label: 'Next.js / React' },
  { id: 'websites', label: 'Websites' },
  { id: 'systems', label: 'CMS & HRMS' },
];

/**
 * Real project data synced from LinkedIn:
 * https://www.linkedin.com/in/patel-parth-9a3a88282/details/projects/
 */
export const PROJECTS: Project[] = [
  {
    id: 'aurelia-henna-artistry',
    title: 'Aurelia Henna Artistry Website',
    categoryLabel: 'Editorial Showcase Website',
    categories: ['websites'],
    year: '2026',
    duration: 'Nov 2026',
    organization: 'Independent Project',
    badge: 'Live Site',
    mockup: {
      gradient: 'from-[#1b1f26] via-[#2a1d14] to-[#ea6c11]',
      icon: 'spa',
      tag: 'LIVE WEBSITE',
      title: 'Aurelia Henna',
      subtitle: 'Bridal & Contemporary Mehndi',
    },
    summary:
      'A responsive web experience for showcasing henna designs and collecting appointment inquiries with warm espresso, terracotta, and gold tones.',
    description:
      'Aurelia Henna Artistry is a responsive web experience for showcasing henna designs and collecting appointment inquiries. It includes a home page, filterable gallery with a keyboard-navigable lightbox, services and pricing, and a booking form with validation and pre-filled links. The design pairs warm espresso, terracotta and gold tones with editorial imagery. Inquiry history is stored locally in the browser.',
    metrics: [
      { value: 'Nov 2026', label: 'Timeline' },
      { value: 'Live', label: 'Status' },
    ],
    stack: ['Responsive Design', 'Lightbox Gallery', 'Booking Form', 'Local Storage'],
    highlights: [
      'Filterable design gallery with keyboard-navigable lightbox',
      'Services and pricing showcase with editorial imagery',
      'Validated booking inquiry form with pre-filled links',
      'Inquiry history stored locally in the browser',
    ],
    liveUrl: 'https://aurelia-henna-artistry.vercel.app/',
  },
  {
    id: 'futureroots-academy',
    title: 'FutureRoots Academy – Private School Website',
    categoryLabel: 'Education Website',
    categories: ['react', 'websites'],
    year: '2026',
    duration: 'Sep 2026 – Present',
    organization: 'Independent Project',
    badge: 'Next.js',
    mockup: {
      gradient: 'from-[#111b19] via-[#143028] to-[#059669]',
      icon: 'school',
      tag: 'NEXT.JS SITE',
      title: 'FutureRoots',
      subtitle: 'Private K–10 School (Ages 5–15)',
    },
    summary:
      'Warm, responsive website for FutureRoots Academy serving students ages 5–15, designed to help parents explore the school and start enrollment.',
    description:
      'A website for FutureRoots Academy, a private school serving students ages 5–15. The goal is to help parents explore the school and take the first step toward enrollment. My solution: a warm, responsive design with clear navigation for Academics, Admissions, Campus and Student Life, separate sections for each school level, prominent tour and apply buttons, and simple, parent-friendly content.',
    metrics: [
      { value: 'Ages 5–15', label: 'Audience' },
      { value: 'Live', label: 'Status' },
    ],
    stack: ['Next.js', 'Responsive UI', 'Admissions Flow'],
    highlights: [
      'Clear navigation for Academics, Admissions, Campus & Student Life',
      'Dedicated sections for each school level (K–10)',
      'Prominent campus tour and apply call-to-action buttons',
      'Simple, warm, parent-friendly responsive content layout',
    ],
    liveUrl: 'https://future-roots-academy-website.vercel.app/',
  },
  {
    id: 'luxe-velocity',
    title: 'Luxe Velocity - Luxury Car Rental Platform',
    categoryLabel: 'Full Stack Web App',
    categories: ['laravel', 'react'],
    year: '2026',
    duration: 'Aug 2026 – Present',
    organization: 'Independent Project',
    badge: 'Featured',
    mockup: {
      gradient: 'from-[#0d1117] via-[#1e2430] to-[#475569]',
      icon: 'directions_car',
      tag: 'FULL STACK',
      title: 'Luxe Velocity',
      subtitle: 'Laravel API + React 19',
    },
    summary:
      'State-of-the-art luxury car rental platform built with a decoupled Laravel REST API backend and a dynamically animated React 19 + TypeScript frontend.',
    description:
      'Luxe Velocity is a state-of-the-art luxury car rental platform built using a modern decoupled architecture. It features a high-performance Laravel backend serving secure REST APIs alongside a dynamically animated React frontend.',
    metrics: [
      { value: 'React 19', label: 'Frontend' },
      { value: 'Laravel 10', label: 'Backend' },
    ],
    stack: ['React.js', 'TypeScript', 'Laravel', 'REST APIs', 'MySQL', 'Sanctum', 'Tailwind CSS v4'],
    highlights: [
      'Secure token-based authentication via Laravel Sanctum with profile & password reset flows',
      'Interactive vehicle catalog with real-time dynamic search, filtering & booking price estimation',
      'End-to-end booking engine with custom extras, sandbox payment gateway & PDF receipts',
      'Multi-stage driver verification with simulated OCR scanning & biometric checks',
      'Admin Control Panel for full CRUD management of vehicles, locations, users & reservations',
      'Fluid micro-animations built with Tailwind CSS v4 and Motion (Framer Motion)',
    ],
  },
  {
    id: 'portfolio-web-app',
    title: 'Full Stack Developer Portfolio & Web Application',
    categoryLabel: 'Portfolio & Web App',
    categories: ['react', 'websites'],
    year: '2026',
    duration: 'Aug 2026 – Present',
    organization: 'Parth Patel',
    badge: 'Live Site',
    mockup: {
      gradient: 'from-[#101828] via-[#162447] to-[#2563eb]',
      icon: 'terminal',
      tag: 'PORTFOLIO',
      title: 'Parth Patel',
      subtitle: 'Developer Portfolio & Tools',
    },
    summary:
      'Modern, high-performance developer portfolio website and interactive web application highlighting engineering capabilities, services, and architecture.',
    description:
      'Designed and engineered a modern, high-performance developer portfolio website and interactive web application to highlight full-stack engineering capabilities, custom services, and project technical architecture.',
    metrics: [
      { value: 'SEO Ready', label: 'JSON-LD' },
      { value: 'Live', label: 'Status' },
    ],
    stack: ['Next.js', 'Vite', 'SEO / JSON-LD', 'Dark/Light UI', 'Vercel'],
    highlights: [
      'Responsive interfaces with custom CSS design tokens, dark/light theme & micro-animations',
      'SEO optimized with Schema.org JSON-LD, Open Graph, canonical links, sitemap & robots.txt',
      'Interactive CLI terminal modal, AJAX-powered proposal form & PDF resume previewer',
      'Automated Vite production builds and Git CI/CD deployment on Vercel',
    ],
    liveUrl: 'https://parth-portfolio-56.vercel.app/',
  },
  {
    id: 'hebammenart-cms',
    title: 'CMS (Back-Office Management System)',
    categoryLabel: 'Enterprise CMS',
    categories: ['laravel', 'systems'],
    year: '2024',
    duration: 'Sep 2024 – Present',
    organization: 'Skysphere Infosoft LLP',
    badge: 'Production',
    mockup: {
      gradient: 'from-[#191326] via-[#2c1e4a] to-[#7c3aed]',
      icon: 'menu_book',
      tag: 'BACKOFFICE CMS',
      title: 'hebammenART®',
      subtitle: 'Courses • Attendance • PDFs',
    },
    summary:
      'Tailored back-office Content Management System for efficiently managing courses, students, teacher data, digital attendance, and automated PDF certificates.',
    description:
      'Developed a Content Management System (CMS) tailored for back-office operations to manage courses, students, and teacher data efficiently. This CMS enhances productivity by centralizing academic and administrative workflows while ensuring accuracy and automation in reporting.',
    metrics: [
      { value: 'Sep 2024', label: 'Started' },
      { value: 'Live', label: 'Production' },
    ],
    stack: ['PHP', 'grid 4 php', 'Mail Servers', 'MySQL', 'jQuery', 'AJAX'],
    highlights: [
      'Daily attendance tracking using digital signature authentication',
      'Automated PDF certificate generation and direct email delivery to students',
      'Event management module linked with courses, teachers, students & schedules',
      'Comprehensive reporting for attendance, fee receipts & performance tracking',
    ],
    liveUrl: 'https://backoffice.hebammenart.de/',
  },
  {
    id: 'skysphere-hrms',
    title: 'HRMS (Human Resource Management System)',
    categoryLabel: 'Enterprise HRMS',
    categories: ['laravel', 'systems'],
    year: '2024',
    duration: 'Jun 2024 – Present',
    organization: 'Skysphere Infosoft LLP',
    badge: 'Production',
    mockup: {
      gradient: 'from-[#0f1c20] via-[#113a45] to-[#0d9488]',
      icon: 'groups',
      tag: 'HRMS PORTAL',
      title: 'Skysphere HRMS',
      subtitle: 'Payroll • Leave • RBAC',
    },
    summary:
      'Comprehensive Human Resource Management System streamlining employee lifecycle management, payroll, leave tracking, and performance evaluations.',
    description:
      'Designed and developed a comprehensive Human Resource Management System (HRMS) to streamline employee lifecycle management, payroll, leave tracking, and performance evaluation. The system improves efficiency by automating routine HR processes and providing centralized employee data access. Implemented secure authentication, role-based access, and real-time reporting dashboards to support decision-making. Integrated notifications and document management features to ensure smooth internal communication and compliance.',
    metrics: [
      { value: 'Jun 2024', label: 'Started' },
      { value: 'Live', label: 'Production' },
    ],
    stack: ['Laravel', 'MySQL', 'Bootstrap / jQuery', 'REST API Development', 'AJAX', 'jQuery'],
    highlights: [
      'End-to-end employee lifecycle, payroll & leave tracking automation',
      'Secure authentication with role-based access control (RBAC)',
      'Real-time HR reporting dashboards for decision-making',
      'Integrated notifications and compliance document management',
    ],
    liveUrl: 'https://hrms.skysphereinfosoft.com',
  },
];
