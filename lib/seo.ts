import type { Metadata } from 'next';
import { GLOBAL_FAQS, SITE } from '@/lib/momentia-data';

// The live domain. Change it here once the real domain is confirmed.
// Temporary: live Hostinger address. Change to the real domain when it is connected.
export const SITE_URL = 'https://perennial-indigo-tarsier-16.hostingersite.com';

export const OG_IMAGE = { url: '/og-default.jpg', width: 1200, height: 630, alt: 'The Momentia — quiet luxury celebrations' };

/** Per-page metadata with canonical URL, Open Graph and Twitter tags. `path` has no trailing slash ('' for home). */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${path}/`.replace(/^\/$/, '/');
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.short,
      locale: 'en_IN',
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}

export const ROUTES = [
  '',
  '/events',
  '/events/birthdays',
  '/events/anniversaries',
  '/events/baby-showers',
  '/events/family-celebrations',
  '/events/weddings',
  '/events/corporate-dinners',
  '/gallery',
  '/why-choose-us',
  '/about-us',
  '/faq',
  '/contact',
] as const;

export const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'EventPlanner'],
  '@id': `${SITE_URL}/#business`,
  name: SITE.short,
  slogan: SITE.tagline,
  description: SITE.description,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/momentia_emblem.webp`,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  telephone: SITE.phoneDisplay.replace(/\s/g, ''),
  priceRange: `From ${SITE.startingPrice}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sector 16B',
    addressLocality: 'Greater Noida West',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
  },
  areaServed: ['Greater Noida West', 'Greater Noida', 'Noida', 'Delhi NCR'],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '09:30',
    closes: '20:30',
  },
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE.short,
  url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#business` },
};

const stripNumber = (q: string) => q.replace(/^\d+\.\s*/, '');

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: stripNumber(q),
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export const globalFaqJsonLd = faqJsonLd(GLOBAL_FAQS.map((f) => ({ q: f.question, a: f.answer })));

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}/`.replace(/\/\/$/, '/'),
    })),
  };
}
