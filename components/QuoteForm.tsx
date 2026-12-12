'use client';

import { useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import { ENQUIRY_OCCASIONS, SITE, waLink } from '@/lib/momentia-data';

interface QuoteFormProps {
  idPrefix?: string;
  defaultOccasion?: (typeof ENQUIRY_OCCASIONS)[number] | '';
  ctaLabel?: string;
  layout?: '3col' | '4col' | 'stacked';
  showDirectButtons?: boolean;
  showFlexibleToggle?: boolean;
}

function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  let normalized = digits;
  if (digits.length === 12 && digits.startsWith('91')) {
    normalized = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    normalized = digits.slice(1);
  }
  if (/^[6-9]\d{9}$/.test(normalized)) {
    return normalized;
  }
  return null;
}

export function QuoteForm({
  idPrefix = 'quote',
  defaultOccasion = '',
  ctaLabel = 'Plan My Celebration',
  layout = '3col',
  showDirectButtons = true,
  showFlexibleToggle = true,
}: QuoteFormProps) {
  const [occasion, setOccasion] = useState<string>(defaultOccasion);
  const [date, setDate] = useState('');
  const [flexibleDate, setFlexibleDate] = useState(false);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const occasionId = `${idPrefix}-occasion`;
  const dateId = `${idPrefix}-date`;
  const flexId = `${idPrefix}-flexible`;
  const phoneId = `${idPrefix}-phone`;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!occasion) {
      setError('Please select a celebration occasion.');
      return;
    }

    if (!flexibleDate && !date) {
      setError('Please pick a celebration date or select "Date is flexible".');
      return;
    }

    const validPhone = normalizeIndianMobile(phone);
    if (!validPhone) {
      setError('Please enter a valid 10-digit Indian mobile number (starting with 6–9).');
      return;
    }

    const dateSummary = flexibleDate
      ? 'Flexible date'
      : new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        });

    const waText = `Hi The Momentia — I would like to plan a ${occasion} celebration (${dateSummary}). My contact number is +91 ${validPhone}.`;
    setSubmittedMessage(waText);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md w-full">
      <div
        className={
          layout === '3col'
            ? 'grid grid-cols-1 md:grid-cols-3 gap-gutter-md text-left items-start'
            : layout === '4col'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md text-left items-start'
            : 'flex flex-col gap-gutter-md text-left'
        }
      >
        <div className="flex flex-col gap-gutter-xs">
          {layout === '3col' && (
            <label
              htmlFor={occasionId}
              className="font-body text-label-md text-rich-plum/85 uppercase tracking-widest"
            >
              Occasion
            </label>
          )}
          <select
            id={occasionId}
            aria-label="Occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            required
            className="w-full h-12 rounded-sm border border-soft-gold/60 bg-warm-white px-gutter-md font-body text-body-md text-rich-plum"
          >
            <option value="">Select occasion</option>
            {ENQUIRY_OCCASIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          {layout === '3col' && (
            <label
              htmlFor={dateId}
              className="font-body text-label-md text-rich-plum/85 uppercase tracking-widest"
            >
              Date
            </label>
          )}
          <input
            id={dateId}
            aria-label="Celebration Date"
            type="date"
            value={date}
            disabled={flexibleDate}
            onChange={(e) => setDate(e.target.value)}
            className="w-full h-12 rounded-sm border border-soft-gold/60 bg-warm-white px-gutter-md font-body text-body-md text-rich-plum disabled:opacity-55 disabled:bg-soft-linen/60"
          />
          {showFlexibleToggle && (
            <label
              htmlFor={flexId}
              className="inline-flex items-center gap-gutter-xs cursor-pointer font-body text-body-md text-rich-plum/85 select-none"
            >
              <input
                id={flexId}
                type="checkbox"
                checked={flexibleDate}
                onChange={(e) => setFlexibleDate(e.target.checked)}
                className="w-4 h-4 rounded accent-rich-plum border border-soft-gold"
              />
              <span>Date is flexible</span>
            </label>
          )}
        </div>

        <div className="flex flex-col gap-gutter-xs">
          {layout === '3col' && (
            <label
              htmlFor={phoneId}
              className="font-body text-label-md text-rich-plum/85 uppercase tracking-widest"
            >
              Phone
            </label>
          )}
          <input
            id={phoneId}
            aria-label="Phone Number"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your mobile number"
            required
            className="w-full h-12 rounded-sm border border-soft-gold/60 bg-warm-white px-gutter-md font-body text-body-md text-rich-plum tabular-nums"
          />
        </div>

        {layout === '4col' && (
          <button
            type="submit"
            className="h-12 w-full inline-flex items-center justify-center bg-rich-plum text-warm-white px-gutter-xl rounded-full font-body text-label-lg cursor-pointer"
          >
            {ctaLabel}
          </button>
        )}
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-gutter-sm rounded-sm border border-warm-rosewood/50 bg-warm-rosewood/10 px-gutter-md py-gutter-sm text-left font-body text-body-md text-rich-plum"
        >
          <AlertCircle className="w-4 h-4 text-warm-rosewood shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {submittedMessage && (
        <div
          role="status"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md rounded-sm border border-soft-gold/50 bg-soft-linen px-gutter-lg py-gutter-md text-left"
        >
          <div className="flex items-start gap-gutter-sm">
            <CheckCircle2 className="w-5 h-5 text-warm-rosewood shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-body-md text-rich-plum">{SITE.quoteConfirmation}</p>
          </div>
          <a
            href={waLink(submittedMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 inline-flex items-center justify-center gap-gutter-xs rounded-full bg-rich-plum text-warm-white px-gutter-lg font-body text-label-md uppercase tracking-widest shrink-0 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-dusty-rose" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>
        </div>
      )}

      {layout !== '4col' && (
        <div
          className={`flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs ${
            layout === '3col' ? 'justify-center' : 'justify-start'
          }`}
        >
          <button
            type="submit"
            className={`h-12 inline-flex items-center justify-center bg-rich-plum text-warm-white px-gutter-xl rounded-full font-body text-label-lg cursor-pointer ${
              layout === 'stacked' && !showDirectButtons ? 'w-full' : ''
            }`}
          >
            {ctaLabel}
          </button>

          {showDirectButtons && (
            <>
              <a
                href={SITE.phoneDial}
                className="h-12 inline-flex items-center justify-center bg-dusty-rose/35 border border-soft-gold/50 text-rich-plum px-gutter-xl rounded-full font-body text-label-lg tabular-nums hover:bg-dusty-rose/55"
              >
                Call {SITE.phoneLocal}
              </a>
              <a
                href={waLink("Hi The Momentia — I'd like to enquire about an upcoming celebration.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sage h-12 inline-flex items-center justify-center bg-sage-mist border border-soft-gold/50 text-rich-plum px-gutter-xl rounded-full font-body text-label-lg"
              >
                WhatsApp Us
              </a>
            </>
          )}
        </div>
      )}

      {layout === '4col' && showDirectButtons && (
        <div className="flex flex-wrap items-center justify-end gap-gutter-sm pt-gutter-xs">
          <a
            href={SITE.phoneDial}
            className="h-12 inline-flex items-center justify-center bg-dusty-rose/35 border border-soft-gold/50 text-rich-plum px-gutter-xl rounded-full font-body text-label-lg tabular-nums hover:bg-dusty-rose/55"
          >
            Call {SITE.phoneLocal}
          </a>
          <a
            href={waLink("Hi The Momentia — I'd like a custom quote for a celebration.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sage h-12 inline-flex items-center justify-center bg-sage-mist border border-soft-gold/50 text-rich-plum px-gutter-xl rounded-full font-body text-label-lg"
          >
            WhatsApp Us
          </a>
        </div>
      )}
    </form>
  );
}
