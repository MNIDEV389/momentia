import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { IMAGES } from '@/lib/momentia-data';
import { PageHero } from '@/components/PageHero';
import { Accent, ButtonLink, Photo, PlanSection, PullQuote, Section, SectionHead, Steps } from '@/components/ui';

export const metadata: Metadata = pageMeta({
  title: 'About The Momentia | Home Celebration Studio in Greater Noida West',
  description:
    'A small celebration studio in Greater Noida West that decorates and runs birthdays, anniversaries and family functions at home across Noida and Delhi NCR.',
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
    <div>
      <PageHero
        seoH1="Home celebration studio · Greater Noida West"
        image={IMAGES.blossom_hero_family}
        imageAlt="Multi-generational Indian family celebrating together"
        crumb="About Us"
        eyebrow="A small studio in Greater Noida West"
        title={<>Celebrate without the <Accent light>checklist.</Accent></>}
        subtitle="Quiet craft for birthdays, anniversaries, baby showers, weddings & family gatherings — styled in your own home."
        actions={<ButtonLink href="#plan" variant="light" arrow>Plan my celebration</ButtonLink>}
      />

      <Section tone="ivory" label="Our story">
        <div className="grid gap-gutter-2xl lg:grid-cols-2 items-center">
          <SectionHead
            eyebrow="Why we started"
            title={<>The best parties happen <Accent>at home.</Accent></>}
            intro="We started The Momentia because hosts kept missing their own celebrations — answering vendor calls, fixing balloons, checking the cake. So we became the one team that handles all of it, quietly, before anyone arrives."
          />
          <Photo src={IMAGES.blossom_editorial_hero} alt="Sunlit living room styled with pastel florals" ratio="aspect-[4/3]" sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
      </Section>

      <Section tone="linen" label="Values">
        <SectionHead eyebrow="What we believe" title={<>Three quiet <Accent>values</Accent></>} />
        <div className="grid gap-gutter-lg md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="rounded-card bg-warm-white overflow-hidden flex flex-col">
              <Photo src={v.image} alt={v.alt} ratio="aspect-[4/3]" className="!rounded-none" sizes="(max-width: 768px) 100vw, 33vw" />
              <div className="p-gutter-lg flex flex-col gap-1">
                <h3 className="font-headline text-headline-md text-rich-plum">{v.title}</h3>
                <p className="font-body text-body-md text-rich-plum/70">{v.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="ivory" label="How we work">
        <SectionHead eyebrow="How we work" title={<>From first message to <Accent>first guest</Accent></>} />
        <Steps steps={PROCESS_CARDS.map((p) => ({ title: p.title, detail: p.detail }))} />
      </Section>

      <Section tone="plum" label="Founder's note">
        <PullQuote
          light
          quote="Every home we step into is treated with the quiet care we would give our own family's table."
          by="Founder, The Momentia"
          detail="Single-coordinator promise"
        />
      </Section>

      <PlanSection idPrefix="about-plan" />
    </div>
  );
}
