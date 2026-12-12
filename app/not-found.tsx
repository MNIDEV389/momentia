import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE, waLink } from '@/lib/momentia-data';

export const metadata: Metadata = {
  title: { absolute: `Page not found — ${SITE.short}` },
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: '/events', label: 'Celebrations we style' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function NotFound() {
  return (
    <section className="bg-warm-white pt-40 pb-section-lg">
      <div className="container-1200 px-gutter-lg flex flex-col items-center text-center gap-gutter-lg">
        <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">Error 404</span>
        <h1 className="font-headline text-display-lg text-rich-plum max-w-2xl">
          This moment <em className="text-warm-rosewood">slipped away</em>.
        </h1>
        <p className="font-body text-body-lg text-rich-plum/80 max-w-xl">
          The page you were looking for has moved or no longer exists. Let&rsquo;s get you back to planning your
          celebration.
        </p>
        <div className="flex flex-wrap justify-center gap-gutter-sm">
          <Link
            href="/"
            className="h-12 inline-flex items-center justify-center bg-rich-plum text-warm-white px-gutter-xl rounded-full font-body text-label-lg"
          >
            Back to home
          </Link>
          <a
            href={waLink("Hi The Momentia — I'd like to plan a celebration.")}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 inline-flex items-center justify-center bg-sage-mist border border-soft-gold/50 text-rich-plum px-gutter-xl rounded-full font-body text-label-lg"
          >
            WhatsApp us
          </a>
        </div>
        <nav aria-label="Popular pages" className="flex flex-wrap justify-center gap-x-gutter-lg gap-y-gutter-xs pt-gutter-md">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex items-center min-h-11 font-body text-body-md text-rich-plum underline underline-offset-4 decoration-soft-gold">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
