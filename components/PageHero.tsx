import Link from 'next/link';
import type { ReactNode } from 'react';
import { SafeImage } from '@/components/SafeImage';

interface PageHeroProps {
  image: string;
  imageAlt: string;
  /** Breadcrumb label for the current page. */
  crumb: string;
  /** Optional middle breadcrumb, e.g. Events. */
  parent?: { label: string; href: string };
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  actions?: ReactNode;
  /** Keyword H1 for search; when set, the eyebrow becomes the H1 and the title a large paragraph. */
  seoH1?: string;
}

/** Full-bleed photo hero used by the inner pages, matching the home and event pages. */
export function PageHero({ image, imageAlt, crumb, parent, eyebrow, title, subtitle, actions, seoH1 }: PageHeroProps) {
  return (
    <section className="relative min-h-[58vh] flex flex-col justify-end pt-28 overflow-hidden bg-rich-plum">
      <SafeImage src={image} alt={imageAlt} fill priority sizes="100vw" className="photo-champagne object-cover hero-kenburns" />
      <div className="absolute inset-0 hero-bottom-scrim" aria-hidden="true" />

      <div className="relative z-10 container-1200 px-gutter-lg pb-gutter-2xl flex flex-col items-start gap-gutter-md max-w-3xl lg:max-w-none">
        <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-body text-label-md text-warm-white/75">
          <Link href="/" className="inline-flex items-center min-h-8 -my-1.5 hover:underline">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          {parent && (
            <>
              <Link href={parent.href} className="inline-flex items-center min-h-8 -my-1.5 hover:underline">
                {parent.label}
              </Link>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span className="text-warm-white">{crumb}</span>
        </nav>
        {seoH1 ? (
          <h1 className="font-body text-label-md text-soft-gold uppercase tracking-[0.2em]">{seoH1}</h1>
        ) : (
          <p className="font-body text-label-md text-soft-gold uppercase tracking-[0.2em]">{eyebrow}</p>
        )}
        {seoH1 ? (
          <p className="hero-heading-shadow font-headline font-light text-display-lg text-warm-white text-balance max-w-2xl">{title}</p>
        ) : (
          <h1 className="hero-heading-shadow font-headline font-light text-display-lg text-warm-white text-balance max-w-2xl">{title}</h1>
        )}
        {subtitle && (
          <p className="hero-body-shadow font-body text-body-lg text-warm-white/90 max-w-xl text-pretty">{subtitle}</p>
        )}
        {actions && <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">{actions}</div>}
      </div>
    </section>
  );
}
