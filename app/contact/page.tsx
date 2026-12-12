import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { MessageCircle, Phone } from 'lucide-react';
import { IMAGES, SITE, waLink } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { ContactFormClient } from '@/components/ContactFormClient';

export const metadata: Metadata = pageMeta({
  title: 'Contact — THE MOMENTIA',
  description:
    'Share your celebration date or speak directly with a Momentia coordinator via WhatsApp or phone in Greater Noida West, Delhi NCR.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* 1. Split Layout: Large Photo Beside Short Form */}
      <section className="relative overflow-hidden bg-warm-white py-section-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-20 w-[520px] h-[520px] max-w-none mix-blend-multiply opacity-35 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="520px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg items-stretch">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="luxury-card rounded-card p-gutter-xl flex flex-col gap-gutter-sm">
              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-gutter-xs font-body text-label-md text-rich-plum/80"
              >
                <Link href="/" className="hover:underline">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-rich-plum font-medium">Contact</span>
              </nav>

              <h1 className="font-headline font-light text-display-lg text-rich-plum text-balance">
                <span className="block font-body text-label-md text-rich-plum/80 uppercase tracking-widest mb-gutter-sm">
                  Plan with us · call or message
                </span>
                Tell us the <em className="italic font-normal text-warm-rosewood">date.</em>
              </h1>

              <p className="font-body text-body-lg text-rich-plum/85">
                One coordinator. No package lock-in.
              </p>
            </div>

            <div className="relative flex-1 min-h-[340px] overflow-hidden rounded-card border border-soft-gold/45 bg-soft-linen">
              <SafeImage
                src={IMAGES.blossom_hero_family}
                alt="Indian family celebrating together in pastel-styled living room"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="photo-champagne object-cover"
              />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 luxury-card rounded-card p-gutter-xl flex flex-col justify-center gap-gutter-md">
            <h2 className="font-headline font-semibold text-headline-lg text-rich-plum">
              Share your celebration details
            </h2>
            <ContactFormClient />
          </div>
        </div>
      </section>

      {/* 2. Big WhatsApp and Call Direct Channel Cards */}
      <section id="direct-channels" className="relative overflow-hidden bg-soft-linen py-section-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-12 w-[880px] h-[880px] max-w-none mix-blend-multiply opacity-40 -scale-x-100 -scale-y-100 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="880px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg">
          <a
            href={waLink("Hi The Momentia — I'd like to share a celebration date and inspiration photos.")}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-12 md:col-span-6 luxury-card rounded-card p-gutter-xl flex items-center justify-between gap-gutter-md hover:border-soft-gold"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-rich-plum/80 uppercase tracking-widest">
                Instant Chat
              </span>
              <h2 className="font-headline font-semibold text-display-md text-rich-plum">
                WhatsApp Us
              </h2>
              <p className="font-body text-body-md text-rich-plum/85">
                Share your date or inspiration photos directly.
              </p>
            </div>
            <span
              className="w-14 h-14 rounded-full bg-sage-mist text-rich-plum flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <MessageCircle className="w-6 h-6" />
            </span>
          </a>

          <a
            href={SITE.phoneDial}
            className="col-span-12 md:col-span-6 luxury-card rounded-card p-gutter-xl flex items-center justify-between gap-gutter-md hover:border-soft-gold"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-body text-label-md text-rich-plum/80 uppercase tracking-widest">
                Speak With A Planner
              </span>
              <h2 className="font-headline font-semibold text-display-md text-rich-plum tabular-nums">
                Call {SITE.phoneLocal}
              </h2>
              <p className="font-body text-body-md text-rich-plum/85">
                Talk through your space, guests, and date.
              </p>
            </div>
            <span
              className="w-14 h-14 rounded-full bg-dusty-rose/40 text-rich-plum flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Phone className="w-6 h-6" />
            </span>
          </a>
        </div>
      </section>

      {/* 3. Full-Width Photo Band + 16:9 Showcase */}
      <section className="relative w-full h-80 overflow-hidden flex items-end">
        <SafeImage
          src={IMAGES.decor_balloon_arch}
          alt="Pastel balloon and floral arch in sunlit living room"
          fill
          sizes="100vw"
          className="photo-champagne object-cover"
        />
        <div className="relative z-10 container-1200 px-gutter-lg pb-gutter-xl">
          <p className="inline-block bg-warm-white border border-soft-gold/45 shadow-md rounded-card px-gutter-xl py-gutter-sm font-headline font-semibold text-display-md text-rich-plum">
            One team, <em className="italic font-normal text-warm-rosewood">ready</em> 80 minutes
            early.
          </p>
        </div>
      </section>

      <section id="moments-strip" className="bg-warm-white py-section-lg">
        <div className="container-1200 px-gutter-lg">
          <figure className="luxury-card rounded-card p-gutter-md">
            <div className="relative aspect-[16/9] overflow-hidden rounded-card bg-soft-linen">
              <SafeImage
                src={IMAGES.decor_memory_wall}
                alt="Candlelit anniversary and family memory wall styled at home"
                fill
                sizes="(max-width: 1200px) 100vw, 1200px"
                className="photo-champagne object-cover"
              />
            </div>
            <figcaption className="font-body text-body-md text-rich-plum/80 pt-gutter-sm px-gutter-xs">
              Every celebration staged quietly before your guests arrive.
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
