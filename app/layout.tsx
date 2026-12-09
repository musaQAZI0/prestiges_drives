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
import MetaPixel from '@/components/MetaPixel';

export const metadata: Metadata = {
  metadataBase: new URL('https://prestigedrives.pk'),
  title: {
    default: 'Prestige Drives | Premium Car Rental in Pakistan',
    template: '%s | Prestige Drives'
  },
  description: 'Premium car rental, chauffeur-driven vehicles, airport transfers and private journeys across Pakistan.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: 'https://prestigedrives.pk/',
    siteName: 'Prestige Drives',
    title: 'Prestige Drives | Premium Car Rental in Pakistan',
    description: 'Premium car rental and chauffeur-driven travel across Pakistan.',
    images: [{ url: '/assets/optimized/heroes/home-hero.webp', width: 1920, height: 1080, alt: 'Prestige Drives premium vehicle service' }]
  },
  twitter: { card: 'summary_large_image', title: 'Prestige Drives | Premium Car Rental in Pakistan', description: 'Premium car rental and chauffeur-driven travel across Pakistan.', images: ['/assets/optimized/heroes/home-hero.webp'] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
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
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: 'Prestige Drives',
    url: 'https://prestigedrives.pk',
    logo: 'https://prestigedrives.pk/assets/optimized/logo/prestige-drives-logo-header.webp',
    description: 'Premium car rental and chauffeur-driven travel across Pakistan.',
    areaServed: 'Pakistan',
    serviceType: ['Car rental', 'Chauffeur service', 'Airport transfers', 'Private journeys']
  };
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <MetaPixel />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <a className="skipLink" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <ContactChannels floating />
      </body>
    </html>
  );
}
