import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/site';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline} · ${SITE.city}, ${SITE.country}`,
    template: `%s · ${SITE.name}`,
  },
  description: `${SITE.name} in ${SITE.city}, ${SITE.country}. ${SITE.tagline}. Quality pre-owned and brand new vehicles — Toyota, Honda, Mercedes-Benz and more. Call ${SITE.phoneDisplay}.`,
  keywords: [
    'car dealership Takoradi',
    'cars for sale Ghana',
    'Toyota Takoradi',
    'Honda Takoradi',
    'Mercedes Benz Ghana',
    "EM's Car Deals",
    "E M Car Deals",
    'used cars Takoradi',
    'foreign used cars Ghana',
  ],
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  authors: [{ name: SITE.name }],
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: `Premium pre-owned and brand new vehicles in ${SITE.city}, ${SITE.country}.`,
    images: [{ url: '/logo.png', width: 1024, height: 1024, alt: SITE.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.name,
    description: SITE.tagline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-paper-0 font-sans text-ink-800">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-brand-500 focus:px-3 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
