import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock, IndianRupee, MapPin, Sparkles, UserCheck, Gift, Camera, Flower2 } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import { GALLERY_ITEMS, HIGHLIGHT_CARDS, IMAGES, LOOKBOOK_COLUMNS, PROCESS_STEPS, SITE, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { FaqAccordion } from '@/components/FaqAccordion';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import {
  Accent,
  ButtonLink,
  Eyebrow,
  Photo,
  PhotoTile,
  PlanSection,
  PullQuote,
  Section,
  SectionHead,
  TextLink,
  WhatsAppButton,
} from '@/components/ui';

export const metadata: Metadata = pageMeta({
  title: 'The Momentia — Home & Private-Venue Celebrations in Greater Noida West',
  description:
    'Bespoke birthdays, anniversaries, baby showers and intimate weddings styled at home or a private venue in Greater Noida West, Delhi NCR. Ready 80 minutes before your first guest.',
  path: '',
});

const MORE_OCCASIONS = LOOKBOOK_COLUMNS.flat();

const INCLUDED = [
  { icon: Flower2, title: 'Decor & florals', detail: 'Fresh stems, linen and candles proportioned to your room.' },
  { icon: Sparkles, title: 'Artisanal cake', detail: 'Eggless botanical tiers, baked to order.' },
  { icon: Camera, title: 'Candid photos', detail: 'A discreet photographer catching the real moments.' },
  { icon: Gift, title: 'Signature surprise', detail: 'A keepsake reveal made for your guest of honour.' },
];

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero */}
      <section className="relative min-h-[92vh] flex flex-col justify-end pt-28 overflow-hidden bg-rich-plum">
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
            <Eyebrow light>Home &amp; private-venue celebrations · Greater Noida West</Eyebrow>
            <h1 className="hero-heading-shadow font-headline font-light text-display-xl text-warm-white text-balance">
              Your celebration, <Accent light>handled.</Accent>
            </h1>
            <p className="hero-body-shadow font-body text-body-lg text-warm-white/90 max-w-xl text-pretty">
              One coordinator designs and styles everything — florals, cake, candid photos — and has it ready 80 minutes
              before your first guest. You just arrive.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <ButtonLink href="#plan" variant="light" arrow>
                Plan my celebration
              </ButtonLink>
              <a
                href={waLink("Hi The Momentia — I'd like to plan a celebration.")}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 inline-flex items-center gap-2 px-5 rounded-full font-body text-label-lg text-warm-white hover:bg-warm-white/10"
              >
                <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" />
                Chat on WhatsApp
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

      {/* 2. Plain facts */}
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
                <span className="w-10 h-10 rounded-full bg-soft-linen flex items-center justify-center shrink-0" aria-hidden="true">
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

      {/* 2b. The story: the host who misses her own party */}
      <Section tone="ivory" label="Why we exist">
        <div className="grid gap-gutter-2xl lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div className="flex flex-col gap-gutter-lg max-w-xl">
            <Eyebrow>Sound familiar?</Eyebrow>
            <h2 className="font-headline font-light text-display-md text-rich-plum text-balance">
              It&rsquo;s your mother&rsquo;s 60th. You spend it <Accent>on the phone.</Accent>
            </h2>
            <div className="flex flex-col gap-gutter-md font-body text-body-lg text-rich-plum/80">
              <p>
                The florist is running late. The baker wants the address again. The balloons are the wrong shade, and the
                photographer hasn&rsquo;t replied. Guests ring the bell while you&rsquo;re still taping the backdrop.
              </p>
              <p>
                By the time the cake is cut, you&rsquo;ve missed the part you planned it all for — the look on her face.
              </p>
              <p className="font-headline italic text-headline-md text-rich-plum">
                We started The Momentia so that never happens to you.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-gutter-md">
            <div className="rounded-card bg-soft-linen p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-body text-label-md uppercase tracking-[0.18em] text-rich-plum/50">The usual way</span>
              <ul className="flex flex-col gap-2 font-body text-body-md text-rich-plum/60">
                <li>4–5 vendors to chase</li>
                <li>Setup while guests arrive</li>
                <li>Surprise quietly dropped</li>
                <li>Add-on fees at the end</li>
                <li>You clean up at midnight</li>
              </ul>
            </div>
            <div className="rounded-card bg-rich-plum text-warm-white p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-body text-label-md uppercase tracking-[0.18em] text-soft-gold">With us</span>
              <ul className="flex flex-col gap-2 font-body text-body-md text-warm-white/85">
                <li>One coordinator</li>
                <li>Ready 80 min early</li>
                <li>Surprise included</li>
                <li>One-page quote, upfront</li>
                <li>We pack down, you rest</li>
              </ul>
            </div>
            <a href="#plan" className="col-span-2 font-body text-label-lg text-warm-rosewood underline underline-offset-[6px] decoration-soft-gold min-h-11 inline-flex items-center">
              Give me the second column →
            </a>
          </div>
        </div>
      </Section>

      {/* 3. Occasions */}
      <Section tone="ivory" id="occasions">
        <SectionHead
          eyebrow="What we celebrate"
          title={<>Pick your <Accent>occasion</Accent></>}
          intro="Tap the one you are planning to see real setups, what is included and what it costs."
          action={<TextLink href="/events">All occasions</TextLink>}
        />
        <div className="grid gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHT_CARDS.map((c, i) => (
            <PhotoTile key={c.id} href={c.href} image={c.image} alt={c.alt} title={c.title} sub={c.blurb} priority={i < 2} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
          ))}
        </div>
        <div className="mt-gutter-lg grid gap-gutter-lg grid-cols-2 lg:grid-cols-3">
          {MORE_OCCASIONS.map((o) => (
            <PhotoTile key={o.title} href={o.href} image={o.image} alt={o.alt} title={o.title} ratio="aspect-[4/3]" sizes="(max-width: 1024px) 50vw, 33vw" />
          ))}
        </div>
      </Section>

      {/* 4. What's included */}
      <Section tone="linen" label="What every celebration includes">
        <div className="grid gap-gutter-2xl lg:grid-cols-2 items-center">
          <div className="relative">
            <Photo src={IMAGES.blossom_editorial_hero} alt="Sunlit Indian family home styled with pastel florals and organic balloons" ratio="aspect-[5/6]" sizes="(max-width: 1024px) 100vw, 50vw" />
            <Photo
              src={IMAGES.blossom_detail_cake}
              alt="Botanical buttercream cake detail"
              ratio="aspect-square"
              sizes="220px"
              className="!absolute -bottom-8 -right-4 sm:-right-8 w-40 sm:w-56 border-[6px] border-soft-linen shadow-xl"
            />
          </div>
          <div className="flex flex-col gap-gutter-xl">
            <SectionHead
              eyebrow="One booking, everything handled"
              title={<>Styled for your <Accent>living room</Accent>, not a ballroom.</>}
              intro="Every stem, candle and bake is proportioned to your furniture and natural light — and packed down cleanly after the last toast."
            />
            <ul className="grid gap-gutter-lg sm:grid-cols-2 -mt-gutter-lg">
              {INCLUDED.map(({ icon: I, title, detail }) => (
                <li key={title} className="flex flex-col gap-gutter-xs">
                  <span className="w-11 h-11 rounded-full bg-warm-white flex items-center justify-center" aria-hidden="true">
                    <I className="w-5 h-5 text-warm-rosewood" />
                  </span>
                  <h3 className="font-headline text-headline-md text-rich-plum">{title}</h3>
                  <p className="font-body text-body-md text-rich-plum/70">{detail}</p>
                </li>
              ))}
            </ul>
            <div>
              <TextLink href="/why-choose-us">Why families choose us</TextLink>
            </div>
          </div>
        </div>
      </Section>

      {/* 5. How it works */}
      <Section tone="ivory" label="How it works">
        <SectionHead
          eyebrow="How it works"
          title={<>Four steps. <Accent>Zero</Accent> vendor calls.</>}
          intro="From your first WhatsApp message to the last guest leaving — this is the whole process."
          action={<ButtonLink href="#plan" variant="outline" arrow>Start step one</ButtonLink>}
        />
        <ol className="grid gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((s) => (
            <li key={s.step} className="flex flex-col gap-gutter-md">
              <Photo src={s.image} alt={s.alt} ratio="aspect-[4/5]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
              <div className="flex flex-col gap-1">
                <span className="font-body text-label-md uppercase tracking-[0.18em] text-warm-rosewood">Step {s.step}</span>
                <h3 className="font-headline text-headline-md text-rich-plum">{s.title}</h3>
                <p className="font-body text-body-md text-rich-plum/70">{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 5b. Your day, hour by hour */}
      <Section tone="plum" label="Your day with us">
        <SectionHead
          light
          eyebrow="On the day"
          title={<>What <Accent light>your</Accent> evening actually looks like</>}
          intro="You get dressed. We do everything else. Here is a typical 7 PM celebration."
        />
        <ol className="grid gap-gutter-lg md:grid-cols-2 lg:grid-cols-4">
          {[
            ['4:30 PM', 'We arrive', 'Your coordinator and crew walk in with everything — florals, linen, candles, cake on ice.', 'You: getting ready'],
            ['5:40 PM', 'The room is ready', 'Backdrop up, table set, candles placed, surprise hidden. Every corner checked.', 'You: a quiet cup of chai'],
            ['7:00 PM', 'Guests arrive', 'The photographer is already shooting. The cake is chilled. Nobody needs you in the kitchen.', 'You: at the door, smiling'],
            ['10:30 PM', 'We pack down', 'Every balloon, stem and tape mark leaves with us. Your living room is yours again.', 'You: on the sofa'],
          ].map(([time, title, detail, you]) => (
            <li key={time} className="rounded-card border border-warm-white/15 bg-warm-white/[0.04] p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-headline text-display-md text-soft-gold leading-none">{time}</span>
              <h3 className="font-headline text-headline-md text-warm-white">{title}</h3>
              <p className="font-body text-body-md text-warm-white/70 flex-1">{detail}</p>
              <span className="font-body text-label-md text-dusty-rose">{you}</span>
            </li>
          ))}
        </ol>
      </Section>

      {/* 6. Testimonial */}
      <section className="relative bg-rich-plum overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[360px] lg:min-h-[560px]">
            <SafeImage src={IMAGES.blossom_hero_family} alt="Family gathering for an unhurried candlelit toast at home" fill sizes="(max-width: 1024px) 100vw, 50vw" className="photo-champagne object-cover" />
          </div>
          <div className="px-gutter-lg py-section-md lg:px-section-md flex items-center">
            <PullQuote
              light
              quote="For the first time, I was actually in the room laughing with my parents instead of chasing decorators."
              by="Ananya & Siddharth"
              detail="25th anniversary dinner · home terrace"
            />
          </div>
        </div>
      </section>

      {/* 7. Lookbook strip */}
      <Section tone="ivory" label="Recent setups">
        <SectionHead
          eyebrow="Lookbook"
          title={<>Recent <Accent>setups</Accent></>}
          action={<TextLink href="/gallery">See the full gallery</TextLink>}
        />
        <div className="no-scrollbar -mx-gutter-lg px-gutter-lg flex gap-gutter-lg overflow-x-auto snap-x snap-mandatory pb-2">
          {GALLERY_ITEMS.slice(0, 8).map((g) => (
            <Link key={g.id} href="/gallery" className="group snap-start shrink-0 w-[72%] sm:w-[42%] lg:w-[28%] flex flex-col gap-gutter-sm">
              <div className="relative aspect-[4/5] overflow-hidden rounded-card">
                <SafeImage src={g.image} alt={g.alt} fill sizes="(max-width: 640px) 72vw, 28vw" className="photo-champagne object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </div>
              <span className="font-body text-label-md uppercase tracking-[0.18em] text-warm-rosewood">{g.categoryLabel}</span>
              <span className="font-headline text-headline-md text-rich-plum -mt-1">{g.title}</span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 7b. Pricing honesty + promise */}
      <Section tone="linen" label="Pricing and our promise">
        <div className="grid gap-gutter-lg lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-card bg-warm-white p-gutter-xl flex flex-col gap-gutter-lg">
            <Eyebrow>Straight talk on price</Eyebrow>
            <h2 className="font-headline font-light text-display-md text-rich-plum text-balance">
              Intimate home celebrations start at <Accent>{SITE.startingPrice}.</Accent>
            </h2>
            <p className="font-body text-body-lg text-rich-plum/75 max-w-2xl">
              No packages to squeeze into. Your quote is built around three things — and you see every line before you say yes.
            </p>
            <div className="grid gap-gutter-md sm:grid-cols-3">
              {[
                ['Guests', 'Ten family members or a hundred friends — the setup is scaled to match.'],
                ['Space', 'A living-room corner, a terrace, or a private venue we arrange.'],
                ['Extras', 'Cake tiers, photography hours, catering — add only what you want.'],
              ].map(([t, d]) => (
                <div key={t} className="border-t border-rich-plum/15 pt-gutter-md flex flex-col gap-1">
                  <h3 className="font-headline text-headline-md text-rich-plum">{t}</h3>
                  <p className="font-body text-body-md text-rich-plum/70">{d}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              <ButtonLink href="#plan" arrow>Get my free quote</ButtonLink>
              <WhatsAppButton message="Hi The Momentia — could you share a rough price for my celebration?" label="Ask a rough price" />
            </div>
          </div>
          <div className="rounded-card bg-rich-plum text-warm-white p-gutter-xl flex flex-col gap-gutter-md">
            <Eyebrow light>Our promise</Eyebrow>
            <h2 className="font-headline font-light text-headline-lg">Ready 80 minutes early. Every time.</h2>
            <p className="font-body text-body-md text-warm-white/75">
              If your room isn&rsquo;t ready before your first guest, your coordinator answers for it personally. That&rsquo;s the whole point of having one.
            </p>
            <ul className="flex flex-col gap-2 font-body text-body-md text-warm-white/85 mt-auto">
              <li>✓ Mood board within 24 hours</li>
              <li>✓ No advance until you approve the plan</li>
              <li>✓ No package lock-in</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* 7c. Objections */}
      <Section tone="ivory" label="Before you ask">
        <div className="grid gap-gutter-2xl lg:grid-cols-[1fr_1.4fr]">
          <SectionHead
            eyebrow="Before you ask"
            title={<>The questions <Accent>everyone</Accent> asks first</>}
            intro={<>Weekends fill up 1–3 weeks ahead, especially around festivals. If you have a date, <a href="#plan" className="underline decoration-soft-gold underline-offset-4">hold it now</a> — it&rsquo;s free.</>}
          />
          <FaqAccordion
            items={[
              { question: 'Our flat is small. Will it still look good?', answer: 'Yes — that is exactly what we design for. We measure your space from photos and proportion everything to your furniture and light, so it feels full, not crowded.' },
              { question: 'Will you damage our walls or furniture?', answer: 'No. We use damage-free fixings, protect surfaces, and leave the room as we found it after pack-down.' },
              { question: 'Can I see the plan before paying?', answer: 'Yes. You get a mood board and a single-page quote within 24 hours. Nothing is booked until you approve it.' },
              { question: 'Is the cake really eggless?', answer: 'Every flavour can be made eggless, baked to order for your date.' },
              { question: 'What if I only want decor, not the full package?', answer: 'There is no fixed package. Tell us what you need and the quote covers only that.' },
            ]}
          />
        </div>
      </Section>

      {/* 8. Planner */}
      <PlanSection idPrefix="home-plan" />
    </div>
  );
}
