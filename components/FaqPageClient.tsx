'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GLOBAL_FAQS, IMAGES } from '@/lib/momentia-data';
import { SafeImage } from '@/components/SafeImage';
import { FaqAccordion } from '@/components/FaqAccordion';
import { PageHero } from '@/components/PageHero';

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
      <PageHero
        seoH1="Home decoration FAQs · price, booking & setup"
        image={IMAGES.blossom_detail_table}
        imageAlt="Pastel table setting with florals and place cards"
        crumb="FAQ"
        eyebrow="Planning answers · clear details"
        title={<>Ask us <em className="italic font-normal text-dusty-rose">anything.</em></>}
        subtitle="Pricing, setup time, venues and what is included — answered plainly."
      />
      <div className="bg-soft-linen border-b border-soft-gold/30">
        <div className="container-1200 px-gutter-lg py-gutter-md">
              <div
                className="no-scrollbar flex gap-gutter-xs overflow-x-auto sm:flex-wrap sm:justify-center sm:overflow-visible -mx-1 px-1"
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
                      className={`shrink-0 h-11 px-gutter-md whitespace-nowrap rounded-full font-body text-label-md cursor-pointer ${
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
      </div>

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
