import Link from 'next/link';
import { Clock, Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import { IMAGES, SITE, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const COLS = [
  {
    title: 'Celebrations',
    links: [
      ['Birthdays', '/events/birthdays'],
      ['Anniversaries', '/events/anniversaries'],
      ['Baby Showers', '/events/baby-showers'],
      ['Family Celebrations', '/events/family-celebrations'],
      ['Weddings', '/events/weddings'],
      ['Corporate Dinners', '/events/corporate-dinners'],
    ],
  },
  {
    title: 'Studio',
    links: [
      ['Gallery', '/gallery'],
      ['Why Choose Us', '/why-choose-us'],
      ['About Us', '/about-us'],
      ['FAQ', '/faq'],
      ['Contact', '/contact'],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative z-10 bg-[#24152A] text-warm-white">
      <div className="container-1200 px-gutter-lg pt-section-md pb-gutter-2xl flex flex-col gap-gutter-2xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-gutter-lg border-b border-warm-white/10 pb-gutter-2xl">
          <p className="font-headline font-light text-display-lg text-balance max-w-xl">
            We create moments <em className="italic text-dusty-rose">that remain.</em>
          </p>
          <a
            href={waLink("Hi The Momentia — I'd like to plan a celebration.")}
            target="_blank"
            rel="noopener noreferrer"
            className="h-12 inline-flex items-center gap-2 px-6 rounded-full bg-[#25D366] text-[#0b3d1f] font-body text-label-lg hover:brightness-105 self-start md:self-auto"
          >
            <WhatsAppIcon className="w-[18px] h-[18px]" /> Chat on WhatsApp
          </a>
        </div>

        <div className="grid gap-gutter-xl grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 lg:col-span-1 flex flex-col gap-gutter-md">
            <Link href="/" className="inline-flex items-center gap-gutter-sm font-headline font-semibold text-headline-md">
              <span className="relative block w-9 h-9 rounded-full overflow-hidden border border-soft-gold bg-warm-white shrink-0" aria-hidden="true">
                <SafeImage src={IMAGES.momentia_emblem} alt="" fill sizes="36px" ariaHidden className="object-cover scale-125" />
              </span>
              {SITE.name}
            </Link>
            <p className="font-body text-body-md text-warm-white/60 max-w-xs">
              Home &amp; private-venue celebrations, styled 80 minutes before your first guest.
            </p>
            <div className="flex gap-2">
              {[
                [Instagram, 'Instagram', 'https://instagram.com'],
                [Facebook, 'Facebook', 'https://facebook.com'],
              ].map(([I, label, href]) => {
                const Icon = I as typeof Instagram;
                return (
                  <a key={label as string} href={href as string} target="_blank" rel="noopener noreferrer" aria-label={label as string} className="w-10 h-10 rounded-full border border-warm-white/20 flex items-center justify-center hover:bg-warm-white/10">
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {COLS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-gutter-sm">
              <h2 className="font-body text-label-md uppercase tracking-[0.2em] text-soft-gold">{col.title}</h2>
              <ul className="flex flex-col">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="min-h-9 inline-flex items-center font-body text-body-md text-warm-white/75 hover:text-warm-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-1 flex flex-col gap-gutter-sm">
            <h2 className="font-body text-label-md uppercase tracking-[0.2em] text-soft-gold">Visit</h2>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-warm-white/75">
              <li className="flex gap-2"><MapPin className="w-4 h-4 mt-1 shrink-0 text-soft-gold" aria-hidden="true" />{SITE.address}</li>
              <li className="flex gap-2"><Clock className="w-4 h-4 mt-1 shrink-0 text-soft-gold" aria-hidden="true" />{SITE.hours}</li>
              <li>
                <a href={SITE.phoneDial} className="flex gap-2 hover:text-warm-white"><Phone className="w-4 h-4 mt-1 shrink-0 text-soft-gold" aria-hidden="true" />{SITE.phoneDisplay}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-gutter-sm border-t border-warm-white/10 pt-gutter-lg font-body text-label-md text-warm-white/45">
          <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <span>Greater Noida West · Delhi NCR</span>
        </div>
      </div>
    </footer>
  );
}
