import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { IMAGES, waLink } from '@/lib/momentia-data';
import { PageHero } from '@/components/PageHero';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { Accent, ButtonLink, Photo, PlanSection, PullQuote, Section, SectionHead, Steps } from '@/components/ui';

export const metadata: Metadata = pageMeta({
  title: 'Why Choose The Momentia | Event Decorators in Greater Noida West',
  description:
    'One person handles decor, cake, photos and surprise. Your room is ready 80 minutes before guests, with a clear price and no fixed packages.',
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

const COMPARE = [
  ['Vendors', 'Juggling 4+ separate florists, bakers & photographers', 'One accountable coordinator from brief to wrap'],
  ['Setup timing', 'Rushing as early guests walk through the door', 'Completely staged 80 minutes before arrival'],
  ['Signature surprise', 'Often skipped due to last-minute stress', 'Included & staged quietly before guests arrive'],
  ['Pricing', 'Unplanned delivery & add-on fees', 'Transparent single-sheet quote, no package lock-in'],
];

export default function WhyChooseUsPage() {
  return (
    <div>
      <PageHero
        seoH1="Event decorators in Greater Noida West"
        image={IMAGES.promise_coordinator}
        imageAlt="Momentia coordinator arranging florals and candles before guests arrive"
        crumb="Why Choose Us"
        eyebrow="One coordinator · ready early"
        title={<>You host. We <Accent light>handle.</Accent></>}
        subtitle="One dedicated coordinator, a signature surprise, and every room styled 80 minutes before guests arrive."
        actions={
          <>
            <ButtonLink href="#plan" variant="light" arrow>Plan my celebration</ButtonLink>
            <a href={waLink("Hi The Momentia — I'd like to speak with a planner.")} target="_blank" rel="noopener noreferrer" className="h-12 inline-flex items-center gap-2 px-5 rounded-full font-body text-label-lg text-warm-white hover:bg-warm-white/10">
              <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" /> Chat on WhatsApp
            </a>
          </>
        }
      />

      <Section tone="ivory" label="Three promises">
        <SectionHead eyebrow="Our promise" title={<>Three things we <Accent>never</Accent> skip</>} />
        <div className="grid gap-gutter-lg md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div key={p.title} className="flex flex-col gap-gutter-md">
              <Photo src={p.image} alt={p.alt} ratio="aspect-[4/5]" sizes="(max-width: 768px) 100vw, 33vw" />
              <span className="font-body text-label-md uppercase tracking-[0.18em] text-warm-rosewood">0{i + 1}</span>
              <h3 className="font-headline text-headline-lg text-rich-plum -mt-2">{p.title}</h3>
              <p className="font-body text-body-md text-rich-plum/70">{p.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="plum" label="The last 80 minutes">
        <SectionHead light eyebrow="The countdown" title={<>Ready <Accent light>80 minutes</Accent> before</>} intro="Zero last-minute vendor stress. Here is what happens before your doorbell rings." />
        <Steps light steps={TIMELINE_STEPS.map((s) => ({ meta: s.time, title: s.title, detail: s.detail }))} />
      </Section>

      <Section tone="ivory" label="Compared">
        <SectionHead eyebrow="The difference" title={<>Doing it yourself vs. <Accent>The Momentia</Accent></>} />
        <div className="rounded-card border border-soft-gold/40 overflow-hidden">
          <div className="hidden md:grid grid-cols-[1fr_1.5fr_1.5fr] bg-soft-linen font-body text-label-md uppercase tracking-[0.15em] text-rich-plum/70">
            <span className="p-gutter-md" />
            <span className="p-gutter-md">Usual way</span>
            <span className="p-gutter-md text-warm-rosewood">With us</span>
          </div>
          {COMPARE.map(([k, a, b]) => (
            <div key={k} className="grid md:grid-cols-[1fr_1.5fr_1.5fr] border-t border-soft-gold/30 first:border-t-0 md:first:border-t">
              <span className="px-gutter-md pt-gutter-md md:p-gutter-md font-headline text-title-lg text-rich-plum">{k}</span>
              <span className="px-gutter-md md:p-gutter-md font-body text-body-md text-rich-plum/55 line-through decoration-rich-plum/25">{a}</span>
              <span className="px-gutter-md pb-gutter-md md:p-gutter-md font-body text-body-md text-rich-plum">{b}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="linen" label="Founder's note">
        <div className="grid gap-gutter-2xl lg:grid-cols-[0.8fr_1.2fr] items-center">
          <Photo src={IMAGES.decor_balloon_arch} alt="Completed living room balloon and floral arch setup" ratio="aspect-[4/5]" sizes="(max-width: 1024px) 100vw, 40vw" />
          <PullQuote
            quote="You should never spend your own celebration coordinating florists or checking the cake table."
            by="Founder, The Momentia"
            detail="Greater Noida West studio"
          />
        </div>
      </Section>

      <PlanSection idPrefix="why-plan" />
    </div>
  );
}
