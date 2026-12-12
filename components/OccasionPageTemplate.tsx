import { OccasionConfig, OCCASIONS_DATA, SITE, waLink } from '@/lib/momentia-data';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';
import { SafeImage } from '@/components/SafeImage';
import { FaqAccordion } from '@/components/FaqAccordion';
import { PageHero } from '@/components/PageHero';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { Accent, ButtonLink, CheckList, Eyebrow, Photo, PhotoTile, PlanSection, Section, SectionHead } from '@/components/ui';

const SEO_H1: Record<string, string> = {
  "birthdays": "Birthday decoration at home · Greater Noida West",
  "anniversaries": "Anniversary decoration at home · Greater Noida West",
  "baby-showers": "Baby shower & Godh Bharai decoration · Greater Noida West",
  "family-celebrations": "Family function & housewarming decoration · Greater Noida West",
  "weddings": "Small wedding, haldi & mehendi decoration · Greater Noida West",
  "corporate-dinners": "Corporate event & private dinner decoration · Noida"
};

export function OccasionPageTemplate({ config: c }: { config: OccasionConfig }) {
  const m = c.middleSection;
  const g = c.galleryImages;
  const others = Object.values(OCCASIONS_DATA).filter((o) => o.slug !== c.slug).slice(0, 3);
  return (
    <div>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: 'Home', path: '' },
            { name: 'Events', path: '/events' },
            { name: c.breadcrumbLabel, path: `/events/${c.slug}` },
          ]),
          faqJsonLd(c.faqs),
        ]}
      />

      <PageHero
        image={c.heroImage}
        imageAlt={c.heroAlt}
        parent={{ label: 'Events', href: '/events' }}
        crumb={c.breadcrumbLabel}
        eyebrow={c.eyebrow}
        seoH1={SEO_H1[c.slug]}
        title={<>{c.headlineBefore}<Accent light>{c.headlineAccent}</Accent>{c.headlineAfter}</>}
        subtitle={c.subtitle}
        actions={
          <>
            <ButtonLink href="#plan" variant="light" arrow>{c.heroCta}</ButtonLink>
            <a href={waLink(`Hi The Momentia — I'd like to plan ${c.breadcrumbLabel.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="h-12 inline-flex items-center gap-2 px-5 rounded-full font-body text-label-lg text-warm-white hover:bg-warm-white/10">
              <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" /> Chat on WhatsApp
            </a>
          </>
        }
      />

      {/* Styles */}
      <Section tone="ivory" label="Styles">
        <SectionHead
          eyebrow="Choose a mood"
          title={<>{c.gridHeadingBefore}<Accent>{c.gridHeadingAccent}</Accent></>}
          intro={c.showStartingPrice ? `${c.croStripText} Tell us which one — every style is adapted to your room. From ${SITE.startingPrice}.` : `${c.croStripText} Tell us which one — every style is adapted to your space.`}
        />
        <div className="grid gap-gutter-lg grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {c.cards.map((card) => (
            <PhotoTile key={card.title} href="#plan" image={card.image} alt={card.alt} title={card.title} sub={card.description} ratio="aspect-[4/3]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
          ))}
        </div>
      </Section>

      {/* What's included / middle */}
      <Section tone="linen" label="What we take care of">
        {m.type === 'two-card' ? (
          <div className="grid gap-gutter-lg md:grid-cols-2">
            {[[m.leftKicker, m.leftTitle, m.leftBody], [m.rightKicker, m.rightTitle, m.rightBody]].map(([k, t, b]) => (
              <div key={t} className="rounded-card bg-warm-white p-gutter-xl flex flex-col gap-gutter-sm">
                <Eyebrow>{k}</Eyebrow>
                <h2 className="font-headline font-light text-display-md text-rich-plum">{t}</h2>
                <p className="font-body text-body-lg text-rich-plum/75">{b}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-gutter-2xl lg:grid-cols-2 items-center">
            <Photo src={m.image} alt={m.imageAlt} ratio="aspect-[5/6]" sizes="(max-width: 1024px) 100vw, 50vw" />
            <div className="flex flex-col gap-gutter-lg">
              {m.type === 'spec-sheet' ? (
                <>
                  <SectionHead eyebrow={m.eyebrow} title={m.heading} />
                  <ul className="grid gap-gutter-lg sm:grid-cols-2 -mt-gutter-lg">
                    {m.items.map((it) => (
                      <li key={it.num} className="flex flex-col gap-1 border-t border-rich-plum/15 pt-gutter-md">
                        <span className="font-body text-label-md text-warm-rosewood tracking-[0.18em]">{it.num}</span>
                        <h3 className="font-headline text-headline-md text-rich-plum">{it.title}</h3>
                        <p className="font-body text-body-md text-rich-plum/70">{it.detail}</p>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <SectionHead eyebrow={m.kicker} title={m.heading} intro={m.body} />
                  <CheckList items={['One coordinator from call to pack-down', 'Ready 80 minutes before guests', 'Single-sheet quote, no lock-in']} />
                </>
              )}
            </div>
          </div>
        )}
      </Section>

      {/* Band */}
      <section className="relative h-[52vh] min-h-[340px] overflow-hidden bg-rich-plum flex items-end">
        <SafeImage src={c.bandImage} alt={c.bandAlt} fill sizes="100vw" className="photo-champagne object-cover" />
        <div className="absolute inset-0 hero-bottom-scrim" aria-hidden="true" />
        <p className="relative container-1200 px-gutter-lg pb-gutter-2xl font-headline font-light text-display-lg text-warm-white hero-heading-shadow">
          {c.bandBefore}<Accent light>{c.bandAccent}</Accent>{c.bandAfter}
        </p>
      </section>

      {/* Gallery */}
      <Section tone="ivory" label="Gallery">
        <SectionHead eyebrow="Recent work" title={<>{c.galleryHeadingBefore}<Accent>{c.galleryHeadingAccent}</Accent>{c.galleryHeadingAfter}</>} action={<ButtonLink href="/gallery" variant="outline" arrow>Full gallery</ButtonLink>} />
        <div className="grid gap-gutter-md grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:h-[560px]">
          <Photo src={g.featureRight.src} alt={g.featureRight.alt} ratio="aspect-[4/5] lg:aspect-auto" className="col-span-2 lg:row-span-2 lg:h-full" sizes="(max-width: 1024px) 100vw, 50vw" />
          <Photo src={g.topLeft.src} alt={g.topLeft.alt} ratio="aspect-square lg:aspect-auto" className="lg:col-span-2 lg:h-full" sizes="(max-width: 1024px) 50vw, 50vw" />
          <Photo src={g.midLeftA.src} alt={g.midLeftA.alt} ratio="aspect-square lg:aspect-auto" className="lg:h-full" sizes="25vw" />
          <Photo src={g.midLeftB.src} alt={g.midLeftB.alt} ratio="aspect-square lg:aspect-auto" className="hidden lg:block lg:h-full" sizes="25vw" />
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="linen" label="Questions">
        <div className="grid gap-gutter-2xl lg:grid-cols-[1fr_1.4fr]">
          <SectionHead eyebrow="Good to know" title={c.faqTitle} intro="Anything else? Ask us on WhatsApp — a coordinator replies the same day." />
          <FaqAccordion items={c.faqs.map((f) => ({ question: f.q, answer: f.a }))} />
        </div>
      </Section>

      <PlanSection idPrefix={`${c.slug}-plan`} defaultOccasion={c.formDefaultOccasion} title={<>{c.formTitle.replace(/^Plan an? /, 'Plan your ')}<span className="sr-only">.</span> <Accent light>We&rsquo;ll handle it.</Accent></>} />

      {/* More events */}
      <Section tone="ivory" label="Other occasions">
        <SectionHead eyebrow="Also celebrating" title={<>Explore other <Accent>occasions</Accent></>} />
        <div className="grid gap-gutter-lg sm:grid-cols-3">
          {others.map((o) => (
            <PhotoTile key={o.slug} href={`/events/${o.slug}`} image={o.heroImage} alt={o.heroAlt} title={o.breadcrumbLabel} ratio="aspect-[4/3]" sizes="(max-width: 640px) 100vw, 33vw" />
          ))}
        </div>
      </Section>
    </div>
  );
}
