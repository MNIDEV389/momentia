'use client';

import { useState } from 'react';
import { PROCESS_STEPS } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';

export function ProcessStepper() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex] ?? PROCESS_STEPS[0];

  return (
    <div className="grid grid-cols-12 gap-y-gutter-xl gap-x-0 lg:gap-x-gutter-2xl items-start">
      {/* Left Column (45%): Sticky 3:4 Portrait with Overlapping Soft Gold Hairline Frame */}
      <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-28 relative pb-4 pr-4">
        <div
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-media border border-soft-gold pointer-events-none"
          aria-hidden="true"
        />
        <figure className="relative overflow-hidden rounded-media border border-soft-gold/60 shadow-xl bg-warm-white">
          <div className="aspect-[3/4] overflow-hidden relative">
            <SafeImage
              key={activeStep.image}
              src={activeStep.image}
              alt={activeStep.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="photo-champagne object-cover transition-opacity duration-300"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-rich-plum/85 via-rich-plum/45 to-transparent px-gutter-lg pt-gutter-2xl pb-gutter-md">
              <span className="font-body text-label-md text-warm-white uppercase tracking-widest">
                {activeStep.step} &middot; {activeStep.caption}
              </span>
            </div>
          </div>
        </figure>
      </div>

      {/* Right Column (55%): Interactive Horizontal-Rule Editorial Steps + Unboxed Cormorant Garamond Pull-Quote */}
      <div className="col-span-12 lg:col-span-7 flex flex-col">
        {PROCESS_STEPS.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isLast = idx === PROCESS_STEPS.length - 1;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={`w-full text-left cursor-pointer ${
                isLast ? 'border-y' : 'border-t'
              } border-soft-gold/60 border-l-2 px-gutter-md py-gutter-lg grid grid-cols-12 gap-gutter-md items-baseline transition-colors ${
                isActive
                  ? 'border-l-soft-gold bg-warm-white/90 hover:bg-warm-white/95'
                  : 'border-l-transparent bg-warm-white/65 hover:bg-warm-white/95'
              }`}
            >
              <span className="col-span-2 font-headline italic font-normal text-display-md text-warm-rosewood leading-none tabular-nums">
                {item.step}
              </span>
              <span className="col-span-10 flex flex-col gap-1">
                <span className="block font-headline font-semibold text-headline-md text-rich-plum">
                  {item.title}
                </span>
                <span className="block font-body text-body-md text-rich-plum">
                  {item.description}
                </span>
              </span>
            </button>
          );
        })}

        {/* Unboxed Host Reflection Pull-Quote */}
        <div className="mt-gutter-xl bg-warm-white/75 rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
          <span
            className="font-headline text-display-xl text-soft-gold leading-none select-none"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <blockquote className="font-headline italic font-normal text-headline-lg text-rich-plum -mt-6">
            For the first time, I was actually in the room laughing with my parents instead of
            chasing decorators. Everything was glowing eighty minutes before our guests arrived.
          </blockquote>
          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
            <span className="w-8 h-px bg-soft-gold" aria-hidden="true" />
            <span className="font-headline font-semibold text-title-lg text-rich-plum">
              Ananya &amp; Siddharth
            </span>
            <span className="font-body text-body-md text-rich-plum/85">
              25th Anniversary Dinner &middot; Home Terrace
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
