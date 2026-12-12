import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IMAGES, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { QuoteForm } from '@/components/QuoteForm';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export const metadata: Metadata = pageMeta({
  title: 'About Us — THE MOMENTIA',
  description:
    'Discover the craft and philosophy behind The Momentia celebration studio in Greater Noida West, Delhi NCR.',
  path: '/about-us',
});

const VALUES = [
  {
    title: 'Warmth Before Spectacle',
    detail: 'Candlelight and fresh florals over clutter.',
    image: IMAGES.blossom_detail_cake,
    alt: 'Floral buttercream cake',
  },
  {
    title: 'One Accountable Team',
    detail: 'Zero vendor handoffs from start to wrap.',
    image: IMAGES.promise_coordinator,
    alt: 'Coordinator arranging table',
  },
  {
    title: 'Keepsakes That Remain',
    detail: 'Personal tributes crafted for your loved one.',
    image: IMAGES.promise_surprise,
    alt: 'Keepsake letters',
  },
];

const PROCESS_CARDS = [
  { num: '01', title: 'Share Your Date', detail: 'Tell us occasion & space.' },
  { num: '02', title: 'Tailored Plan', detail: 'Mood board shaped to your space.' },
  { num: '03', title: 'Quiet Prep', detail: 'Florals, cake & surprise ready.' },
  { num: '04', title: '80 Min Early', detail: 'Room lit before guests arrive.' },
];

export default function AboutUsPage() {
  return (
    <div className="pt-20">
      {/* 1. Magazine Story Hero */}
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

        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg items-center">
          <div className="col-span-12 lg:col-span-6 luxury-card rounded-card p-gutter-xl flex flex-col gap-gutter-md">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-gutter-xs font-body text-label-md text-rich-plum/80"
            >
              <Link href="/" className="inline-flex items-center min-h-8 -my-1.5 hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-rich-plum font-medium">About Us</span>
            </nav>

            <h1 className="font-headline font-light text-display-lg text-rich-plum text-balance">
              <span className="block font-body text-label-md text-rich-plum/80 uppercase tracking-widest mb-gutter-sm">
                The Momentia studio · our craft
              </span>
              We make moments <em className="italic font-normal text-warm-rosewood">stay.</em>
            </h1>

            <p className="font-body text-body-lg text-rich-plum/85">
              Quiet craft for birthdays, anniversaries, baby showers, weddings &amp; family
              gatherings.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="#final-quote"
                className="h-12 inline-flex items-center justify-center bg-rich-plum text-warm-white px-gutter-xl rounded-full font-body text-label-lg hover:bg-[#422847]"
              >
                Plan my celebration
              </a>
              <a
                href={waLink("Hi The Momentia — I'd love to learn more about planning a celebration.")}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 inline-flex items-center justify-center gap-gutter-xs bg-sage-mist text-rich-plum px-gutter-xl rounded-full font-body text-label-lg hover:bg-[#B2C2B6]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <figure className="col-span-12 lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-soft-gold/40 shadow-lg bg-soft-linen">
              <SafeImage
                src={IMAGES.blossom_hero_family}
                alt="Happy Indian family embracing"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="photo-champagne object-cover"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* 2. Values Trio */}
      <section id="values" className="relative overflow-hidden bg-soft-linen py-section-lg">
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
          <h2 className="font-headline font-semibold text-display-md text-rich-plum">
            Three values we <em className="italic font-normal text-warm-rosewood">live</em> by
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {VALUES.map((val) => (
              <article key={val.title} className="luxury-card rounded-card p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-soft-linen">
                  <SafeImage
                    src={val.image}
                    alt={val.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="photo-champagne object-cover"
                  />
                </div>
                <h3 className="font-headline font-semibold text-title-lg text-rich-plum">
                  {val.title}
                </h3>
                <p className="font-body text-body-md text-rich-plum/85">{val.detail}</p>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-warm-white border border-soft-gold/45 rounded-card p-gutter-lg">
            <p className="font-headline font-semibold text-headline-md text-rich-plum">
              Celebrate without the checklist.
            </p>
            <a
              href={waLink("Hi The Momentia — I'd love to plan an unhurried family gathering.")}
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
          src={IMAGES.decor_family_reunion}
          alt="Multi-generational Indian family celebrating together"
          fill
          sizes="100vw"
          className="photo-champagne object-cover"
        />
        <div className="relative z-10 container-1200 px-gutter-lg pb-gutter-xl">
          <p className="inline-block bg-warm-white border border-soft-gold/45 shadow-md rounded-card px-gutter-xl py-gutter-sm font-headline font-semibold text-display-md text-rich-plum">
            Crafted around <em className="italic font-normal text-warm-rosewood">family</em> stories.
          </p>
        </div>
      </section>

      {/* 4. Four-Step Process */}
      <section id="process" className="relative overflow-hidden bg-warm-white py-section-lg">
        <div className="container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg">
          {PROCESS_CARDS.map((step) => (
            <div
              key={step.num}
              className="col-span-12 sm:col-span-6 md:col-span-3 luxury-card rounded-card p-gutter-lg flex flex-col gap-gutter-xs"
            >
              <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest tabular-nums">
                {step.num}
              </span>
              <h3 className="font-headline font-semibold text-title-lg text-rich-plum">
                {step.title}
              </h3>
              <p className="font-body text-body-md text-rich-plum/85">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Founder's Studio Note + Start Your Celebration Form */}
      <section id="final-quote" className="relative overflow-hidden bg-warm-white py-section-lg border-t border-soft-gold/30">
        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg items-start">
          <div className="col-span-12 lg:col-span-5 luxury-card rounded-card p-gutter-xl flex flex-col justify-between gap-gutter-md bg-soft-linen/60 border border-soft-gold/60">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                Founder&apos;s Studio Note &amp; Guarantee
              </span>
              <div className="w-12 h-px bg-soft-gold" aria-hidden="true" />
              <blockquote className="font-headline italic font-normal text-headline-md text-rich-plum leading-relaxed pt-gutter-xs">
                &ldquo;Every home we step into is treated with the quiet care we would give our own
                family&apos;s table. We arrive early, light the candles ourselves, and never leave
                until your room feels calm, luminous, and unmistakably yours.&rdquo;
              </blockquote>
            </div>
            <div className="pt-gutter-md border-t border-soft-gold/40 flex flex-col gap-0.5">
              <span className="font-headline italic font-semibold text-headline-md text-rich-plum">
                The Momentia Atelier
              </span>
              <span className="font-body text-body-md text-rich-plum/80">
                Sector 16B, Greater Noida West · 80-Minute Readiness Guarantee
              </span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 luxury-card rounded-card p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
              Start Your Celebration
            </h2>
            <p className="font-body text-body-md text-rich-plum/80">
              One coordinator. No package lock-in.
            </p>
            <QuoteForm idPrefix="about-quote" layout="stacked" />
          </div>
        </div>
      </section>
    </div>
  );
}
