import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { IMAGES, SITE, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { FaqAccordion } from '@/components/FaqAccordion';
import { QuoteForm } from '@/components/QuoteForm';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export const metadata: Metadata = pageMeta({
  title: 'Events — THE MOMENTIA',
  description:
    'Birthdays, anniversaries, baby showers, family gatherings, intimate weddings, corporate events, and private dinners styled in quiet luxury.',
  path: '/events',
});

const HIGHLIGHT_OCCASIONS = [
  {
    num: '01 · Highlight',
    title: 'Birthdays',
    blurb: 'Balloon arches, floral cakes & keepsakes.',
    href: '/events/birthdays',
    image: IMAGES.card_birthdays,
    alt: 'Pastel birthday celebration with cake',
  },
  {
    num: '02 · Highlight',
    title: 'Anniversaries',
    blurb: 'Candlelit tables, memory walls & tribute letters.',
    href: '/events/anniversaries',
    image: IMAGES.decor_memory_wall,
    alt: 'Candlelit anniversary memory wall',
  },
  {
    num: '03 · Highlight',
    title: 'Baby Showers',
    blurb: 'Godh Bharai florals, cradles & blessing cards.',
    href: '/events/baby-showers',
    image: IMAGES.decor_godh_bharai,
    alt: 'Traditional Godh Bharai floral seating',
  },
  {
    num: '04 · Highlight',
    title: 'Family Gatherings',
    blurb: 'Reunion lunches, housewarmings & portraits.',
    href: '/events/family-celebrations',
    image: IMAGES.decor_family_reunion,
    alt: 'Happy multi-generational Indian family reunion',
  },
];

const MORE_OCCASIONS = [
  {
    title: 'Weddings',
    blurb: 'Mandaps, haldi, mehendi & receptions.',
    href: '/events/weddings',
    image: IMAGES.wedding_hero,
    alt: 'Weddings and engagements',
  },
  {
    title: 'Corporate Events',
    blurb: 'Offsites, launches, awards & team nights.',
    href: '/events/corporate-dinners',
    image: IMAGES.corp_awards_launch,
    alt: 'Corporate events and launches',
  },
  {
    title: 'Dinner Parties',
    blurb: 'Candlelit linen tables at home or venue.',
    href: '/events/corporate-dinners',
    image: IMAGES.corp_dinner_hero,
    alt: 'Private dinner parties',
  },
  {
    title: 'Housewarming',
    blurb: 'Botanical foyers and warm welcome tables.',
    href: '/events/family-celebrations',
    image: IMAGES.blossom_detail_florals,
    alt: 'Housewarming floral welcome',
  },
  {
    title: 'Festive Celebrations',
    blurb: 'Diwali, Eid, Christmas & family hosting.',
    href: '/events/family-celebrations',
    image: IMAGES.decor_family_reunion,
    alt: 'Festive celebrations at home',
  },
  {
    title: 'Proposals',
    blurb: 'Private floral arches and golden-hour glow.',
    href: '/events/weddings',
    image: IMAGES.proposal_setup,
    alt: 'Romantic proposal setup',
  },
];

const EVENT_FAQS = [
  {
    id: 'ev-1',
    question: 'What is included in a home gathering?',
    answer: 'Decor, artisanal cake, candid photos, surprise & 1 coordinator.',
  },
  {
    id: 'ev-2',
    question: 'Can you arrange venue & catering?',
    answer: 'Yes, private dining rooms and custom menus are optional.',
  },
  {
    id: 'ev-3',
    question: 'When is setup finished?',
    answer: '80 minutes before your first guest arrives.',
  },
];

export default function EventsPage() {
  return (
    <div className="pt-20">
      {/* 1. Full-Bleed 75vh Hero */}
      <section className="relative min-h-[75vh] flex items-center pt-20 pb-section-lg overflow-hidden bg-rich-plum">
        <SafeImage
          src={IMAGES.decor_balloon_arch}
          alt="Pastel balloon and floral arch styled inside a sunlit living room"
          fill
          priority
          sizes="100vw"
          className="photo-champagne object-cover object-center"
        />
        <div className="hero-left-scrim absolute inset-0 z-[3]" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -left-16 blossom-branch-lg mix-blend-multiply opacity-45 z-[2]"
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
              className="flex items-center gap-gutter-xs font-body text-label-md text-warm-white uppercase tracking-widest"
            >
              <Link href="/" className="inline-flex items-center min-h-8 -my-1.5 hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-soft-gold">Events</span>
            </nav>

            <span className="block font-body text-label-md text-soft-linen uppercase tracking-widest">
              Celebration planning · home and venue
            </span>

            <h1 className="font-headline font-light text-display-xl text-warm-white text-balance">
              Every milestone, shaped to your <em className="italic font-normal text-soft-linen">space.</em>
            </h1>

            <p className="font-body text-body-lg text-warm-white max-w-xl">
              Custom decor, artisanal cake, candid photos &amp; surprise staged cleanly.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#final-quote"
                className="h-12 inline-flex items-center justify-center bg-warm-white text-rich-plum border border-soft-gold/60 px-gutter-xl rounded-full font-body text-label-lg hover:bg-soft-linen"
              >
                Plan my celebration
              </a>
              <a
                href={waLink("Hi The Momentia — I'd like to explore event options.")}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 inline-flex items-center justify-center gap-gutter-xs bg-rich-plum/60 border border-warm-white/80 text-warm-white px-gutter-xl rounded-full font-body text-label-lg hover:bg-rich-plum/85"
              >
                <WhatsAppIcon className="w-4 h-4 text-dusty-rose" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Highlight Occasions in a 2x2 Editorial Grid */}
      <section className="relative overflow-hidden bg-soft-linen py-section-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-12 w-[900px] h-[900px] max-w-none mix-blend-multiply opacity-50 -scale-x-100 -scale-y-100 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="900px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <h2 className="font-headline font-semibold text-display-md text-rich-plum">
              Four ways we <em className="italic font-normal text-warm-rosewood">style</em> home
            </h2>
            <a
              href="#occasions-in-between"
              className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:text-warm-rosewood"
            >
              <span>See all 10 occasions</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            {HIGHLIGHT_OCCASIONS.map((item) => (
              <article
                key={item.title}
                className="group luxury-card rounded-card p-gutter-lg flex flex-col gap-gutter-md"
              >
                <Link
                  href={item.href}
                  className="relative aspect-[16/10] overflow-hidden rounded-card block bg-soft-linen"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="photo-champagne object-cover"
                  />
                  <span className="absolute top-gutter-sm left-gutter-sm bg-warm-white border border-soft-gold/45 shadow-sm rounded-full px-gutter-md py-gutter-xs font-body text-label-md text-rich-plum uppercase tracking-widest">
                    {item.num}
                  </span>
                </Link>
                <div className="flex items-end justify-between gap-gutter-md pt-gutter-xs border-t border-soft-gold/30">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline font-semibold text-headline-lg text-rich-plum">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-rich-plum/85">{item.blurb}</p>
                  </div>
                  <Link
                    href={item.href}
                    className="min-h-11 inline-flex items-center gap-1.5 shrink-0 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:text-warm-rosewood"
                  >
                    <span>Explore setups</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* CRO Strip */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md bg-warm-white border border-soft-gold/45 rounded-card p-gutter-lg">
            <p className="font-headline font-semibold text-headline-md text-rich-plum">
              Unsure which style fits your home?
            </p>
            <a
              href={waLink("Hi The Momentia — I'm unsure which celebration style fits our home.")}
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

      {/* 3. And Every Occasion In Between */}
      <section id="occasions-in-between" className="relative overflow-hidden bg-warm-white py-section-lg">
        <div className="relative z-10 container-1200 px-gutter-lg flex flex-col gap-gutter-xl">
          <h2 className="font-headline font-semibold text-display-md text-rich-plum">
            And every occasion <em className="italic font-normal text-warm-rosewood">in between</em>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {MORE_OCCASIONS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="luxury-card rounded-card p-gutter-lg flex flex-col gap-gutter-sm group"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-media bg-soft-linen">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="photo-champagne object-cover"
                  />
                </div>
                <h3 className="font-headline font-semibold text-title-lg text-rich-plum group-hover:text-warm-rosewood">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-rich-plum/85">{item.blurb}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full-Width Image Band */}
      <section className="relative w-full h-80 overflow-hidden flex items-end">
        <SafeImage
          src={IMAGES.decor_terrace_brunch}
          alt="Sunlit terrace celebration canopy with floral table"
          fill
          sizes="100vw"
          className="photo-champagne object-cover"
        />
        <div className="relative z-10 container-1200 px-gutter-lg pb-gutter-xl">
          <p className="inline-block bg-warm-white border border-soft-gold/45 shadow-md rounded-card px-gutter-xl py-gutter-sm font-headline font-semibold text-display-md text-rich-plum">
            At home or <em className="italic font-normal text-warm-rosewood">private</em> venue.
          </p>
        </div>
      </section>

      {/* 5. At Home vs Arranged Venue */}
      <section id="home-vs-venue" className="relative overflow-hidden bg-warm-white py-section-lg">
        <div className="container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg">
          <div className="col-span-12 md:col-span-6 bg-soft-linen border border-soft-gold/35 rounded-card p-gutter-xl flex flex-col gap-gutter-xs">
            <h2 className="font-headline font-semibold text-headline-md text-rich-plum">At Your Home</h2>
            <p className="font-body text-body-md text-rich-plum/85">
              Living room, balcony, or terrace—styled cleanly and packed down after.
            </p>
          </div>
          <div className="col-span-12 md:col-span-6 bg-soft-linen border border-soft-gold/35 rounded-card p-gutter-xl flex flex-col gap-gutter-xs">
            <h2 className="font-headline font-semibold text-headline-md text-rich-plum">
              Arranged Venue
            </h2>
            <p className="font-body text-body-md text-rich-plum/85">
              Private dining rooms and gardens with optional catering handled.
            </p>
          </div>
        </div>
      </section>

      {/* 6. 3 Specific FAQs + Unified Form */}
      <section id="final-quote" className="relative overflow-hidden bg-warm-white py-section-lg border-t border-soft-gold/30">
        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg items-start">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-sm">
            <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
              Event FAQs
            </h2>
            <FaqAccordion items={EVENT_FAQS} defaultOpenIndex={0} />
          </div>

          <div className="col-span-12 lg:col-span-7 luxury-card rounded-card p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
              Get Your Custom Quote
            </h2>
            <p className="font-body text-body-md text-rich-plum/80 tabular-nums">
              Intimate home gatherings begin at {SITE.startingPrice}. One coordinator. No package
              lock-in.
            </p>
            <QuoteForm idPrefix="events-quote" layout="stacked" />
          </div>
        </div>
      </section>
    </div>
  );
}
