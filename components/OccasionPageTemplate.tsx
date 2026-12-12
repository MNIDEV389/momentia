import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IMAGES, OccasionConfig, SITE, waLink } from '@/lib/momentia-data';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';
import { SafeImage } from '@/components/SafeImage';
import { FaqAccordion } from '@/components/FaqAccordion';
import { QuoteForm } from '@/components/QuoteForm';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

interface OccasionPageTemplateProps {
  config: OccasionConfig;
}

export function OccasionPageTemplate({ config }: OccasionPageTemplateProps) {
  return (
    <div>
      {/* 1. Full-Width 75vh Photo Hero */}
      <section className="relative min-h-[75vh] flex items-center pt-28 pb-section-lg overflow-hidden bg-rich-plum">
        <SafeImage
          src={config.heroImage}
          alt={config.heroAlt}
          fill
          priority
          sizes="100vw"
          className="photo-champagne object-cover object-center"
        />
        <div className="absolute inset-0 hero-left-scrim z-[3]" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -left-16 blossom-branch-lg mix-blend-multiply opacity-50 z-[2]"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="640px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg">
          <div className="hero-body-shadow col-span-12 lg:col-span-7 flex flex-col items-start gap-gutter-md">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-gutter-xs font-body text-label-md text-soft-linen"
            >
              <Link href="/" className="inline-flex items-center min-h-8 -my-1.5 hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/events" className="inline-flex items-center min-h-8 -my-1.5 hover:underline">
                Events
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-warm-white">{config.breadcrumbLabel}</span>
            </nav>

            <h1 className="font-headline font-light text-display-xl text-warm-white text-balance">
              <span className="block font-body text-label-md text-soft-linen uppercase tracking-widest mb-gutter-sm">
                {config.eyebrow}
              </span>
              {config.headlineBefore}
              <em className="italic font-normal text-soft-linen">{config.headlineAccent}</em>
              {config.headlineAfter}
            </h1>

            <p className="font-body text-body-lg text-warm-white">{config.subtitle}</p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="#occasion-form"
                className="h-12 inline-flex items-center justify-center bg-warm-white text-rich-plum border border-soft-gold/60 px-gutter-xl rounded-full font-body text-label-lg hover:bg-soft-linen"
              >
                {config.heroCta}
              </a>
              <a
                href={waLink(`Hi The Momentia — I'd like to plan ${config.breadcrumbLabel}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 inline-flex items-center justify-center gap-gutter-xs bg-rich-plum/60 border border-warm-white/80 text-warm-white px-gutter-xl rounded-full font-body text-label-lg hover:bg-rich-plum/85"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 6 Photo Theme Cards in Uniform 3-Per-Row 4:3 Grid */}
      <section id="themes" className="relative overflow-hidden bg-soft-linen py-section-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-12 w-[1360px] h-[1360px] max-w-none mix-blend-multiply opacity-60 -scale-x-100 -scale-y-100 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="1360px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-12 gap-gutter-lg items-end">
            <div className="col-span-12 lg:col-span-8">
              <h2 className="font-headline font-semibold text-display-md text-rich-plum">
                {config.gridHeadingBefore}
                <span className="italic font-normal text-warm-rosewood">
                  {config.gridHeadingAccent}
                </span>
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-4 lg:text-right">
              <a
                href="#gallery"
                className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:opacity-75"
              >
                <span>Explore setups</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {config.cards.map((card) => (
              <article
                key={card.title}
                className="luxury-card rounded-card p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-soft-linen">
                  <SafeImage
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="photo-champagne object-cover"
                  />
                </div>
                <h3 className="font-headline font-semibold text-title-lg text-rich-plum">
                  {card.title}
                </h3>
                <p className="font-body text-body-md text-rich-plum/85">{card.description}</p>
              </article>
            ))}
          </div>

          {/* CRO Strip */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-soft-linen border border-soft-gold/40 rounded-card p-gutter-lg">
            <p className="font-headline font-semibold text-headline-md text-rich-plum">
              {config.croStripText}
            </p>
            <a
              href={waLink(`Hi The Momentia — I'd love styling ideas for ${config.breadcrumbLabel}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:opacity-75 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Ask a planner on WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Image Band */}
      <section className="relative w-full h-80 overflow-hidden">
        <SafeImage
          src={config.bandImage}
          alt={config.bandAlt}
          fill
          sizes="100vw"
          className="photo-champagne object-cover"
        />
        <div className="absolute bottom-gutter-xl inset-x-0 z-10">
          <div className="container-1200 px-gutter-lg">
            <p className="inline-block bg-warm-white border border-soft-gold/45 shadow-md rounded-card px-gutter-xl py-gutter-sm font-headline font-semibold text-display-md text-rich-plum">
              {config.bandBefore}
              <span className="italic font-normal text-warm-rosewood">{config.bandAccent}</span>
              {config.bandAfter}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Dynamic Middle Section */}
      <section id="timeline" className="relative overflow-hidden bg-warm-white py-section-lg">
        <div className="container-1200 px-gutter-lg">
          {config.middleSection.type === 'spec-sheet' && (
            <div className="grid grid-cols-12 gap-y-gutter-xl gap-x-0 lg:gap-x-gutter-2xl items-center">
              <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                    {config.middleSection.eyebrow}
                  </span>
                  <h2 className="font-headline font-semibold text-display-md text-rich-plum">
                    {config.middleSection.heading}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-xl border-b border-soft-gold/50">
                  {config.middleSection.items.map((spec) => (
                    <div
                      key={spec.num}
                      className="border-t border-soft-gold/50 py-4 flex flex-col gap-1"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-headline italic text-headline-md text-warm-rosewood tabular-nums">
                          {spec.num}
                        </span>
                        <h3 className="font-headline font-semibold text-title-lg text-rich-plum">
                          {spec.title}
                        </h3>
                      </div>
                      <p className="font-body text-body-md text-rich-plum/80 pl-8">{spec.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-12 lg:col-span-5 relative pb-4 pr-4">
                <div
                  className="absolute inset-0 translate-x-3 translate-y-3 rounded-media border border-soft-gold pointer-events-none"
                  aria-hidden="true"
                />
                <figure className="relative overflow-hidden rounded-media border border-soft-gold/60 shadow-xl bg-soft-linen">
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <SafeImage
                      src={config.middleSection.image}
                      alt={config.middleSection.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="photo-champagne object-cover"
                    />
                  </div>
                </figure>
              </div>
            </div>
          )}

          {config.middleSection.type === 'banner' && (
            <div className="grid grid-cols-12 gap-gutter-lg items-center bg-soft-linen border border-soft-gold/40 rounded-card p-gutter-lg">
              <div className="col-span-12 md:col-span-5 relative aspect-[4/3] overflow-hidden rounded-card">
                <SafeImage
                  src={config.middleSection.image}
                  alt={config.middleSection.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="photo-champagne object-cover"
                />
              </div>
              <div className="col-span-12 md:col-span-7 flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-rich-plum/80 uppercase tracking-widest">
                  {config.middleSection.kicker}
                </span>
                <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
                  {config.middleSection.heading}
                </h2>
                <p className="font-body text-body-md text-rich-plum/85">
                  {config.middleSection.body}
                </p>
              </div>
            </div>
          )}

          {config.middleSection.type === 'two-card' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              <div className="bg-soft-linen border border-soft-gold/40 rounded-card p-gutter-xl flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                  {config.middleSection.leftKicker}
                </span>
                <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
                  {config.middleSection.leftTitle}
                </h2>
                <p className="font-body text-body-md text-rich-plum/85">
                  {config.middleSection.leftBody}
                </p>
              </div>
              <div className="luxury-card rounded-card p-gutter-xl flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                  {config.middleSection.rightKicker}
                </span>
                <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
                  {config.middleSection.rightTitle}
                </h2>
                <p className="font-body text-body-md text-rich-plum/85">
                  {config.middleSection.rightBody}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. Asymmetric 4-Frame Gallery */}
      <section id="gallery" className="relative overflow-hidden bg-soft-linen py-section-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-12 w-[880px] h-[880px] max-w-none mix-blend-multiply opacity-45 -scale-x-100 -scale-y-100 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="880px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <h2 className="font-headline font-semibold text-display-md text-rich-plum">
              {config.galleryHeadingBefore}
              <span className="italic font-normal text-warm-rosewood">
                {config.galleryHeadingAccent}
              </span>
              {config.galleryHeadingAfter}
            </h2>
            <a
              href={waLink(`Hi The Momentia — I'd love to see more ${config.breadcrumbLabel} setups.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:opacity-75"
            >
              <span>Ask a planner on WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-12 gap-gutter-lg items-start lg:items-stretch">
            {/* 3 Detail Frames (Left) */}
            <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-lg">
              <figure className="overflow-hidden rounded-media border border-soft-gold/60 shadow-md bg-warm-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={config.galleryImages.topLeft.src}
                    alt={config.galleryImages.topLeft.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="photo-champagne object-cover"
                  />
                </div>
              </figure>
              <div className="grid grid-cols-2 gap-gutter-lg items-center">
                <figure className="overflow-hidden rounded-media border border-soft-gold/60 shadow-md bg-warm-white">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <SafeImage
                      src={config.galleryImages.midLeftA.src}
                      alt={config.galleryImages.midLeftA.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 21vw"
                      className="photo-champagne object-cover"
                    />
                  </div>
                </figure>
                <figure className="overflow-hidden rounded-media border border-soft-gold/60 shadow-md bg-warm-white">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <SafeImage
                      src={config.galleryImages.midLeftB.src}
                      alt={config.galleryImages.midLeftB.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 21vw"
                      className="photo-champagne object-cover"
                    />
                  </div>
                </figure>
              </div>
            </div>

            {/* 1 Large Hero Feature Slide (Right, above blossom) */}
            <figure className="col-span-12 lg:col-span-7 flex flex-col overflow-hidden rounded-media border border-soft-gold/60 shadow-lg bg-warm-white">
              <div className="relative aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[420px] overflow-hidden">
                <SafeImage
                  src={config.galleryImages.featureRight.src}
                  alt={config.galleryImages.featureRight.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="photo-champagne object-cover"
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. 3 Specific FAQs + Unified Form */}
      <section id="occasion-form" className="relative overflow-hidden bg-warm-white py-section-lg">
        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg items-start">
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-sm">
            <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
              {config.faqTitle}
            </h2>
            <FaqAccordion
              items={config.faqs.map((f, i) => ({
                id: `${config.slug}-faq-${i}`,
                question: f.q,
                answer: f.a,
              }))}
              defaultOpenIndex={0}
              variant="card"
            />
          </div>

          <div className="col-span-12 lg:col-span-6 luxury-card rounded-card p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
              {config.formTitle}
            </h2>
            <p className="font-body text-body-md text-rich-plum/80 tabular-nums">
              {config.showStartingPrice
                ? `Intimate home gatherings begin at ${SITE.startingPrice}. One coordinator. No package lock-in.`
                : 'One coordinator. No package lock-in. Custom studio quote within 24 hours.'}
            </p>

            <QuoteForm
              idPrefix={`occasion-${config.slug}`}
              defaultOccasion={config.formDefaultOccasion}
              layout="stacked"
            />
          </div>
        </div>
      </section>

      {/* 7. Explore Other Events */}
      <section id="other-events" className="bg-soft-linen py-gutter-xl border-t border-soft-gold/35">
        <div className="container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg">
          {config.exploreLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="col-span-12 md:col-span-4 luxury-card rounded-card p-gutter-lg flex items-center justify-between text-rich-plum hover:text-warm-rosewood"
            >
              <span className="font-headline italic text-headline-md">{item.label}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
