import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IMAGES, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { QuoteForm } from '@/components/QuoteForm';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export const metadata: Metadata = pageMeta({
  title: 'Why Choose Us — THE MOMENTIA',
  description:
    'One dedicated coordinator, custom keepsake surprise, and everything styled 80 minutes before your first guest arrives.',
  path: '/why-choose-us',
});

const TIMELINE_STEPS = [
  {
    num: '1',
    time: 'T − 80 Min',
    title: 'Florals & Arches Set',
    detail: 'Backdrop and table linen inspected.',
    badgeClass: 'bg-rich-plum text-warm-white',
  },
  {
    num: '2',
    time: 'T − 55 Min',
    title: 'Cake & Candles Placed',
    detail: 'Artisanal bake chilled and styled.',
    badgeClass: 'bg-dusty-rose/40 text-rich-plum border border-soft-gold/50',
  },
  {
    num: '3',
    time: 'T − 30 Min',
    title: 'Camera & Surprise Cued',
    detail: 'Lighting tested, keepsake staged.',
    badgeClass: 'bg-sage-mist text-rich-plum border border-soft-gold/50',
  },
  {
    num: '4',
    time: '00 Min',
    title: 'Guests Arrive',
    detail: 'You greet family completely unhurried.',
    badgeClass: 'bg-rich-plum text-warm-white',
  },
];

const PILLARS = [
  {
    title: '1 Coordinator',
    detail: 'Single lead from call to wrap.',
    image: IMAGES.promise_coordinator,
    alt: 'Dedicated coordinator',
  },
  {
    title: 'Signature Surprise',
    detail: 'Personal keepsake reveal included.',
    image: IMAGES.promise_surprise,
    alt: 'Signature surprise keepsake letters',
  },
  {
    title: '80 Min Buffer & Venue',
    detail: 'Styled early at home or private venue.',
    image: IMAGES.promise_venue,
    alt: 'Optional venue and floorplan planning',
  },
];

export default function WhyChooseUsPage() {
  return (
    <div className="pt-20">
      {/* 1. Centered Typographic Hero */}
      <section className="relative overflow-hidden bg-warm-white py-section-lg border-b border-soft-gold/35">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-24 w-[520px] h-[520px] max-w-none mix-blend-multiply opacity-35 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="520px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg">
          <div className="col-span-12 lg:col-span-8 lg:col-start-3 luxury-card rounded-card p-gutter-2xl text-center flex flex-col items-center gap-gutter-md">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-gutter-xs font-body text-label-md text-rich-plum/80"
            >
              <Link href="/" className="inline-flex items-center min-h-8 -my-1.5 hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-rich-plum font-medium">Why Choose Us</span>
            </nav>

            <h1 className="font-headline font-light text-display-lg text-rich-plum text-balance">
              <span className="block font-body text-label-md text-rich-plum/80 uppercase tracking-widest mb-gutter-sm">
                One coordinator · ready early
              </span>
              You host. We <em className="italic font-normal text-warm-rosewood">handle.</em>
            </h1>

            <p className="font-body text-body-lg text-rich-plum/85 max-w-lg">
              One dedicated coordinator, a signature surprise, and every room styled 80 minutes
              before guests arrive.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-gutter-md">
              <a
                href="#final-quote"
                className="h-12 inline-flex items-center justify-center bg-rich-plum text-warm-white px-gutter-xl rounded-full font-body text-label-lg hover:bg-[#422847]"
              >
                Speak With a Planner
              </a>
              <a
                href={waLink("Hi The Momentia — I'd like to speak with a planner.")}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 inline-flex items-center justify-center gap-gutter-xs bg-sage-mist text-rich-plum px-gutter-xl rounded-full font-body text-label-lg hover:bg-[#B2C2B6]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 80-Minute Readiness Timeline */}
      <section id="timeline-80" className="relative overflow-hidden bg-soft-linen py-section-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-12 w-[920px] h-[920px] max-w-none mix-blend-multiply opacity-40 -scale-x-100 -scale-y-100 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="920px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="text-center">
            <h2 className="font-headline font-semibold text-display-md text-rich-plum">
              Ready <em className="italic font-normal text-warm-rosewood">80 minutes</em> before
            </h2>
          </div>

          <div className="relative">
            <div
              className="hidden lg:block absolute top-6 left-12 right-12 h-px bg-soft-gold/60 z-0"
              aria-hidden="true"
            />
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {TIMELINE_STEPS.map((step) => (
                <article key={step.time} className="luxury-card rounded-card p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`w-8 h-8 rounded-full font-body text-label-md flex items-center justify-center shrink-0 tabular-nums ${step.badgeClass}`}
                    >
                      {step.num}
                    </span>
                    <span className="font-body text-label-md text-rich-plum bg-soft-linen border border-soft-gold/40 px-gutter-sm py-gutter-xs rounded-full uppercase tracking-widest tabular-nums">
                      {step.time}
                    </span>
                  </div>
                  <h3 className="font-headline font-semibold text-title-lg text-rich-plum pt-gutter-xs">
                    {step.title}
                  </h3>
                  <p className="font-body text-body-md text-rich-plum/85">{step.detail}</p>
                </article>
              ))}
            </div>
          </div>

          {/* CRO Strip */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-warm-white border border-soft-gold/45 rounded-card p-gutter-lg">
            <p className="font-headline font-semibold text-headline-md text-rich-plum">
              Zero last-minute vendor stress.
            </p>
            <a
              href={waLink("Hi The Momentia — I'd love stress-free planning for an upcoming event.")}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:text-warm-rosewood"
            >
              <span>Ask a planner on WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Image Band */}
      <section className="relative w-full h-80 overflow-hidden flex items-end">
        <SafeImage
          src={IMAGES.decor_balloon_arch}
          alt="Completed living room balloon and floral arch setup"
          fill
          sizes="100vw"
          className="photo-champagne object-cover"
        />
        <div className="relative z-10 container-1200 px-gutter-lg pb-gutter-xl">
          <p className="inline-block bg-warm-white border border-soft-gold/45 shadow-md rounded-card px-gutter-xl py-gutter-sm font-headline font-semibold text-display-md text-rich-plum">
            One team, <em className="italic font-normal text-warm-rosewood">every</em> detail.
          </p>
        </div>
      </section>

      {/* 4. 3 Photo Pillars + Comparison Table */}
      <section id="pillars" className="relative overflow-hidden bg-warm-white py-section-lg">
        <div className="container-1200 px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {PILLARS.map((pillar) => (
              <article key={pillar.title} className="luxury-card rounded-card p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-soft-linen">
                  <SafeImage
                    src={pillar.image}
                    alt={pillar.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="photo-champagne object-cover"
                  />
                </div>
                <h3 className="font-headline font-semibold text-title-lg text-rich-plum">
                  {pillar.title}
                </h3>
                <p className="font-body text-body-md text-rich-plum/85">{pillar.detail}</p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
            <div className="rounded-card border border-soft-gold/35 bg-warm-white p-gutter-xl flex flex-col gap-gutter-md">
              <div className="pb-gutter-sm border-b border-soft-gold/30 flex items-center justify-between">
                <h3 className="font-headline font-semibold text-headline-md text-rich-plum/75">
                  Planning Yourself
                </h3>
                <span className="font-body text-label-md text-rich-plum/75 uppercase tracking-widest">
                  Fragmented
                </span>
              </div>
              <dl className="divide-y divide-soft-gold/25 font-body text-body-md">
                <div className="py-gutter-sm flex flex-col gap-0.5">
                  <dt className="font-semibold text-rich-plum/75">Vendors</dt>
                  <dd className="text-rich-plum/70">
                    Juggling 4+ separate florists, bakers &amp; photographers
                  </dd>
                </div>
                <div className="py-gutter-sm flex flex-col gap-0.5">
                  <dt className="font-semibold text-rich-plum/75">Setup Timing</dt>
                  <dd className="text-rich-plum/70">Rushing as early guests walk through the door</dd>
                </div>
                <div className="py-gutter-sm flex flex-col gap-0.5">
                  <dt className="font-semibold text-rich-plum/75">Signature Surprise</dt>
                  <dd className="text-rich-plum/70">Often skipped due to last-minute stress</dd>
                </div>
                <div className="py-gutter-sm flex flex-col gap-0.5">
                  <dt className="font-semibold text-rich-plum/75">Pricing</dt>
                  <dd className="text-rich-plum/70">Unplanned delivery &amp; add-on fees</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-card border border-soft-gold bg-soft-linen p-gutter-xl shadow-md flex flex-col gap-gutter-md">
              <div className="pb-gutter-sm border-b border-soft-gold/60 flex items-center justify-between">
                <h3 className="font-headline font-semibold text-headline-md text-rich-plum">
                  With The Momentia
                </h3>
                <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                  Quiet Luxury
                </span>
              </div>
              <dl className="divide-y divide-soft-gold/40 font-body text-body-md">
                <div className="py-gutter-sm flex flex-col gap-0.5">
                  <dt className="font-semibold text-rich-plum">Vendors</dt>
                  <dd className="text-rich-plum/90">One accountable coordinator from brief to wrap</dd>
                </div>
                <div className="py-gutter-sm flex flex-col gap-0.5">
                  <dt className="font-semibold text-rich-plum">Setup Timing</dt>
                  <dd className="text-rich-plum/90">Completely staged 80 minutes before arrival</dd>
                </div>
                <div className="py-gutter-sm flex flex-col gap-0.5">
                  <dt className="font-semibold text-rich-plum">Signature Surprise</dt>
                  <dd className="text-rich-plum/90">
                    Included &amp; staged quietly before guests arrive
                  </dd>
                </div>
                <div className="py-gutter-sm flex flex-col gap-0.5">
                  <dt className="font-semibold text-rich-plum">Pricing</dt>
                  <dd className="text-rich-plum/90">
                    Transparent single-sheet quote, no package lock-in
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Founder Note + Reserve Coordinator Form */}
      <section id="final-quote" className="relative overflow-hidden bg-warm-white py-section-lg border-t border-soft-gold/30">
        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg items-start">
          <div className="col-span-12 lg:col-span-5 luxury-card rounded-card p-gutter-xl flex flex-col justify-between gap-gutter-md bg-soft-linen/60 border border-soft-gold/60">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                Founder&apos;s Studio Note &amp; Guarantee
              </span>
              <div className="w-12 h-px bg-soft-gold" aria-hidden="true" />
              <blockquote className="font-headline italic font-normal text-headline-md text-rich-plum leading-relaxed pt-gutter-xs">
                &ldquo;You should never spend your own celebration coordinating florists or checking
                the cake table. One dedicated lead from our studio stands behind every candle,
                stem, and keepsake—ready eighty minutes before your first guest arrives.&rdquo;
              </blockquote>
            </div>
            <div className="pt-gutter-md border-t border-soft-gold/40 flex flex-col gap-0.5">
              <span className="font-headline italic font-semibold text-headline-md text-rich-plum">
                The Momentia Atelier
              </span>
              <span className="font-body text-body-md text-rich-plum/80">
                Single-Coordinator Promise · Greater Noida West Studio
              </span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 luxury-card rounded-card p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
              Reserve Your Coordinator
            </h2>
            <p className="font-body text-body-md text-rich-plum/80">
              One coordinator. No package lock-in.
            </p>
            <QuoteForm idPrefix="why-quote" layout="stacked" />
          </div>
        </div>
      </section>
    </div>
  );
}
