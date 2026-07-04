import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { Providers } from '@/components/providers/Providers';
import { Navbar } from '@/components/organisms/Navbar';
import { Footer } from '@/components/organisms/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-plus-jakarta-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://eduprime.in'),
  title: {
    default: 'EduPrime - Premier Coaching Institute for JEE, NEET & Foundation',
    template: '%s | EduPrime',
  },
  description: 'India\'s leading coaching institute for JEE Main, JEE Advanced, NEET, and Foundation courses. Expert faculty, proven results, and personalized guidance.',
  keywords: ['coaching institute', 'JEE preparation', 'NEET preparation', 'foundation courses', 'IIT JEE', 'medical entrance', 'EduPrime'],
  authors: [{ name: 'EduPrime' }],
  creator: 'EduPrime',
  publisher: 'EduPrime',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://eduprime.in',
    siteName: 'EduPrime',
    title: 'EduPrime - Premier Coaching Institute for JEE, NEET & Foundation',
    description: 'India\'s leading coaching institute for JEE Main, JEE Advanced, NEET, and Foundation courses. Expert faculty, proven results, and personalized guidance.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'EduPrime Coaching Institute',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EduPrime - Premier Coaching Institute',
    description: 'India\'s leading coaching institute for JEE, NEET & Foundation courses.',
    images: ['/images/og-image.jpg'],
    creator: '@eduprime',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.json',
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body className="min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50 antialiased">
        <Providers>
          <Navbar />
          <main id="main-content" className="pt-16 lg:pt-20">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}