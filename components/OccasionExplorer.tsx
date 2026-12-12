'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { SafeImage } from '@/components/SafeImage';

export interface ExplorerItem {
  slug: string;
  label: string;
  headline: string;
  subtitle: string;
  image: string;
  alt: string;
  points: string[];
  moods: string[];
}

export function OccasionExplorer({ items }: { items: ExplorerItem[] }) {
  const [i, setI] = useState(0);
  const it = items[i];
  return (
    <div className="flex flex-col gap-gutter-xl">
      <div role="tablist" aria-label="Occasions" className="no-scrollbar -mx-gutter-lg px-gutter-lg flex gap-2 overflow-x-auto">
        {items.map((o, idx) => (
          <button
            key={o.slug}
            role="tab"
            aria-selected={idx === i}
            aria-controls="occasion-panel"
            onClick={() => setI(idx)}
            className={`shrink-0 h-11 px-5 rounded-full font-body text-label-lg transition border ${
              idx === i ? 'bg-rich-plum text-warm-white border-rich-plum' : 'border-rich-plum/20 text-rich-plum hover:border-rich-plum/50'
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>

      <div id="occasion-panel" role="tabpanel" className="grid gap-gutter-xl lg:grid-cols-[1.25fr_1fr] items-stretch">
        <div key={it.slug} className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px] overflow-hidden rounded-card bg-soft-linen animate-[fadein_.5s_ease]">
          <SafeImage src={it.image} alt={it.alt} fill sizes="(max-width: 1024px) 100vw, 55vw" className="photo-champagne object-cover" />
          <div className="absolute left-4 bottom-4 right-4 flex flex-wrap gap-2">
            {it.moods.map((m) => (
              <span key={m} className="px-3 py-1.5 rounded-full bg-warm-white/90 backdrop-blur font-body text-label-md text-rich-plum">{m}</span>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center gap-gutter-lg">
          <p className="font-body text-label-md uppercase tracking-[0.2em] text-warm-rosewood">{it.label}</p>
          <h3 className="font-headline font-light text-display-md text-rich-plum text-balance">{it.headline}</h3>
          <p className="font-body text-body-lg text-rich-plum/75">{it.subtitle}</p>
          <ul className="flex flex-col gap-gutter-sm">
            {it.points.map((p) => (
              <li key={p} className="flex gap-gutter-sm font-body text-body-md text-rich-plum/85">
                <Check className="w-5 h-5 text-warm-rosewood shrink-0" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-gutter-sm pt-gutter-sm">
            <a href="#plan" className="h-12 inline-flex items-center gap-2 px-6 rounded-full bg-rich-plum text-warm-white font-body text-label-lg hover:bg-[#422847]">
              Plan this <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link href={`/events/${it.slug}`} className="h-12 inline-flex items-center px-5 rounded-full border border-rich-plum/25 font-body text-label-lg text-rich-plum hover:bg-rich-plum/5">
              See ideas &amp; details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
