import type { Metadata } from 'next';
import Script from 'next/script';
import LoadingSplash from '@/components/LoadingSplash';
import { businessStructuredData, serializeJsonLd, SITE_URL } from './seo';
import './globals.css';

const siteTitle = 'AARA Logistics | Logistics & Delivery in India';
const siteDescription = 'AARA Logistics provides transportation, warehousing, fulfilment and delivery services for businesses across India, with operations rooted in Bengaluru.';

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: SITE_URL,
    siteName: 'AARA Logistics',
    images: [{ url: '/media/aara-logistics-poster.jpg', width: 1200, height: 630, alt: 'AARA Logistics' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/media/aara-logistics-poster.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon-512.png', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/favicon-180.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/aara-sunrise.css" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(businessStructuredData) }}
        />
        <LoadingSplash />
        {children}
        <Script src="/aara-logo-animation.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
