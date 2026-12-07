import type { Metadata } from 'next';
import './globals.css';
import './performance.css';
import './hero-cinematic.css';
import './fleet-refresh.css';
import './services-premium.css';
import './about-premium.css';
import './pages-premium.css';
import './theme-completion.css';
import './fleet-featured.css';
import './home-sections.css';
import './home-natural.css';
import './responsive.css';
import './page-refinements.css';
import './solid-backgrounds.css';
import './mobile-hero.css';
import './card-borders.css';
import './mobile-layout.css';
import './spacing.css';
import './badges.css';
import './hero-realism.css';
import './vehicle-detail.css';
import './silver-red-black.css';
import './contact-ui.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactChannels from '@/components/ContactChannels';

export const metadata: Metadata = {
  title: 'Prestige Drives',
  description: 'Premium car rental services in Pakistan.',
  icons: {
    icon: [
      { url: '/prestige-icon-red-32.png?v=2', type: 'image/png', sizes: '32x32' },
      { url: '/prestige-icon-red-64.png?v=2', type: 'image/png', sizes: '64x64' },
      { url: '/prestige-icon-red-192.png?v=2', type: 'image/png', sizes: '192x192' }
    ],
    shortcut: '/favicon-red-silver.ico?v=2',
    apple: { url: '/prestige-icon-red-180.png?v=2', sizes: '180x180', type: 'image/png' }
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skipLink" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <ContactChannels floating />
      </body>
    </html>
  );
}
