import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#FAF9F5',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'Parth Patel Portfolio | PHP & Laravel Developer in Ahmedabad (Remote Worldwide)',
    template: '%s | Parth Patel',
  },
  description:
    'Parth Patel Portfolio — Professional PHP & Laravel Developer in Ahmedabad, India. Building scalable web applications, RESTful APIs & MySQL systems for clients in Ahmedabad & worldwide.',
  keywords: [
    'Parth Portfolio',
    'Parth Patel Portfolio',
    'Parth Patel',
    'PHP Developer in Ahmedabad',
    'Laravel Developer in Ahmedabad',
    'Remote PHP Developer',
    'Web Application Developer',
    'Freelance Laravel Developer',
    'Full Stack Developer Ahmedabad',
  ],
  authors: [{ name: 'Parth Patel' }],
  metadataBase: new URL('https://parth-portfolio-56.vercel.app'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://parth-portfolio-56.vercel.app/',
    siteName: 'Parth Patel Portfolio | PHP & Laravel Developer in Ahmedabad',
    title: 'Parth Patel Portfolio | PHP & Laravel Developer in Ahmedabad',
    description:
      'Professional PHP & Laravel Developer in Ahmedabad, India. Building scalable web applications, RESTful APIs & MySQL systems.',
    images: [{ url: '/assets/upscalemedia-transformed.png' }],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Parth Patel Portfolio | PHP & Laravel Developer in Ahmedabad',
    description:
      'Professional PHP & Laravel Developer in Ahmedabad, India. Building scalable web applications, RESTful APIs & MySQL systems.',
    images: ['/assets/upscalemedia-transformed.png'],
  },
  other: {
    'geo.region': 'IN-GJ',
    'geo.placename': 'Ahmedabad',
    'geo.position': '23.0225;72.5714',
    ICBM: '23.0225, 72.5714',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body>
        {/* Custom Interactive Cursor */}
        <div className="cursor-dot" aria-hidden="true" />
        <div className="cursor-follower" aria-hidden="true" />

        {/* Atmospheric Background Ambient Glows (Parallax Layers) */}
        <div className="ambient-glows" aria-hidden="true">
          <div className="ambient-parallax-layer" data-speed-y="0.16" data-speed-x="-0.03" data-mouse="20">
            <div className="ambient-orb orb-1" />
          </div>
          <div className="ambient-parallax-layer" data-speed-y="-0.20" data-speed-x="0.05" data-mouse="-24">
            <div className="ambient-orb orb-2" />
          </div>
          <div className="ambient-parallax-layer" data-speed-y="0.26" data-speed-x="-0.04" data-mouse="28">
            <div className="ambient-orb orb-3" />
          </div>
          <div className="ambient-parallax-layer" data-speed-y="-0.14" data-speed-x="0.03" data-mouse="-18">
            <div className="ambient-orb orb-4" />
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
