import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/momentia-data';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { WhatsAppFloatingButton } from '@/components/WhatsAppFloatingButton';
import { JsonLd } from '@/components/JsonLd';
import { OG_IMAGE, SITE_URL, businessJsonLd, websiteJsonLd } from '@/lib/seo';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(process.env.NEXT_PUBLIC_PREVIEW === '1' ? { robots: { index: false, follow: false } } : {}),
  title: `${SITE.short} — Quiet Luxury Celebrations`,
  description: SITE.description,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: { siteName: SITE.short, locale: 'en_IN', type: 'website', images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${cormorant.variable} ${jakarta.variable}`}>
      <body
        suppressHydrationWarning
        className="font-body text-rich-plum bg-warm-white antialiased selection:bg-dusty-rose/35 selection:text-rich-plum"
      >
        <JsonLd data={[businessJsonLd, websiteJsonLd]} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-rich-plum focus:text-warm-white focus:px-4 focus:py-2 focus:rounded-full"
        >
          Skip to content
        </a>
        <div className="relative min-h-screen overflow-x-clip bg-warm-white flex flex-col">
          <SiteHeader />
          <main id="main" className="flex-1">{children}</main>
          <SiteFooter />
          <WhatsAppFloatingButton />
        </div>
      </body>
    </html>
  );
}
