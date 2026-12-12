import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';


import { IMAGES, SITE, waLink } from '@/lib/momentia-data';

import { FaqAccordion } from '@/components/FaqAccordion';

import { PageHero } from '@/components/PageHero';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { Accent, ButtonLink, Eyebrow, Photo, PhotoTile, PlanSection, Section, SectionHead } from '@/components/ui';

export const metadata: Metadata = pageMeta({
  title: 'Party & Event Decoration Services in Greater Noida West | The Momentia',
  description:
    'Home decoration for birthdays, anniversaries, baby showers, family functions, small weddings and corporate dinners in Greater Noida West, Noida and Delhi NCR.',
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
    <div>
      <PageHero
        seoH1="Party & event decoration · Greater Noida West"
        image={IMAGES.decor_balloon_arch}
        imageAlt="Pastel balloon and floral arch styled inside a sunlit living room"
        crumb="Events"
        eyebrow="Every occasion · home or private venue"
        title={<>Whatever you&rsquo;re <Accent light>celebrating.</Accent></>}
        subtitle="Custom decor, artisanal cake, candid photos & surprise staged cleanly."
        actions={
          <>
            <ButtonLink href="#plan" variant="light" arrow>Plan my celebration</ButtonLink>
            <a href={waLink("Hi The Momentia — I'd like to explore event options.")} target="_blank" rel="noopener noreferrer" className="h-12 inline-flex items-center gap-2 px-5 rounded-full font-body text-label-lg text-warm-white hover:bg-warm-white/10">
              <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" /> Chat on WhatsApp
            </a>
          </>
        }
      />

      <Section tone="ivory" label="Most requested">
        <SectionHead eyebrow="Most requested" title={<>Our four <Accent>signatures</Accent></>} />
        <div className="grid gap-gutter-lg sm:grid-cols-2">
          {HIGHLIGHT_OCCASIONS.map((o, i) => (
            <PhotoTile key={o.title} href={o.href} image={o.image} alt={o.alt} title={o.title} sub={o.blurb} kicker={`0${i + 1}`} ratio="aspect-[4/3]" priority={i < 2} sizes="(max-width: 640px) 100vw, 50vw" />
          ))}
        </div>
      </Section>

      <Section tone="linen" label="More occasions">
        <SectionHead eyebrow="And everything in between" title={<>More ways to <Accent>gather</Accent></>} intro="Unsure which style fits your home? Ask us — we'll suggest two or three that suit your space." />
        <div className="grid gap-gutter-lg grid-cols-2 lg:grid-cols-3">
          {MORE_OCCASIONS.map((o) => (
            <PhotoTile key={o.title} href={o.href} image={o.image} alt={o.alt} title={o.title} sub={o.blurb} ratio="aspect-[4/5]" sizes="(max-width: 1024px) 50vw, 33vw" />
          ))}
        </div>
      </Section>

      <Section tone="ivory" label="Where we style">
        <SectionHead eyebrow="Where" title={<>At home, or a <Accent>private venue</Accent></>} align="center" />
        <div className="grid gap-gutter-lg md:grid-cols-2">
          {[
            [IMAGES.decor_terrace_brunch, 'Sunlit terrace celebration canopy with floral table', 'At your home', 'Living room, balcony, or terrace—styled cleanly and packed down after.'],
            [IMAGES.corp_dinner_hero, 'Private candlelit dining room', 'Arranged venue', 'Private dining rooms and gardens with optional catering handled.'],
          ].map(([src, alt, t, d]) => (
            <div key={t} className="flex flex-col gap-gutter-md">
              <Photo src={src} alt={alt} ratio="aspect-[16/10]" sizes="(max-width: 768px) 100vw, 50vw" />
              <Eyebrow>{t}</Eyebrow>
              <p className="font-headline text-headline-lg text-rich-plum -mt-2">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="linen" label="Questions">
        <div className="grid gap-gutter-2xl lg:grid-cols-[1fr_1.4fr]">
          <SectionHead eyebrow="Good to know" title="Quick answers" intro={<>More in our <a href="/faq" className="underline decoration-soft-gold underline-offset-4">full FAQ</a>.</>} />
          <FaqAccordion items={EVENT_FAQS} />
        </div>
      </Section>

      <PlanSection idPrefix="events-plan" />
    </div>
  );
}
