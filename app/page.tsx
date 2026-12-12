import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { GALLERY_ITEMS, IMAGES, OCCASIONS_DATA, SITE, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { FaqAccordion } from '@/components/FaqAccordion';
import { OccasionExplorer, type ExplorerItem } from '@/components/OccasionExplorer';
import { Accent, ButtonLink, Eyebrow, PlanSection, PullQuote, Section, SectionHead, TextLink } from '@/components/ui';

export const metadata: Metadata = pageMeta({
  title: 'The Momentia — Home & Private-Venue Celebrations in Greater Noida West',
  description:
    'Bespoke birthdays, anniversaries, baby showers and intimate weddings styled at home or a private venue in Greater Noida West, Delhi NCR. Ready 80 minutes before your first guest.',
  path: '',
});

const EXPLORER: ExplorerItem[] = ['birthdays', 'anniversaries', 'baby-showers', 'family-celebrations', 'weddings', 'corporate-dinners']
  .map((k) => OCCASIONS_DATA[k])
  .filter(Boolean)
  .map((o) => ({
    slug: o.slug,
    label: o.breadcrumbLabel,
    headline: `${o.headlineBefore}${o.headlineAccent}${o.headlineAfter}`,
    subtitle: o.subtitle,
    image: o.heroImage,
    alt: o.heroAlt,
    points: o.middleSection.type === 'spec-sheet' ? o.middleSection.items.slice(0, 4).map((x) => `${x.title} — ${x.detail}`) : o.cards.slice(0, 4).map((c) => `${c.title} — ${c.description}`),
    moods: o.cards.slice(0, 3).map((c) => c.title),
  }));

const CHAPTERS = [
  {
    n: '01',
    when: 'Two weeks before',
    title: 'You send one message.',
    body: 'The occasion, a date, roughly how many people, and a photo of the room. That is all we need. Within 24 hours you get a mood board and a single-page quote — no calls, no packages.',
    image: IMAGES.promise_venue,
    alt: 'Long candlelit dinner table styled for a family celebration',
  },
  {
    n: '02',
    when: 'The afternoon of',
    title: 'We quietly take over your home.',
    body: 'Your coordinator arrives with florals, linen, candles, the cake and the surprise. By the time you have finished getting ready, the room is done — 80 minutes before the first doorbell.',
    image: IMAGES.promise_coordinator,
    alt: 'Coordinator lighting candles and adjusting florals before guests arrive',
  },
  {
    n: '03',
    when: 'The evening',
    title: 'You are simply a guest.',
    body: 'A photographer catches the real moments. Nobody needs you in the kitchen. Afterwards we pack down every stem and tape mark, and your living room is yours again.',
    image: IMAGES.blossom_hero_family,
    alt: 'Family sharing an unhurried candlelit toast at home',
  },
];

const MARQUEE = ['Birthdays', 'Anniversaries', 'Godh Bharai', 'Haldi & Mehendi', 'Proposals', 'Housewarmings', 'Diwali evenings', 'Founder dinners', 'First birthdays', 'Golden jubilees'];

export default function HomePage() {
  const photos = GALLERY_ITEMS.slice(0, 5);
  return (
    <div className="bg-warm-white">
      {/* Hero: light, editorial, collage */}
      <section className="relative pt-28 lg:pt-32 pb-section-md overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-dusty-rose/20 blur-3xl" aria-hidden="true" />
        <div className="relative container-1200 px-gutter-lg grid gap-gutter-2xl lg:grid-cols-[1.05fr_1fr] items-center">
          <div className="flex flex-col items-start gap-gutter-lg">
            <Eyebrow>Celebration studio · Greater Noida West</Eyebrow>
            <h1 className="font-headline font-light text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.02] tracking-[-0.02em] text-rich-plum text-balance">
              Be a <Accent>guest</Accent> at your own celebration.
            </h1>
            <p className="font-body text-body-lg text-rich-plum/75 max-w-lg text-pretty">
              We design, style and run birthdays, anniversaries and family gatherings in your home — and have the room ready 80 minutes before anyone arrives.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <ButtonLink href="#plan" arrow>Plan my celebration</ButtonLink>
              <a href={waLink("Hi The Momentia — I'd like to plan a celebration.")} target="_blank" rel="noopener noreferrer" className="h-12 inline-flex items-center gap-2 px-5 rounded-full font-body text-label-lg text-rich-plum hover:bg-rich-plum/5">
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" /> Chat on WhatsApp
              </a>
            </div>
            <dl className="grid grid-cols-3 gap-gutter-lg pt-gutter-lg border-t border-rich-plum/10 w-full max-w-lg">
              {[
                ['1', 'coordinator, start to finish'],
                ['80', 'minutes ready early'],
                [SITE.startingPrice, 'intimate gatherings from'],
              ].map(([v, l]) => (
                <div key={l} className="flex flex-col gap-1">
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-headline text-headline-lg text-rich-plum leading-none">{v}</dd>
                  <dd className="font-body text-label-md text-rich-plum/60">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative h-[440px] sm:h-[540px]">
            <div className="absolute right-0 top-0 w-[68%] h-[82%] rounded-[28px] overflow-hidden shadow-2xl shadow-rich-plum/20">
              <SafeImage src={IMAGES.decor_memory_wall} alt="Candlelit family celebration at home with a photo memory wall" fill priority sizes="(max-width: 1024px) 70vw, 36vw" className="photo-champagne object-cover hero-kenburns" />
            </div>
            <div className="absolute left-0 bottom-0 w-[50%] h-[52%] rounded-[24px] overflow-hidden border-[6px] border-warm-white shadow-xl -rotate-3">
              <SafeImage src={IMAGES.decor_balloon_arch} alt="Pastel balloon and floral arch in a living room" fill priority sizes="(max-width: 1024px) 50vw, 26vw" className="photo-champagne object-cover" />
            </div>
            <div className="absolute right-[4%] bottom-[6%] rounded-2xl bg-warm-white shadow-xl px-4 py-3 flex items-center gap-3 rotate-2">
              <span className="w-10 h-10 rounded-full bg-sage-mist flex items-center justify-center font-headline text-title-lg text-rich-plum">✓</span>
              <span className="flex flex-col">
                <span className="font-body text-label-lg text-rich-plum">Room ready</span>
                <span className="font-body text-label-md text-rich-plum/60">5:40 PM · guests at 7</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="border-y border-rich-plum/10 bg-soft-linen overflow-hidden py-4" aria-hidden="true">
        <div className="marquee flex w-max gap-10 font-headline italic text-headline-md text-rich-plum/70 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="flex items-center gap-10">{m}<span className="text-soft-gold not-italic">✦</span></span>
          ))}
        </div>
      </div>

      {/* Occasion explorer */}
      <Section tone="ivory" id="occasions" label="Explore occasions">
        <SectionHead eyebrow="What are you planning?" title={<>Pick an occasion. <Accent>See it styled.</Accent></>} action={<TextLink href="/events">All occasions</TextLink>} />
        <OccasionExplorer items={EXPLORER} />
      </Section>

      {/* Story in three chapters */}
      <section aria-label="How it feels" className="bg-soft-linen py-section-md lg:py-section-lg">
        <div className="container-1200 px-gutter-lg">
          <SectionHead align="center" eyebrow="How it feels" title={<>Three moments. <Accent>One</Accent> message to start.</>} />
          <div className="flex flex-col gap-section-md">
            {CHAPTERS.map((c, i) => (
              <article key={c.n} className={`grid gap-gutter-xl lg:gap-section-md lg:grid-cols-2 items-center ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <div className="relative aspect-[5/4] rounded-card overflow-hidden">
                  <SafeImage src={c.image} alt={c.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="photo-champagne object-cover" />
                </div>
                <div className="flex flex-col gap-gutter-md max-w-md">
                  <span className="font-headline text-[5rem] leading-none text-soft-gold/70">{c.n}</span>
                  <Eyebrow>{c.when}</Eyebrow>
                  <h3 className="font-headline font-light text-display-md text-rich-plum">{c.title}</h3>
                  <p className="font-body text-body-lg text-rich-plum/75">{c.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-section-md flex justify-center">
            <ButtonLink href="#plan" arrow>Send my one message</ButtonLink>
          </div>
        </div>
      </section>

      {/* Included in every celebration */}
      <Section tone="ivory" label="Included in every celebration">
        <SectionHead
          eyebrow="One booking covers it all"
          title={<>Everything in the room, <Accent>from one team.</Accent></>}
          intro="No separate florist, baker, photographer or decorator to chase. These come with every celebration — you only choose the style."
          action={<TextLink href="/why-choose-us">Why one team works better</TextLink>}
        />
        <div className="grid gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
          {[
            [IMAGES.blossom_detail_florals, 'Fresh florals & decor', 'Stems, linen, candles and backdrops proportioned to your room.'],
            [IMAGES.blossom_detail_cake, 'Artisanal cake', 'Eggless botanical tiers, baked to order for your date.'],
            [IMAGES.decor_dessert_table, 'Candid photographs', 'A discreet photographer catching the real moments.'],
            [IMAGES.promise_surprise, 'A signature surprise', 'A keepsake reveal made for your guest of honour.'],
          ].map(([src, t, d], i) => (
            <div key={t} className="group flex flex-col gap-gutter-md">
              <div className="relative aspect-[4/5] rounded-card overflow-hidden">
                <SafeImage src={src} alt={t} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="photo-champagne object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-warm-white/90 flex items-center justify-center font-headline text-title-lg text-rich-plum">{i + 1}</span>
              </div>
              <h3 className="font-headline text-headline-md text-rich-plum">{t}</h3>
              <p className="font-body text-body-md text-rich-plum/70 -mt-2">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Price + promise */}
      <section aria-label="Price and promise" className="pb-section-md lg:pb-section-lg">
        <div className="container-1200 px-gutter-lg grid gap-gutter-lg lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[28px] bg-soft-linen p-gutter-xl lg:p-gutter-2xl flex flex-col gap-gutter-lg">
            <Eyebrow>Honest pricing</Eyebrow>
            <h2 className="font-headline font-light text-display-md text-rich-plum text-balance">
              Intimate home celebrations from <Accent>{SITE.startingPrice}.</Accent>
            </h2>
            <p className="font-body text-body-lg text-rich-plum/75 max-w-xl">
              No fixed packages. Your quote is built around three things, and you see every line before you say yes.
            </p>
            <div className="grid gap-gutter-md sm:grid-cols-3">
              {[
                ['Guests', 'Ten family members or a hundred friends.'],
                ['Space', 'Living room, terrace, or a private venue.'],
                ['Extras', 'Cake tiers, photo hours, catering — only if you want.'],
              ].map(([t, d]) => (
                <div key={t} className="border-t border-rich-plum/15 pt-gutter-md flex flex-col gap-1">
                  <h3 className="font-headline text-headline-md text-rich-plum">{t}</h3>
                  <p className="font-body text-body-md text-rich-plum/70">{d}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              <ButtonLink href="#plan" arrow>Get my free quote</ButtonLink>
              <a href={waLink('Hi The Momentia — could you share a rough price for my celebration?')} target="_blank" rel="noopener noreferrer" className="h-12 inline-flex items-center gap-2 px-5 rounded-full font-body text-label-lg text-rich-plum hover:bg-rich-plum/5">
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" /> Ask a rough price
              </a>
            </div>
          </div>
          <div className="relative rounded-[28px] overflow-hidden bg-rich-plum text-warm-white p-gutter-xl lg:p-gutter-2xl flex flex-col gap-gutter-md min-h-[380px]">
            <SafeImage src={IMAGES.promise_coordinator} alt="" ariaHidden fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover opacity-25" />
            <div className="relative flex flex-col gap-gutter-md h-full">
              <Eyebrow light>Our promise</Eyebrow>
              <p className="font-headline text-[4.5rem] leading-none text-soft-gold">80<span className="text-headline-lg"> min</span></p>
              <h2 className="font-headline font-light text-headline-lg">Your room is ready before your first guest. Every time.</h2>
              <ul className="flex flex-col gap-2 font-body text-body-md text-warm-white/85 mt-auto">
                <li>✓ Mood board within 24 hours</li>
                <li>✓ One coordinator, start to finish</li>
                <li>✓ Clean pack-down after</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <Section tone="ivory" label="What hosts say">
        <div className="flex flex-col items-center text-center [&_figure]:items-center [&_figcaption]:justify-center">
          <PullQuote quote="For the first time, I was actually in the room laughing with my parents instead of chasing decorators." by="Ananya & Siddharth" detail="25th anniversary dinner · home terrace" />
        </div>
      </Section>

      {/* Gallery mosaic */}
      <section aria-label="Recent setups" className="pb-section-md lg:pb-section-lg">
        <div className="container-1200 px-gutter-lg">
          <div className="grid gap-gutter-md grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:h-[620px]">
            {photos.map((g, i) => (
              <Link key={g.id} href="/gallery" className={`group relative overflow-hidden rounded-card ${i === 0 ? 'col-span-2 row-span-2 aspect-square lg:aspect-auto' : 'aspect-square lg:aspect-auto'} ${i === 4 ? 'hidden lg:block' : ''}`}>
                <SafeImage src={g.image} alt={g.alt} fill sizes={i === 0 ? '(max-width: 1024px) 100vw, 50vw' : '25vw'} className="photo-champagne object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-rich-plum/80 to-transparent font-body text-label-md text-warm-white opacity-0 group-hover:opacity-100 transition">{g.title}</span>
              </Link>
            ))}
          </div>
          <div className="mt-gutter-lg flex justify-center">
            <TextLink href="/gallery">Browse the full gallery</TextLink>
          </div>
        </div>
      </section>

      {/* Questions */}
      <Section tone="linen" label="Questions">
        <div className="grid gap-gutter-2xl lg:grid-cols-[1fr_1.4fr]">
          <SectionHead eyebrow="Before you ask" title={<>Good <Accent>questions</Accent></>} intro={<>Weekends usually fill 1–3 weeks ahead. <a href="#plan" className="underline decoration-soft-gold underline-offset-4">Hold your date</a> — it&rsquo;s free.</>} />
          <FaqAccordion
            items={[
              { question: 'Our flat is small. Will it still look good?', answer: 'Yes — that is what we design for. Everything is proportioned to your furniture and light, so it feels full, not crowded.' },
              { question: 'What does it cost?', answer: `Intimate home gatherings start at ${SITE.startingPrice}. Your quote depends on guests, space and extras, and you see every line before you say yes.` },
              { question: 'Can I see the plan before booking?', answer: 'Yes. You get a mood board and a single-page quote within 24 hours of your message.' },
              { question: 'Do you offer eggless cakes?', answer: 'Every flavour can be made eggless, baked to order for your date.' },
            ]}
          />
        </div>
      </Section>

      <PlanSection idPrefix="home-plan" title={<>Your date, <Accent light>our job.</Accent></>} />
    </div>
  );
}
