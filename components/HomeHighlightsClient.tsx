'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HIGHLIGHT_CARDS } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'birthdays', label: 'Birthdays' },
  { id: 'anniversaries', label: 'Anniversaries' },
  { id: 'baby-showers', label: 'Baby Showers' },
  { id: 'family', label: 'Family' },
] as const;

export function HomeHighlightsClient() {
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]['id']>('all');

  const visibleCards =
    activeFilter === 'all'
      ? HIGHLIGHT_CARDS
      : HIGHLIGHT_CARDS.filter((card) => card.category === activeFilter);

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="grid grid-cols-12 gap-gutter-lg items-end">
        <div className="col-span-12 lg:col-span-5">
          <span className="block font-body text-label-md text-warm-rosewood uppercase tracking-widest mb-gutter-xs">
            Signature Highlights
          </span>
          <h2 className="font-headline font-semibold text-display-md text-rich-plum">
            Four ways we <em className="italic font-normal text-warm-rosewood">celebrate</em>
          </h2>
        </div>

        <div
          className="col-span-12 lg:col-span-7 flex flex-wrap lg:flex-nowrap lg:justify-end gap-gutter-xs"
          role="tablist"
          aria-label="Celebration Categories"
        >
          {FILTERS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`h-11 px-gutter-md whitespace-nowrap rounded-full font-body text-label-md cursor-pointer ${
                  isSelected
                    ? 'bg-rich-plum text-warm-white'
                    : 'bg-soft-linen text-rich-plum border border-soft-gold/50 hover:border-soft-gold'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
        {visibleCards.map((card) => (
          <article
            key={card.id}
            className="luxury-card rounded-card p-gutter-md flex flex-col gap-gutter-md"
          >
            <Link
              href={card.href}
              className="block aspect-[4/5] w-full overflow-hidden rounded-media bg-soft-linen relative"
            >
              <SafeImage
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="photo-champagne object-cover"
              />
            </Link>
            <div className="flex flex-col gap-gutter-xs px-gutter-xs pb-gutter-xs">
              <h3 className="font-headline font-semibold text-headline-md text-rich-plum">
                {card.title}
              </h3>
              <p className="font-body text-body-md text-rich-plum/80">{card.blurb}</p>
              <Link
                href={card.href}
                className="min-h-11 inline-flex items-center gap-1.5 font-body text-label-md text-rich-plum underline underline-offset-4 hover:text-warm-rosewood"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
