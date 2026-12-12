'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GLOBAL_FAQS, IMAGES } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { FaqAccordion } from '@/components/FaqAccordion';

const FAQ_TABS = [
  { id: 'all', label: 'All' },
  { id: 'pricing', label: 'Planning' },
  { id: 'decor', label: 'Decor & Setup' },
  { id: 'cake', label: 'Cake & Venue' },
  { id: 'team', label: 'Coordinator' },
] as const;

export function FaqPageClient() {
  const [activeCategory, setActiveCategory] = useState<(typeof FAQ_TABS)[number]['id']>('all');

  const filteredFaqs =
    activeCategory === 'all'
      ? GLOBAL_FAQS
      : GLOBAL_FAQS.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* 1. Compact Header + Category Tabs */}
      <section className="relative overflow-hidden bg-warm-white py-section-lg border-b border-soft-gold/35">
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

        <div className="relative z-10 container-1200 px-gutter-lg grid grid-cols-12 gap-gutter-lg items-end">
          <div className="col-span-12 lg:col-span-6 luxury-card rounded-card p-gutter-lg flex flex-col gap-gutter-sm">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-gutter-xs font-body text-label-md text-rich-plum"
            >
              <Link href="/" className="inline-flex items-center min-h-8 -my-1.5 hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium">FAQ</span>
            </nav>

            <h1 className="font-headline font-light text-display-lg text-rich-plum text-balance">
              <span className="block font-body text-label-md text-rich-plum uppercase tracking-widest mb-gutter-sm">
                Planning answers · clear details
              </span>
              Ask us <em className="italic font-normal text-warm-rosewood">anything.</em>
            </h1>
          </div>

          <div
            className="col-span-12 lg:col-span-6 flex flex-wrap lg:justify-end gap-gutter-xs"
            role="tablist"
            aria-label="FAQ Categories"
          >
            {FAQ_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`h-12 px-gutter-md rounded-full font-body text-label-md cursor-pointer ${
                    isSelected
                      ? 'bg-rich-plum text-warm-white'
                      : 'bg-warm-white text-rich-plum border border-soft-gold/40 hover:border-soft-gold'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. 10 Questions Accordion */}
      <section id="faq-list" className="relative overflow-hidden bg-soft-linen py-section-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-12 w-[920px] h-[920px] max-w-none mix-blend-multiply opacity-40 -scale-x-100 -scale-y-100 z-0"
        >
          <SafeImage
            src={IMAGES.blossom_corner_branch}
            alt=""
            fill
            sizes="920px"
            ariaHidden
            className="object-contain"
          />
        </div>

        <div className="relative z-10 container-1200 px-gutter-lg">
          <FaqAccordion
            key={activeCategory}
            items={filteredFaqs.map((faq) => ({
              id: faq.id,
              question: faq.question,
              answer: faq.answer,
            }))}
            defaultOpenIndex={0}
          />
        </div>
      </section>
    </>
  );
}
