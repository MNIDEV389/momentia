'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

export interface AccordionItem {
  id?: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: AccordionItem[];
  defaultOpenIndex?: number | null;
  variant?: 'card' | 'minimal';
}

export function FaqAccordion({
  items,
  defaultOpenIndex = 0,
  variant = 'card',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className={variant === 'card' ? 'flex flex-col gap-gutter-sm' : 'divide-y divide-soft-gold/35 border-y border-soft-gold/35'}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${item.id || idx}`;
        const buttonId = `faq-trigger-${item.id || idx}`;

        return (
          <div
            key={item.id || item.question}
            className={
              variant === 'card'
                ? 'rounded-card border border-soft-gold/45 bg-warm-white transition-colors hover:border-soft-gold'
                : 'py-gutter-xs'
            }
          >
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className={`w-full min-h-12 flex items-center justify-between gap-gutter-md text-left font-headline font-semibold text-title-lg text-rich-plum ${
                variant === 'card' ? 'px-gutter-lg py-gutter-md' : 'py-gutter-md'
              }`}
            >
              <span>{item.question}</span>
              <span
                className="w-8 h-8 rounded-full border border-soft-gold/50 bg-soft-linen/60 flex items-center justify-center text-rich-plum shrink-0"
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="w-4 h-4 text-warm-rosewood" />
                ) : (
                  <Plus className="w-4 h-4 text-rich-plum" />
                )}
              </span>
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`font-body text-body-md text-rich-plum/85 leading-relaxed ${
                  variant === 'card' ? 'px-gutter-lg pb-gutter-md pt-0' : 'pb-gutter-md'
                }`}
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
