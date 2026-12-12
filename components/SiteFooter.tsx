import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Share2, Youtube } from 'lucide-react';
import { IMAGES, SITE, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export function SiteFooter() {
  return (
    <footer className="relative z-10 bg-rich-plum text-warm-white border-t border-soft-gold/30 pt-gutter-2xl pb-24">
      <div className="container-1200 px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-12 gap-y-gutter-xl gap-x-0 md:gap-x-gutter-xl">
          {/* Column 1: Brand + Social */}
          <div className="col-span-12 md:col-span-4 flex flex-col gap-gutter-xs">
            <Link
              href="/"
              className="inline-flex items-center gap-gutter-sm font-headline font-semibold text-headline-md text-warm-white hover:text-soft-gold"
            >
              <span
                className="relative block w-9 h-9 rounded-full overflow-hidden border border-soft-gold bg-warm-white shrink-0"
                aria-hidden="true"
              >
                <SafeImage
                  src={IMAGES.momentia_emblem}
                  alt=""
                  fill
                  sizes="36px"
                  ariaHidden
                  className="object-cover scale-125"
                />
              </span>
              <span>{SITE.name}</span>
            </Link>
            <p className="font-headline italic text-body-md text-soft-gold">{SITE.tagline}</p>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-soft-gold/70 hover:border-soft-gold hover:bg-soft-gold/15 flex items-center justify-center text-warm-white"
              >
                <Youtube className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-soft-gold/70 hover:border-soft-gold hover:bg-soft-gold/15 flex items-center justify-center text-warm-white"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-soft-gold/70 hover:border-soft-gold hover:bg-soft-gold/15 flex items-center justify-center text-warm-white"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-9 h-9 rounded-full border border-soft-gold/70 hover:border-soft-gold hover:bg-soft-gold/15 flex items-center justify-center text-warm-white"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full border border-soft-gold/70 hover:border-soft-gold hover:bg-soft-gold/15 flex items-center justify-center text-warm-white"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Core Occasions */}
          <div className="col-span-6 md:col-span-2 flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-soft-gold uppercase tracking-widest mb-gutter-xs">
              Core Occasions
            </span>
            <Link
              href="/events/birthdays"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              Birthdays
            </Link>
            <Link
              href="/events/anniversaries"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              Anniversaries
            </Link>
            <Link
              href="/events/baby-showers"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              Baby Showers
            </Link>
            <Link
              href="/events/family-celebrations"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              Family Celebrations
            </Link>
          </div>

          {/* Column 3: More Occasions & Studio */}
          <div className="col-span-6 md:col-span-3 flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-soft-gold uppercase tracking-widest mb-gutter-xs">
              More Occasions &amp; Studio
            </span>
            <Link
              href="/events/weddings"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              Weddings
            </Link>
            <Link
              href="/events/corporate-dinners"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              Corporate &amp; Dinners
            </Link>
            <Link
              href="/gallery"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              Gallery
            </Link>
            <Link
              href="/why-choose-us"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              Why Choose Us
            </Link>
            <Link
              href="/about-us"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              About Us
            </Link>
            <Link
              href="/faq"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className="font-body text-body-md text-warm-white/90 hover:text-soft-gold hover:underline underline-offset-4"
            >
              Contact
            </Link>
          </div>

          {/* Column 4: Studio & Direct Contact */}
          <div className="col-span-12 md:col-span-3 flex flex-col gap-gutter-xs">
            <span className="font-body text-label-md text-soft-gold uppercase tracking-widest mb-gutter-xs">
              Studio &amp; Direct Contact
            </span>
            <p className="font-body text-body-md text-warm-white/90">{SITE.address}</p>
            <p className="font-body text-body-md text-warm-white/80">{SITE.hours}</p>
            <a
              href={SITE.phoneDial}
              className="font-body text-title-lg text-warm-white hover:text-soft-gold tabular-nums pt-1"
            >
              {SITE.phoneDisplay}
            </a>
            <a
              href={waLink("Hi The Momentia — I'd like to plan a celebration.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-body text-body-md text-soft-gold hover:underline underline-offset-4"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp Concierge
            </a>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-soft-gold/20 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-label-md text-warm-white/75">
          <span>© 2026 {SITE.name}. All rights reserved.</span>
          <span>{SITE.address}</span>
        </div>
      </div>
    </footer>
  );
}
