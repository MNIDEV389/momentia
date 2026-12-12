'use client';

import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { ENQUIRY_OCCASIONS, SITE, waLink } from '@/lib/momentia-data';
import { WhatsAppSubmit } from '@/components/QuoteForm';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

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

export function ContactFormClient() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('');
  const [date, setDate] = useState('');
  const [flexibleDate, setFlexibleDate] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedWaText, setSubmittedWaText] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    if (!trimmedName || !occasion || (!flexibleDate && !date)) {
      setError(
        'Please fill in your name, phone number, occasion, and celebration date (or mark date as flexible).'
      );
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

    const notesPart = message.trim() ? ` Notes: ${message.trim()}` : '';
    const waText = `Hi The Momentia — I'm ${trimmedName} (+91 ${validPhone}). Looking to plan ${occasion} (${dateSummary}).${notesPart}`;
    setSubmittedWaText(waText);
    window.open(waLink(waText), '_blank', 'noopener,noreferrer');
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-12 gap-gutter-md">
      <div className="col-span-12 md:col-span-6 flex flex-col gap-gutter-xs">
        <label htmlFor="c-name" className="font-body text-label-md text-rich-plum">
          YOUR NAME <span className="text-warm-rosewood">*</span>
        </label>
        <input
          id="c-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          required
          className="h-12 bg-warm-white border border-soft-gold/55 rounded-xl outline-none transition-colors focus:border-rich-plum/60 focus:ring-2 focus:ring-dusty-rose/40 px-gutter-md font-body text-body-md text-rich-plum"
        />
      </div>

      <div className="col-span-12 md:col-span-6 flex flex-col gap-gutter-xs">
        <label htmlFor="c-phone" className="font-body text-label-md text-rich-plum">
          PHONE NUMBER <span className="text-warm-rosewood">*</span>
        </label>
        <input
          id="c-phone"
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98XXX XXXXX"
          required
          className="h-12 bg-warm-white border border-soft-gold/55 rounded-xl outline-none transition-colors focus:border-rich-plum/60 focus:ring-2 focus:ring-dusty-rose/40 px-gutter-md font-body text-body-md text-rich-plum tabular-nums"
        />
      </div>

      <div className="col-span-12 md:col-span-6 flex flex-col gap-gutter-xs">
        <label htmlFor="c-occasion" className="font-body text-label-md text-rich-plum">
          OCCASION <span className="text-warm-rosewood">*</span>
        </label>
        <select
          id="c-occasion"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          required
          className="h-12 bg-warm-white border border-soft-gold/55 rounded-xl outline-none transition-colors focus:border-rich-plum/60 focus:ring-2 focus:ring-dusty-rose/40 px-gutter-md font-body text-body-md text-rich-plum"
        >
          <option value="">Select occasion</option>
          {ENQUIRY_OCCASIONS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="col-span-12 md:col-span-6 flex flex-col gap-gutter-xs">
        <label htmlFor="c-date" className="font-body text-label-md text-rich-plum">
          CELEBRATION DATE <span className="text-warm-rosewood">*</span>
        </label>
        <input
          id="c-date"
          type="date"
          value={date}
          disabled={flexibleDate}
          onChange={(e) => setDate(e.target.value)}
          className="h-12 bg-warm-white border border-soft-gold/55 rounded-xl outline-none transition-colors focus:border-rich-plum/60 focus:ring-2 focus:ring-dusty-rose/40 px-gutter-md font-body text-body-md text-rich-plum disabled:opacity-55 disabled:bg-soft-linen/60"
        />
        <label className="inline-flex items-center gap-gutter-xs font-body text-body-md text-rich-plum/85 cursor-pointer select-none">
          <input
            id="c-flex"
            type="checkbox"
            checked={flexibleDate}
            onChange={(e) => setFlexibleDate(e.target.checked)}
            className="w-4 h-4 rounded border-soft-gold accent-rich-plum"
          />
          <span>Date is flexible</span>
        </label>
      </div>

      <div className="col-span-12 flex flex-col gap-gutter-xs">
        <label htmlFor="c-message" className="font-body text-label-md text-rich-plum">
          MESSAGE
        </label>
        <textarea
          id="c-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="At home or private venue, guest count, mood ideas..."
          className="bg-warm-white border border-soft-gold/55 rounded-xl outline-none transition-colors focus:border-rich-plum/60 focus:ring-2 focus:ring-dusty-rose/40 p-gutter-md font-body text-body-md text-rich-plum"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="col-span-12 bg-soft-linen border border-warm-rosewood/50 rounded-sm p-gutter-md flex items-center gap-gutter-sm text-rich-plum"
        >
          <AlertCircle className="w-5 h-5 text-warm-rosewood shrink-0" aria-hidden="true" />
          <p className="font-body text-body-md text-rich-plum">{error}</p>
        </div>
      )}

      {submittedWaText && (
        <div
          role="status"
          className="col-span-12 bg-soft-linen border border-soft-gold rounded-card p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md text-rich-plum"
        >
          <div className="flex items-start gap-gutter-sm">
            <CheckCircle2 className="w-5 h-5 text-warm-rosewood shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-body-md text-rich-plum">{SITE.quoteConfirmation}</p>
          </div>
          <a
            href={waLink(submittedWaText)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 inline-flex items-center justify-center gap-gutter-xs rounded-full bg-rich-plum text-warm-white px-gutter-lg py-gutter-xs font-body text-label-md uppercase tracking-widest hover:bg-[#422847] shrink-0 whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4 text-dusty-rose" />
            <span>Open WhatsApp again</span>
          </a>
        </div>
      )}

      <div className="col-span-12 flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
        <WhatsAppSubmit />
        <span className="font-body text-body-md text-rich-plum/80">
          One coordinator. No package lock-in.
        </span>
      </div>
    </form>
  );
}
