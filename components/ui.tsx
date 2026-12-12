import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';
import { QuoteForm } from '@/components/QuoteForm';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';
import { ENQUIRY_OCCASIONS, SITE, waLink } from '@/lib/momentia-data';

/* ------------------------------------------------------------------ */
/*  The Momentia design system: sections, headings, buttons, tiles.    */
/* ------------------------------------------------------------------ */

type Tone = 'ivory' | 'linen' | 'plum';
const TONE: Record<Tone, string> = {
  ivory: 'bg-warm-white text-rich-plum',
  linen: 'bg-soft-linen text-rich-plum',
  plum: 'bg-rich-plum text-warm-white',
};

export function Section({
  tone = 'ivory',
  id,
  className = '',
  children,
  label,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <section id={id} aria-label={label} className={`${TONE[tone]} py-section-md lg:py-section-lg scroll-mt-20 ${className}`}>
      <div className="container-1200 px-gutter-lg">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`font-body text-label-md uppercase tracking-[0.2em] ${light ? 'text-soft-gold' : 'text-warm-rosewood'}`}>
      {children}
    </p>
  );
}

/** Section heading: eyebrow, serif title (accent in italics), optional intro and side action. */
export function SectionHead({
  eyebrow,
  title,
  intro,
  action,
  align = 'left',
  light = false,
  as: H = 'h2',
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  as?: 'h1' | 'h2';
}) {
  const center = align === 'center';
  return (
    <div className={`flex flex-col gap-gutter-lg mb-gutter-2xl ${center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'}`}>
      <div className={`flex flex-col gap-gutter-sm ${center ? 'items-center max-w-2xl' : 'max-w-2xl'}`}>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <H className={`font-headline font-light text-display-md text-balance ${light ? 'text-warm-white' : 'text-rich-plum'}`}>{title}</H>
        {intro && <p className={`font-body text-body-lg text-pretty ${light ? 'text-warm-white/75' : 'text-rich-plum/75'}`}>{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Italic rose accent inside headings. */
export function Accent({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <em className={`italic font-normal ${light ? 'text-dusty-rose' : 'text-warm-rosewood'}`}>{children}</em>;
}

type Variant = 'primary' | 'light' | 'outline' | 'ghost-light';
const BTN: Record<Variant, string> = {
  primary: 'bg-rich-plum text-warm-white hover:bg-[#422847] shadow-md shadow-rich-plum/15',
  light: 'bg-warm-white text-rich-plum hover:bg-soft-linen shadow-lg',
  outline: 'border border-rich-plum/25 text-rich-plum hover:border-rich-plum hover:bg-rich-plum/5',
  'ghost-light': 'text-warm-white hover:bg-warm-white/10',
};

export function ButtonLink({
  href,
  variant = 'primary',
  children,
  arrow = false,
  external = false,
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
  arrow?: boolean;
  external?: boolean;
}) {
  const cls = `h-12 inline-flex items-center justify-center gap-2 px-6 rounded-full font-body text-label-lg transition whitespace-nowrap ${BTN[variant]}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
    </>
  );
  if (external || href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  if (href.startsWith('#')) return <a href={href} className={cls}>{inner}</a>;
  return <Link href={href} className={cls}>{inner}</Link>;
}

export function WhatsAppButton({ message, light = false, label = 'Chat on WhatsApp' }: { message: string; light?: boolean; label?: string }) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`h-12 inline-flex items-center justify-center gap-2 px-5 rounded-full font-body text-label-lg transition whitespace-nowrap ${
        light ? 'text-warm-white hover:bg-warm-white/10' : 'text-rich-plum hover:bg-rich-plum/5'
      }`}
    >
      <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" />
      {label}
    </a>
  );
}

export function TextLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  const cls = `group min-h-11 inline-flex items-center gap-1.5 font-body text-label-lg underline underline-offset-[6px] decoration-1 ${
    light ? 'text-warm-white decoration-soft-gold' : 'text-rich-plum decoration-soft-gold'
  } hover:decoration-2`;
  const inner = (
    <>
      {children}
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </>
  );
  return href.startsWith('http') ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

/** Photo with the title set over a soft gradient; whole tile is the link. */
export function PhotoTile({
  href,
  image,
  alt,
  title,
  sub,
  kicker,
  ratio = 'aspect-[4/5]',
  sizes = '(max-width: 768px) 100vw, 33vw',
  priority = false,
}: {
  href: string;
  image: string;
  alt: string;
  title: string;
  sub?: string;
  kicker?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <Link href={href} className={`group relative block overflow-hidden rounded-card bg-rich-plum ${ratio}`}>
      <SafeImage
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="photo-champagne object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-rich-plum/95 via-rich-plum/45 via-45% to-transparent" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 p-gutter-lg flex items-end justify-between gap-gutter-md">
        <span className="flex flex-col gap-1">
          {kicker && <span className="font-body text-label-md uppercase tracking-[0.18em] text-soft-gold">{kicker}</span>}
          <span className="font-headline text-headline-lg text-warm-white leading-tight">{title}</span>
          {sub && <span className="font-body text-body-md text-warm-white/80">{sub}</span>}
        </span>
        <span className="w-10 h-10 rounded-full border border-warm-white/40 text-warm-white flex items-center justify-center shrink-0 transition group-hover:bg-warm-white group-hover:text-rich-plum" aria-hidden="true">
          <ArrowRight className="w-4 h-4" />
        </span>
      </span>
    </Link>
  );
}

/** Rounded photo without a link. */
export function Photo({ src, alt, ratio = 'aspect-[4/5]', sizes = '50vw', className = '', priority = false }: { src: string; alt: string; ratio?: string; sizes?: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-card bg-soft-linen ${ratio} ${className}`}>
      <SafeImage src={src} alt={alt} fill sizes={sizes} priority={priority} className="photo-champagne object-cover" />
    </div>
  );
}

export function CheckList({ items, light = false }: { items: ReactNode[]; light?: boolean }) {
  return (
    <ul className="flex flex-col gap-gutter-md">
      {items.map((it, i) => (
        <li key={i} className={`flex items-start gap-gutter-sm font-body text-body-lg ${light ? 'text-warm-white/85' : 'text-rich-plum/85'}`}>
          <span className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${light ? 'bg-warm-white/10 text-soft-gold' : 'bg-warm-rosewood/10 text-warm-rosewood'}`} aria-hidden="true">
            <Check className="w-3.5 h-3.5" />
          </span>
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** Large serif pull-quote. */
export function PullQuote({ quote, by, detail, light = false }: { quote: string; by: string; detail?: string; light?: boolean }) {
  return (
    <figure className="flex flex-col gap-gutter-lg max-w-3xl">
      <span className={`font-headline text-[5rem] leading-[0.5] ${light ? 'text-soft-gold' : 'text-warm-rosewood/60'}`} aria-hidden="true">&ldquo;</span>
      <blockquote className={`font-headline font-light italic text-display-md text-balance ${light ? 'text-warm-white' : 'text-rich-plum'}`}>{quote}</blockquote>
      <figcaption className="flex items-center gap-gutter-sm">
        <span className="w-10 h-px bg-soft-gold" aria-hidden="true" />
        <span className={`font-body text-label-lg ${light ? 'text-warm-white' : 'text-rich-plum'}`}>{by}</span>
        {detail && <span className={`font-body text-label-md ${light ? 'text-warm-white/60' : 'text-rich-plum/60'}`}>· {detail}</span>}
      </figcaption>
    </figure>
  );
}

/** Numbered steps in a row (stack on phones). */
export function Steps({ steps, light = false }: { steps: { title: string; detail: string; meta?: string }[]; light?: boolean }) {
  return (
    <ol className={`grid gap-gutter-xl sm:grid-cols-2 ${steps.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {steps.map((s, i) => (
        <li key={s.title} className={`relative flex flex-col gap-gutter-sm pt-gutter-lg border-t ${light ? 'border-warm-white/20' : 'border-rich-plum/15'}`}>
          <span className={`absolute -top-[5px] left-0 w-2.5 h-2.5 rounded-full ${light ? 'bg-soft-gold' : 'bg-warm-rosewood'}`} aria-hidden="true" />
          <span className={`font-body text-label-md uppercase tracking-[0.18em] ${light ? 'text-soft-gold' : 'text-warm-rosewood'}`}>
            {s.meta ?? `Step ${String(i + 1).padStart(2, '0')}`}
          </span>
          <h3 className={`font-headline text-headline-md ${light ? 'text-warm-white' : 'text-rich-plum'}`}>{s.title}</h3>
          <p className={`font-body text-body-md ${light ? 'text-warm-white/70' : 'text-rich-plum/70'}`}>{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}

/**
 * The closing section on every page: a dark band with the promise on the left
 * and the planner card on the right. Anchor: #plan.
 */
export function PlanSection({
  idPrefix,
  title,
  defaultOccasion = '',
}: {
  idPrefix: string;
  title?: ReactNode;
  defaultOccasion?: (typeof ENQUIRY_OCCASIONS)[number] | '';
}) {
  return (
    <section id="plan" className="relative bg-rich-plum text-warm-white py-section-md lg:py-section-lg scroll-mt-16 overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[520px] h-[520px] rounded-full bg-warm-rosewood/25 blur-3xl" aria-hidden="true" />
      <div className="relative container-1200 px-gutter-lg grid gap-gutter-2xl lg:grid-cols-[1fr_1.15fr] items-start">
        <div className="flex flex-col gap-gutter-lg lg:sticky lg:top-28">
          <Eyebrow light>Plan with us</Eyebrow>
          <h2 className="font-headline font-light text-display-lg text-warm-white text-balance">
            {title ?? (
              <>
                Tell us the day. <Accent light>We&rsquo;ll</Accent> handle the rest.
              </>
            )}
          </h2>
          <p className="font-body text-body-lg text-warm-white/75 max-w-md">
            Three quick steps. Your coordinator replies on WhatsApp within 24 hours with a mood board and a single-sheet quote.
          </p>
          <CheckList
            light
            items={[
              'One coordinator from first call to pack-down',
              'Everything ready 80 minutes before guests',
              `Intimate home gatherings from ${SITE.startingPrice} · no package lock-in`,
            ]}
          />
        </div>
        <div className="rounded-[28px] bg-warm-white text-rich-plum p-gutter-lg sm:p-gutter-xl shadow-2xl">
          <QuoteForm idPrefix={idPrefix} layout="stacked" defaultOccasion={defaultOccasion} />
        </div>
      </div>
    </section>
  );
}
