import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { IMAGES, SITE, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { GalleryClient } from '@/components/GalleryClient';
import { QuoteForm } from '@/components/QuoteForm';

export const metadata: Metadata = pageMeta({
  title: 'Gallery — THE MOMENTIA',
  description:
    'Explore real home and private-venue celebrations styled by The Momentia across birthdays, anniversaries, baby showers, and family gatherings.',
  path: '/gallery',
});

export default function GalleryPage() {
  return (
    <div className="pt-20">
      <GalleryClient />

      {/* 3. Full-Width Photo Band */}
      <section className="relative w-full h-80 overflow-hidden flex items-end">
        <SafeImage
          src={IMAGES.blossom_editorial_hero}
          alt="Bright pastel family celebration"
          fill
          sizes="100vw"
          className="photo-champagne object-cover"
        />
        <div className="relative z-10 container-1200 px-gutter-lg pb-gutter-xl">
          <p className="inline-block bg-warm-white border border-soft-gold/45 shadow-md rounded-card px-gutter-xl py-gutter-sm font-headline font-semibold text-display-md text-rich-plum">
            Styled for <em className="italic font-normal text-warm-rosewood">real</em> homes.
          </p>
        </div>
      </section>

      {/* 4. Uniform CTA + Quote Form */}
      <section id="gallery-cta" className="bg-warm-white py-section-lg">
        <div className="container-1200 px-gutter-lg">
          <div className="luxury-card rounded-card p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
                  Ready to style your space?
                </h2>
                <p className="font-body text-body-md text-rich-plum/80">
                  One coordinator. No package lock-in.
                </p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm">
                <a
                  href={SITE.phoneDial}
                  className="h-12 inline-flex items-center justify-center bg-dusty-rose/35 border border-soft-gold/50 text-rich-plum px-gutter-xl rounded-full font-body text-label-lg tabular-nums hover:bg-dusty-rose/55"
                >
                  Call {SITE.phoneLocal}
                </a>
                <a
                  href={waLink("Hi The Momentia — I'd love to style my space for a celebration.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sage h-12 inline-flex items-center justify-center bg-sage-mist border border-soft-gold/50 text-rich-plum px-gutter-xl rounded-full font-body text-label-lg"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
            <QuoteForm
              idPrefix="gallery-quote"
              layout="4col"
              ctaLabel="Plan My Celebration"
              showDirectButtons={false}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
