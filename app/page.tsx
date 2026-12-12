import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { ArrowRight, Sparkles, Clock, UserCheck, IndianRupee, MapPin } from 'lucide-react';
import { IMAGES, LOOKBOOK_COLUMNS, SITE, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { HomeHighlightsClient } from '@/components/HomeHighlightsClient';
import { ProcessStepper } from '@/components/ProcessStepper';
import { QuoteForm } from '@/components/QuoteForm';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export const metadata: Metadata = pageMeta({
  title: 'The Momentia — Home & Private-Venue Celebrations in Greater Noida West',
  description:
    'Bespoke birthdays, anniversaries, baby showers and intimate weddings styled at home or a private venue in Greater Noida West, Delhi NCR. Ready 80 minutes before your first guest.',
  path: '',
});

export default function HomePage() {
  return (
    <div>
      {/* Hero: one promise, quick paths by occasion, then plain facts */}
      <section className="relative min-h-[88vh] flex flex-col justify-end pt-28 overflow-hidden bg-rich-plum">
        <SafeImage
          src={IMAGES.decor_memory_wall}
          alt="Intimate candlelit Indian home celebration with warm florals and family portraits"
          fill
          priority
          sizes="100vw"
          className="photo-champagne object-cover object-center hero-kenburns"
        />
        <div className="absolute inset-0 hero-bottom-scrim" aria-hidden="true" />

        <div className="relative z-10 container-1200 px-gutter-lg pb-gutter-2xl">
          <div className="max-w-2xl flex flex-col items-start gap-gutter-lg">
            <span className="inline-flex items-center gap-gutter-xs font-body text-label-md text-soft-gold uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Home &amp; private-venue celebrations · Greater Noida West
            </span>

            <h1 className="hero-heading-shadow font-headline font-light text-display-xl text-warm-white text-balance">
              Your celebration, <em className="italic font-normal text-dusty-rose">handled.</em>
            </h1>

            <p className="hero-body-shadow font-body text-body-lg text-warm-white/90 max-w-xl text-pretty">
              One coordinator designs and styles everything — florals, cake, candid photos — and has it
              ready 80 minutes before your first guest. You just arrive.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="#booking"
                className="h-12 inline-flex items-center justify-center gap-2 bg-warm-white text-rich-plum px-gutter-xl rounded-full font-body text-label-lg shadow-lg hover:bg-soft-linen"
              >
                Plan my celebration
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={waLink("Hi The Momentia — I'd like to plan a celebration.")}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 inline-flex items-center justify-center gap-gutter-xs text-warm-white px-gutter-md rounded-full font-body text-label-lg hover:bg-warm-white/10"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <nav aria-label="Plan by occasion" className="flex flex-wrap items-center gap-2 pt-gutter-sm">
              <span className="font-body text-label-md text-warm-white/60 mr-1">Planning a</span>
              {[
                ['Birthday', '/events/birthdays'],
                ['Baby shower', '/events/baby-showers'],
                ['Anniversary', '/events/anniversaries'],
                ['Wedding ritual', '/events/weddings'],
                ['Corporate dinner', '/events/corporate-dinners'],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="min-h-9 inline-flex items-center px-3.5 rounded-full border border-warm-white/35 bg-warm-white/5 backdrop-blur-sm font-body text-label-md text-warm-white hover:bg-warm-white/15 hover:border-warm-white/60"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {/* Plain facts, no adjectives */}
      <section aria-label="What you can count on" className="bg-warm-white border-b border-soft-gold/30">
        <div className="container-1200 px-gutter-lg py-gutter-lg grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {[
            [UserCheck, 'One coordinator', 'From first call to last guest'],
            [Clock, 'Ready 80 min early', 'Set up before anyone arrives'],
            [IndianRupee, `From ${SITE.startingPrice}`, 'Single-sheet quote, no lock-in'],
            [MapPin, 'Greater Noida West', 'Homes & venues across Delhi NCR'],
          ].map(([Icon, title, sub]) => {
            const I = Icon as typeof Clock;
            return (
              <div key={title as string} className="flex items-start gap-gutter-sm">
                <span className="w-10 h-10 rounded-full bg-soft-linen border border-soft-gold/40 flex items-center justify-center shrink-0" aria-hidden="true">
                  <I className="w-[18px] h-[18px] text-warm-rosewood" />
                </span>
                <span className="flex flex-col">
                  <span className="font-headline font-semibold text-title-lg text-rich-plum leading-tight">{title as string}</span>
                  <span className="font-body text-label-md text-rich-plum/65">{sub as string}</span>
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* STAGE 2: Asymmetric 60/40 Editorial Showcase with Overlapping Detail Crops */}
      <section
        id="editorial-showcase"
        className="relative overflow-hidden bg-soft-linen py-section-lg border-y border-soft-gold/35"
      >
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

        <div className="relative z-10 container-1200 px-gutter-lg flex flex-col gap-24">
          {/* Row 1: 60% Photo Left with Overlapping 1:1 Floral Crop / 40% Editorial Copy Right */}
          <div className="grid grid-cols-12 gap-y-gutter-xl gap-x-0 lg:gap-x-gutter-xl items-center">
            <div className="col-span-12 lg:col-span-7 relative pb-6 pr-4">
              <figure className="overflow-hidden rounded-media border border-soft-gold/50 shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={IMAGES.blossom_editorial_hero}
                    alt="Sunlit Indian family home styled with pastel florals and organic balloons"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="photo-champagne object-cover"
                  />
                </div>
              </figure>
              <div className="hidden sm:block absolute bottom-0 right-0 w-44 h-44 rounded-media overflow-hidden border-2 border-warm-white ring-1 ring-soft-gold/70 shadow-2xl z-20">
                <SafeImage
                  src={IMAGES.blossom_detail_florals}
                  alt="Close-up of fresh botanical floral arrangement"
                  fill
                  sizes="176px"
                  className="photo-champagne object-cover"
                />
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 flex flex-col items-start gap-gutter-md">
              <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                Editorial Craft · Zero Clutter
              </span>
              <h2 className="font-headline font-semibold text-display-md text-rich-plum">
                Styled for your <em className="italic font-normal text-warm-rosewood">living room</em>{' '}
                or terrace.
              </h2>
              <p className="font-body text-body-lg text-rich-plum/85">
                Every floral stem, taper candle, and custom bake is proportioned to your furniture,
                natural light, and family rhythm—packed down cleanly after the last toast.
              </p>
              <Link
                href="/gallery"
                className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:text-warm-rosewood"
              >
                <span>Explore setups</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Row 2: 40% Editorial Copy Left / 60% Photo Right with Overlapping 1:1 Cake Detail Crop */}
          <div className="grid grid-cols-12 gap-y-gutter-xl gap-x-0 lg:gap-x-gutter-xl items-center">
            <div className="col-span-12 lg:col-span-5 flex flex-col items-start gap-gutter-md order-2 lg:order-1">
              <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                Bespoke Details · Ready Early
              </span>
              <h2 className="font-headline font-semibold text-display-md text-rich-plum">
                Artisanal bakes &amp; <em className="italic font-normal text-warm-rosewood">quiet</em>{' '}
                keepsakes.
              </h2>
              <p className="font-body text-body-lg text-rich-plum/85">
                From botanical buttercream tiers to handwritten wax-sealed family tributes, one
                accountable lead orchestrates every detail 80 minutes before arrival.
              </p>
              <Link
                href="/why-choose-us"
                className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:text-warm-rosewood"
              >
                <span>See our 80-minute promise</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="col-span-12 lg:col-span-7 relative pb-6 pl-4 order-1 lg:order-2">
              <figure className="overflow-hidden rounded-media border border-soft-gold/50 shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <SafeImage
                    src={IMAGES.decor_dessert_table}
                    alt="Tiered floral buttercream cake and dessert table in warm linen tones"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="photo-champagne object-cover"
                  />
                </div>
              </figure>
              <div className="hidden sm:block absolute bottom-0 left-0 w-44 h-44 rounded-media overflow-hidden border-2 border-warm-white ring-1 ring-soft-gold/70 shadow-2xl z-20">
                <SafeImage
                  src={IMAGES.blossom_detail_cake}
                  alt="Close-up of botanical buttercream cake tier"
                  fill
                  sizes="176px"
                  className="photo-champagne object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 3: Occasion Architecture (4 Large 4:5 Vertical Cards + Filter Pills + 3-Col Staggered Lookbook) */}
      <section id="celebrations" className="relative overflow-hidden bg-warm-white py-section-lg">
        <div className="relative z-10 container-1200 px-gutter-lg flex flex-col gap-gutter-xl">
          <HomeHighlightsClient />

          {/* Editorial Lookbook Showcase: 3-Column Staggered Masonry Grid */}
          <div className="pt-gutter-xl border-t border-soft-gold/40 flex flex-col gap-gutter-xl">
            <div className="flex flex-wrap items-end justify-between gap-gutter-md">
              <h3 className="font-headline font-semibold text-headline-lg text-rich-plum">
                And every occasion <em className="italic font-normal text-warm-rosewood">in between</em>
              </h3>
              <Link
                href="/events"
                className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:text-warm-rosewood"
              >
                <span>View all events</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
              {LOOKBOOK_COLUMNS.map((col, colIdx) => (
                <div
                  key={colIdx}
                  className={`flex flex-col gap-10 ${colIdx === 1 ? 'md:mt-10' : ''}`}
                >
                  {col.map((item) => (
                    <Link key={item.title} href={item.href} className="group flex flex-col gap-3">
                      <div
                        className={`relative overflow-hidden rounded-media border border-soft-gold/60 bg-soft-linen ${
                          item.ratio === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'
                        }`}
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="photo-champagne object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="flex flex-col gap-1 pt-1">
                        <span className="font-body text-label-md text-warm-rosewood uppercase tracking-widest">
                          {item.kicker}
                        </span>
                        <h4 className="font-headline font-semibold text-headline-md text-rich-plum group-hover:text-warm-rosewood transition-colors">
                          {item.title}
                        </h4>
                        <p className="font-body text-body-md text-rich-plum/80">{item.blurb}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 4: 2-Column Asymmetric Editorial Split ("How It Works" + Sticky Portrait + Pull-Quote) */}
      <section
        id="process"
        className="relative overflow-x-clip bg-soft-linen py-section-lg border-y border-soft-gold/35"
      >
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
        <div className="relative z-10 container-1200 px-gutter-lg flex flex-col gap-gutter-2xl">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div>
              <span className="block font-body text-label-md text-rich-plum uppercase tracking-widest mb-gutter-xs">
                How It Works
              </span>
              <h2 className="font-headline font-semibold text-display-md text-rich-plum">
                From date to <em className="italic font-normal text-warm-rosewood">unhurried</em> toast
              </h2>
            </div>
            <a
              href={waLink("Hi The Momentia — I'd like to speak with a planner.")}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:text-warm-rosewood"
            >
              <span>Ask a planner on WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <ProcessStepper />
        </div>
      </section>

      {/* STAGE 5: Bottom Enquiry Band ("Save your date today") */}
      <section id="booking" className="relative overflow-hidden bg-warm-white py-section-lg">
        <div className="relative z-10 container-1200 px-gutter-lg">
          <div className="luxury-card rounded-card p-gutter-2xl flex flex-col gap-gutter-lg">
            <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-xs">
              <h2 className="font-headline font-semibold text-display-md text-rich-plum">
                Save your <em className="italic font-normal text-warm-rosewood">date</em> today
              </h2>
              <p className="font-body text-body-md text-rich-plum/85 tabular-nums">
                Intimate home gatherings begin at {SITE.startingPrice}. Custom mood board within 24
                hours. No package lock-in.
              </p>
            </div>

            <QuoteForm idPrefix="home-booking" layout="3col" />
          </div>
        </div>
      </section>
    </div>
  );
}
