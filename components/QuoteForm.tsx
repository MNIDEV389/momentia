'use client';

import { useState, FormEvent } from 'react';
import { AlertCircle, CalendarDays, CheckCircle2, Clock, Phone } from 'lucide-react';
import { ENQUIRY_OCCASIONS, SITE, waLink } from '@/lib/momentia-data';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

interface QuoteFormProps {
  idPrefix?: string;
  defaultOccasion?: (typeof ENQUIRY_OCCASIONS)[number] | '';
  /** 'stacked' for narrow cards; '3col' / '4col' for full-width bands (date, phone and button share a row). */
  layout?: '3col' | '4col' | 'stacked';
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
  return /^[6-9]\d{9}$/.test(normalized) ? normalized : null;
}

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const labelCls = 'font-body text-label-md text-rich-plum/75 uppercase tracking-widest';
const fieldShell =
  'group flex items-center h-12 rounded-xl border border-soft-gold/55 bg-warm-white transition-colors focus-within:border-rich-plum/60 focus-within:ring-2 focus-within:ring-dusty-rose/40';

export function QuoteForm({
  idPrefix = 'quote',
  defaultOccasion = '',
  layout = '3col',
  showFlexibleToggle = true,
}: QuoteFormProps) {
  const [occasion, setOccasion] = useState<string>(defaultOccasion);
  const [date, setDate] = useState('');
  const [flexibleDate, setFlexibleDate] = useState(false);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<{ field: 'occasion' | 'date' | 'phone'; text: string } | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const dateId = `${idPrefix}-date`;
  const flexId = `${idPrefix}-flexible`;
  const phoneId = `${idPrefix}-phone`;
  const errorId = `${idPrefix}-error`;
  const wide = layout !== 'stacked';

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!occasion) {
      setError({ field: 'occasion', text: 'Choose the occasion you are planning.' });
      return;
    }
    if (!flexibleDate && !date) {
      setError({ field: 'date', text: 'Pick a date, or tap “Flexible” if it is not fixed yet.' });
      return;
    }
    const validPhone = normalizeIndianMobile(phone);
    if (!validPhone) {
      setError({ field: 'phone', text: 'Enter a 10-digit Indian mobile number.' });
      return;
    }

    const dateSummary = flexibleDate
      ? 'date is flexible'
      : new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

    const waText = `Hi The Momentia — I'd like to plan: ${occasion} (${dateSummary}). My number is +91 ${validPhone}.`;
    setSubmittedMessage(waText);
    window.open(waLink(waText), '_blank', 'noopener,noreferrer');
  }

  const invalid = (f: 'occasion' | 'date' | 'phone') => error?.field === f;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg w-full text-left">
      {/* Occasion chips */}
      <fieldset
        className="flex flex-col gap-gutter-sm min-w-0"
        aria-invalid={invalid('occasion') || undefined}
        aria-describedby={invalid('occasion') ? errorId : undefined}
      >
        <legend className={`${labelCls} mb-gutter-sm ${layout === '3col' ? 'md:w-full md:text-center' : ''}`}>What are we celebrating?</legend>
        <div className={`no-scrollbar -mx-1 px-1 pb-1 flex gap-2 overflow-x-auto snap-x sm:flex-wrap sm:overflow-visible ${layout === '3col' ? 'md:justify-center' : ''}`}>
          {ENQUIRY_OCCASIONS.map((item) => {
            const active = occasion === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setOccasion(item);
                  if (error?.field === 'occasion') setError(null);
                }}
                className={`shrink-0 snap-start min-h-10 px-4 rounded-full border font-body text-body-md transition-colors cursor-pointer ${
                  active
                    ? 'bg-rich-plum border-rich-plum text-warm-white shadow-sm'
                    : `bg-warm-white text-rich-plum hover:border-rich-plum/50 hover:bg-soft-linen ${
                        invalid('occasion') ? 'border-warm-rosewood/70' : 'border-soft-gold/55'
                      }`
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Date + phone (+ button on wide layouts) */}
      <div
        className={`grid grid-cols-1 gap-gutter-md items-start ${
          wide ? 'sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto]' : 'sm:grid-cols-2'
        }`}
      >
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <div className="flex items-center justify-between gap-gutter-sm">
            <label htmlFor={dateId} className={labelCls}>
              Date
            </label>
            {showFlexibleToggle && (
              <label htmlFor={flexId} className="inline-flex items-center gap-1.5 cursor-pointer select-none font-body text-label-md text-rich-plum/80">
                <input
                  id={flexId}
                  type="checkbox"
                  role="switch"
                  checked={flexibleDate}
                  onChange={(e) => {
                    setFlexibleDate(e.target.checked);
                    if (error?.field === 'date') setError(null);
                  }}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="relative w-8 h-[18px] rounded-full bg-soft-gold/45 transition-colors peer-checked:bg-rich-plum peer-focus-visible:ring-2 peer-focus-visible:ring-dusty-rose after:absolute after:top-[3px] after:left-[3px] after:w-3 after:h-3 after:rounded-full after:bg-warm-white after:transition-transform peer-checked:after:translate-x-[14px]"
                />
                Flexible
              </label>
            )}
          </div>
          <div className={`${fieldShell} ${invalid('date') ? '!border-warm-rosewood/70' : ''} ${flexibleDate ? 'opacity-55 bg-soft-linen/60' : ''}`}>
            <CalendarDays className="ml-3.5 w-4 h-4 text-soft-gold shrink-0" aria-hidden="true" />
            <input
              id={dateId}
              type="date"
              min={todayISO()}
              value={date}
              disabled={flexibleDate}
              aria-invalid={invalid('date') || undefined}
              aria-describedby={invalid('date') ? errorId : undefined}
              onChange={(e) => {
                setDate(e.target.value);
                if (error?.field === 'date') setError(null);
              }}
              className="flex-1 min-w-0 h-full bg-transparent px-3 font-body text-body-md text-rich-plum outline-none disabled:cursor-not-allowed"
            />
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs min-w-0">
          <label htmlFor={phoneId} className={labelCls}>
            WhatsApp number
          </label>
          <div className={`${fieldShell} ${invalid('phone') ? '!border-warm-rosewood/70' : ''}`}>
            <Phone className="ml-3.5 w-4 h-4 text-soft-gold shrink-0" aria-hidden="true" />
            <span className="pl-2.5 pr-2 font-body text-body-md text-rich-plum/70 border-r border-soft-gold/40 tabular-nums">+91</span>
            <input
              id={phoneId}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={14}
              value={phone}
              aria-invalid={invalid('phone') || undefined}
              aria-describedby={invalid('phone') ? errorId : undefined}
              onChange={(e) => {
                setPhone(e.target.value);
                if (error?.field === 'phone') setError(null);
              }}
              placeholder="98765 43210"
              className="flex-1 min-w-0 h-full bg-transparent px-3 font-body text-body-md text-rich-plum placeholder:text-rich-plum/35 tabular-nums outline-none"
            />
          </div>
        </div>

        {wide && (
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-gutter-xs">
            <span className={`${labelCls} hidden lg:block invisible`} aria-hidden="true">
              Send
            </span>
            <WhatsAppSubmit className="w-full sm:w-auto" />
          </div>
        )}
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="-mt-gutter-sm flex items-center gap-gutter-xs font-body text-body-md text-warm-rosewood"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          {error.text}
        </p>
      )}

      {submittedMessage ? (
        <div
          role="status"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm rounded-xl border border-sage-mist bg-sage-mist/35 px-gutter-md py-gutter-sm"
        >
          <p className="flex items-start gap-gutter-xs font-body text-body-md text-rich-plum">
            <CheckCircle2 className="w-5 h-5 text-[#1EBE5A] shrink-0 mt-0.5" aria-hidden="true" />
            {SITE.quoteConfirmation}
          </p>
          <a
            href={waLink(submittedMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 font-body text-label-lg text-rich-plum underline underline-offset-4 hover:opacity-75 whitespace-nowrap"
          >
            WhatsApp didn’t open?
          </a>
        </div>
      ) : (
        <div className={`flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm ${wide ? '' : 'justify-between'}`}>
          {!wide && <WhatsAppSubmit />}
          <p className="flex items-center gap-1.5 font-body text-label-md text-rich-plum/65">
            <Clock className="w-3.5 h-3.5 text-soft-gold" aria-hidden="true" />
            Reply within 24 hours · No spam, ever
          </p>
        </div>
      )}
    </form>
  );
}

/** The form's only call to action: sends the enquiry as a WhatsApp message. */
export function WhatsAppSubmit({ className = '' }: { className?: string }) {
  return (
    <button
      type="submit"
      className={`h-12 inline-flex items-center justify-center gap-2 bg-rich-plum text-warm-white px-6 rounded-full font-body text-label-lg shadow-md shadow-rich-plum/15 transition hover:bg-[#422847] hover:shadow-lg active:scale-[0.98] cursor-pointer whitespace-nowrap ${className}`}
    >
      <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" />
      <span>Send on WhatsApp</span>
    </button>
  );
}
