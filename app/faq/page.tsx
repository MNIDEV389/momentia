import type { Metadata } from 'next';
import { globalFaqJsonLd, pageMeta } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { SITE, waLink } from '@/lib/momentia-data';
import { FaqPageClient } from '@/components/FaqPageClient';
import { QuoteForm } from '@/components/QuoteForm';

export const metadata: Metadata = pageMeta({
  title: 'FAQ — THE MOMENTIA',
  description:
    'Answers on home and private-venue styling, our 80-minute readiness guarantee, custom eggless cakes, pricing, and dedicated coordination.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <div className="pt-20">
      <JsonLd data={globalFaqJsonLd} />
      <FaqPageClient />

      {/* 3. Uniform CTA + Quote Form */}
      <section id="faq-cta" className="bg-warm-white py-section-lg">
        <div className="container-1200 px-gutter-lg">
          <div className="luxury-card rounded-card p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
                  Speak directly with your coordinator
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
                  href={waLink("Hi The Momentia — I have a question about planning a celebration.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sage h-12 inline-flex items-center justify-center bg-sage-mist border border-soft-gold/50 text-rich-plum px-gutter-xl rounded-full font-body text-label-lg"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
            <QuoteForm
              idPrefix="faq-quote"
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
