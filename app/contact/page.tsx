import type { Metadata } from 'next';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import { IMAGES, SITE, waLink } from '@/lib/momentia-data';
import { PageHero } from '@/components/PageHero';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { Accent, Eyebrow, PlanSection, Section } from '@/components/ui';

export const metadata: Metadata = pageMeta({
  title: 'Contact The Momentia | Event Decorator in Sector 16B, Greater Noida West',
  description:
    'WhatsApp or call +91 93437 79264 to book birthday, anniversary or baby shower decoration at home in Greater Noida West. Open daily 9:30 AM – 8:30 PM.',
  path: '/contact',
});

const MAPS = 'https://www.google.com/maps/search/?api=1&query=Sector%2016B%2C%20Greater%20Noida%20West%2C%20Uttar%20Pradesh';

export default function ContactPage() {
  return (
    <div>
      <PageHero
        seoH1="Contact our event decorators · Greater Noida West"
        image={IMAGES.card_milestones}
        imageAlt="Indian family celebrating together in pastel-styled living room"
        crumb="Contact"
        eyebrow="One coordinator · no package lock-in"
        title={<>Let&rsquo;s talk about <Accent light>your day.</Accent></>}
        subtitle="Message or call us on WhatsApp. Share your date or inspiration photos directly."
      />

      <Section tone="ivory" label="Ways to reach us">
        <div className="grid gap-gutter-lg lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-gutter-lg">
            <a
              href={waLink("Hi The Momentia — I'd like to share a celebration date and inspiration photos.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-card bg-rich-plum text-warm-white p-gutter-xl flex flex-col gap-gutter-md hover:bg-[#3a2340] transition"
            >
              <span className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center" aria-hidden="true">
                <WhatsAppIcon className="w-7 h-7 text-white" />
              </span>
              <Eyebrow light>Fastest · replies within 24 hours</Eyebrow>
              <span className="font-headline font-light text-display-md">Chat on WhatsApp</span>
              <span className="font-body text-body-lg text-warm-white/75">Send your date, guest count and a few photos you love.</span>
              <span className="font-body text-label-lg text-soft-gold">{SITE.phoneDisplay} →</span>
            </a>
            <a href={SITE.phoneDial} className="rounded-card border border-soft-gold/40 p-gutter-lg flex items-center gap-gutter-md hover:bg-soft-linen transition">
              <span className="w-12 h-12 rounded-full bg-soft-linen flex items-center justify-center" aria-hidden="true">
                <Phone className="w-5 h-5 text-warm-rosewood" />
              </span>
              <span className="flex flex-col">
                <span className="font-headline text-headline-md text-rich-plum">Prefer a call?</span>
                <span className="font-body text-body-md text-rich-plum/70">{SITE.phoneDisplay} · {SITE.hours}</span>
              </span>
            </a>
          </div>

          <div className="rounded-card bg-soft-linen overflow-hidden flex flex-col">
            <iframe
              title="Map showing The Momentia studio in Sector 16B, Greater Noida West"
              src="https://www.google.com/maps?q=Sector%2016B%2C%20Greater%20Noida%20West%2C%20Uttar%20Pradesh&output=embed"
              className="w-full h-64 lg:h-80 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs font-body text-body-md text-rich-plum">
                <span className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-1 text-warm-rosewood shrink-0" aria-hidden="true" />{SITE.address}</span>
                <span className="flex items-start gap-2"><Clock className="w-4 h-4 mt-1 text-warm-rosewood shrink-0" aria-hidden="true" />{SITE.hours} · visits by appointment</span>
              </div>
              <a href={MAPS} target="_blank" rel="noopener noreferrer" className="h-11 inline-flex items-center gap-2 px-5 rounded-full border border-rich-plum/25 font-body text-label-lg text-rich-plum hover:bg-warm-white shrink-0">
                <Navigation className="w-4 h-4" aria-hidden="true" /> Get directions
              </a>
            </div>
          </div>
        </div>
      </Section>

      <PlanSection idPrefix="contact-plan" />
    </div>
  );
}
