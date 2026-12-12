'use client';

import { useState, FormEvent, ReactNode } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, CalendarDays, Check, Clock, Phone, Sparkles } from 'lucide-react';
import { ENQUIRY_OCCASIONS, SITE, waLink } from '@/lib/momentia-data';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

/**
 * The celebration planner: three short steps (occasion → details → budget & number)
 * with a live summary, ending in a pre-filled WhatsApp message.
 */
interface QuoteFormProps {
  idPrefix?: string;
  defaultOccasion?: (typeof ENQUIRY_OCCASIONS)[number] | '';
  /** 'stacked' for narrow cards; '3col' / '4col' for full-width bands (summary beside the steps). */
  layout?: '3col' | '4col' | 'stacked';
  showFlexibleToggle?: boolean;
}

const GUESTS = ['Up to 20', '20–50', '50–100', '100+'] as const;
const SETTINGS = ['At home', 'Terrace / lawn', 'Private venue', 'Not sure yet'] as const;
const BUDGETS = ['Under ₹25k', '₹25k–50k', '₹50k–1L', '₹1L+', 'Help me decide'] as const;
const STEPS = ['Occasion', 'Details', 'Send'] as const;

function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  let n = digits;
  if (digits.length === 12 && digits.startsWith('91')) n = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) n = digits.slice(1);
  return /^[6-9]\d{9}$/.test(n) ? n : null;
}

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

const labelCls = 'font-body text-label-md text-rich-plum/75 uppercase tracking-widest';
const fieldShell =
  'flex items-center h-12 rounded-xl border bg-warm-white transition-colors focus-within:border-rich-plum/60 focus-within:ring-2 focus-within:ring-dusty-rose/40';

function Choice({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 min-h-10 px-4 rounded-full border font-body text-body-md transition-colors cursor-pointer ${
        active
          ? 'bg-rich-plum border-rich-plum text-warm-white shadow-sm'
          : 'bg-warm-white border-soft-gold/55 text-rich-plum hover:border-rich-plum/50 hover:bg-soft-linen'
      }`}
    >
      {children}
    </button>
  );
}

export function QuoteForm({
  idPrefix = 'quote',
  defaultOccasion = '',
  layout = '3col',
  showFlexibleToggle = true,
}: QuoteFormProps) {
  const [step, setStep] = useState(defaultOccasion ? 1 : 0);
  const [occasion, setOccasion] = useState<string>(defaultOccasion);
  const [guests, setGuests] = useState('');
  const [setting, setSetting] = useState('');
  const [date, setDate] = useState('');
  const [flexibleDate, setFlexibleDate] = useState(false);
  const [budget, setBudget] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const wide = layout !== 'stacked';
  const dateId = `${idPrefix}-date`;
  const flexId = `${idPrefix}-flexible`;
  const phoneId = `${idPrefix}-phone`;
  const errorId = `${idPrefix}-error`;
  const headingId = `${idPrefix}-step`;

  const dateText = flexibleDate ? 'Date flexible' : date ? formatDate(date) : '';

  function next() {
    setError('');
    if (step === 0 && !occasion) return setError('Choose the occasion you are planning.');
    if (step === 1 && !flexibleDate && !date) return setError('Pick a date, or switch on “Flexible”.');
    setStep((s) => Math.min(s + 1, 2));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (step < 2) return next();
    setError('');
    const valid = normalizeIndianMobile(phone);
    if (!valid) return setError('Enter a 10-digit Indian mobile number.');

    const lines = [
      `Hi The Momentia — I'd like to plan a celebration.`,
      `• Occasion: ${occasion}`,
      `• Date: ${dateText}`,
      guests && `• Guests: ${guests}`,
      setting && `• Setting: ${setting}`,
      budget && `• Budget: ${budget}`,
      `• My number: +91 ${valid}`,
    ].filter(Boolean);
    const text = lines.join('\n');
    setSentMessage(text);
    window.open(waLink(text), '_blank', 'noopener,noreferrer');
  }

  const summary: [string, string][] = [
    ['Occasion', occasion],
    ['Date', dateText],
    ['Guests', guests],
    ['Setting', setting],
    ['Budget', budget],
  ];

  const summaryCard = (
    <aside
      aria-label="Your celebration so far"
      className="rounded-2xl bg-rich-plum text-warm-white p-gutter-lg flex flex-col gap-gutter-md shadow-lg shadow-rich-plum/20"
    >
      <p className="flex items-center gap-gutter-xs font-body text-label-md uppercase tracking-widest text-soft-gold">
        <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
        Your celebration
      </p>
      <dl className="flex flex-col divide-y divide-warm-white/10">
        {summary.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-gutter-md py-2">
            <dt className="font-body text-label-md text-warm-white/60">{k}</dt>
            <dd className={`font-headline text-headline-md text-right ${v ? 'text-warm-white' : 'text-warm-white/30 italic'}`}>
              {v || '—'}
            </dd>
          </div>
        ))}
      </dl>
      <p className="font-body text-label-md text-warm-white/70 leading-relaxed">
        Your coordinator replies on WhatsApp within 24 hours with a mood board and a single-sheet quote. No package lock-in.
      </p>
    </aside>
  );

  if (sentMessage) {
    return (
      <div role="status" className="flex flex-col items-center text-center gap-gutter-md py-gutter-lg">
        <span className="w-14 h-14 rounded-full bg-[#25D366]/15 text-[#1EBE5A] flex items-center justify-center">
          <Check className="w-7 h-7" aria-hidden="true" />
        </span>
        <h3 className="font-headline font-semibold text-headline-lg text-rich-plum">Your plan is on its way</h3>
        <p className="font-body text-body-md text-rich-plum/80 max-w-md">{SITE.quoteConfirmation}</p>
        <div className="flex flex-wrap justify-center gap-gutter-md">
          <a
            href={waLink(sentMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 inline-flex items-center gap-gutter-xs font-body text-label-lg text-rich-plum underline underline-offset-4 hover:opacity-75"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#1EBE5A]" />
            WhatsApp didn’t open?
          </a>
          <button
            type="button"
            onClick={() => {
              setSentMessage(null);
              setStep(0);
            }}
            className="min-h-11 font-body text-label-lg text-rich-plum/70 hover:text-rich-plum cursor-pointer"
          >
            Plan another celebration
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`grid gap-gutter-xl text-left ${wide ? 'lg:grid-cols-[minmax(0,1fr)_340px] items-start' : ''}`}>
      <form onSubmit={handleSubmit} noValidate aria-labelledby={headingId} className="flex flex-col gap-gutter-lg min-w-0">
        {/* Progress */}
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <p id={headingId} className={labelCls} aria-live="polite">
              Step {step + 1} of 3 · {STEPS[step]}
            </p>
            {step > 0 && (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep((s) => s - 1);
                }}
                className="min-h-9 inline-flex items-center gap-1 font-body text-label-md text-rich-plum/70 hover:text-rich-plum cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Back
              </button>
            )}
          </div>
          <div className="grid grid-cols-3 gap-1.5" aria-hidden="true">
            {STEPS.map((s, i) => (
              <span key={s} className={`h-1 rounded-full transition-colors ${i <= step ? 'bg-rich-plum' : 'bg-soft-gold/35'}`} />
            ))}
          </div>
        </div>

        {/* Step 1: occasion */}
        {step === 0 && (
          <fieldset className="flex flex-col gap-gutter-sm min-w-0">
            <legend className="font-headline font-semibold text-headline-md text-rich-plum mb-gutter-sm">
              What are we celebrating?
            </legend>
            <div className="flex flex-wrap gap-2">
              {ENQUIRY_OCCASIONS.map((item) => (
                <Choice
                  key={item}
                  active={occasion === item}
                  onClick={() => {
                    setOccasion(item);
                    setError('');
                    setStep(1);
                  }}
                >
                  {item}
                </Choice>
              ))}
            </div>
          </fieldset>
        )}

        {/* Step 2: details */}
        {step === 1 && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-sm">
                <label htmlFor={dateId} className={labelCls}>
                  When?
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
                        setError('');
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
              <div className={`${fieldShell} border-soft-gold/55 ${flexibleDate ? 'opacity-55 bg-soft-linen/60' : ''}`}>
                <CalendarDays className="ml-3.5 w-4 h-4 text-soft-gold shrink-0" aria-hidden="true" />
                <input
                  id={dateId}
                  type="date"
                  min={todayISO()}
                  value={date}
                  disabled={flexibleDate}
                  aria-describedby={error ? errorId : undefined}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setError('');
                  }}
                  className="flex-1 min-w-0 h-full bg-transparent px-3 font-body text-body-md text-rich-plum outline-none disabled:cursor-not-allowed"
                />
              </div>
            </div>

            <fieldset className="flex flex-col gap-gutter-xs min-w-0">
              <legend className={`${labelCls} mb-gutter-xs`}>How many guests? <span className="normal-case tracking-normal text-rich-plum/50">(optional)</span></legend>
              <div className="flex flex-wrap gap-2">
                {GUESTS.map((g) => (
                  <Choice key={g} active={guests === g} onClick={() => setGuests(guests === g ? '' : g)}>
                    {g}
                  </Choice>
                ))}
              </div>
            </fieldset>

            <fieldset className="flex flex-col gap-gutter-xs min-w-0">
              <legend className={`${labelCls} mb-gutter-xs`}>Where? <span className="normal-case tracking-normal text-rich-plum/50">(optional)</span></legend>
              <div className="flex flex-wrap gap-2">
                {SETTINGS.map((s) => (
                  <Choice key={s} active={setting === s} onClick={() => setSetting(setting === s ? '' : s)}>
                    {s}
                  </Choice>
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {/* Step 3: budget + number */}
        {step === 2 && (
          <div className="flex flex-col gap-gutter-lg">
            <fieldset className="flex flex-col gap-gutter-xs min-w-0">
              <legend className={`${labelCls} mb-gutter-xs`}>Budget in mind? <span className="normal-case tracking-normal text-rich-plum/50">(optional)</span></legend>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((b) => (
                  <Choice key={b} active={budget === b} onClick={() => setBudget(budget === b ? '' : b)}>
                    {b}
                  </Choice>
                ))}
              </div>
              <p className="font-body text-label-md text-rich-plum/60">Intimate home gatherings begin at {SITE.startingPrice}.</p>
            </fieldset>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor={phoneId} className={labelCls}>
                Your WhatsApp number
              </label>
              <div className={`${fieldShell} ${error ? 'border-warm-rosewood/70' : 'border-soft-gold/55'}`}>
                <Phone className="ml-3.5 w-4 h-4 text-soft-gold shrink-0" aria-hidden="true" />
                <span className="pl-2.5 pr-2 font-body text-body-md text-rich-plum/70 border-r border-soft-gold/40 tabular-nums">+91</span>
                <input
                  id={phoneId}
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={14}
                  value={phone}
                  aria-invalid={!!error || undefined}
                  aria-describedby={error ? errorId : undefined}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError('');
                  }}
                  placeholder="98765 43210"
                  className="flex-1 min-w-0 h-full bg-transparent px-3 font-body text-body-md text-rich-plum placeholder:text-rich-plum/35 tabular-nums outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {error && (
          <p id={errorId} role="alert" className="-mt-gutter-sm flex items-center gap-gutter-xs font-body text-body-md text-warm-rosewood">
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            {error}
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-gutter-sm">
          {step < 2 ? (
            step > 0 && (
              <button
                type="submit"
                className="h-12 inline-flex items-center gap-2 bg-rich-plum text-warm-white px-6 rounded-full font-body text-label-lg shadow-md shadow-rich-plum/15 hover:bg-[#422847] active:scale-[0.98] transition cursor-pointer"
              >
                Continue
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )
          ) : (
            <WhatsAppSubmit />
          )}
          <p className="flex items-center gap-1.5 font-body text-label-md text-rich-plum/65">
            <Clock className="w-3.5 h-3.5 text-soft-gold" aria-hidden="true" />
            Takes 30 seconds · Reply within 24 hours
          </p>
        </div>

        {/* Compact summary on narrow layouts */}
        {!wide && occasion && (
          <p className="rounded-xl bg-soft-linen border border-soft-gold/40 px-gutter-md py-gutter-sm font-body text-label-md text-rich-plum/80">
            <span className="text-rich-plum font-semibold">{occasion}</span>
            {[dateText, guests && `${guests} guests`, setting, budget].filter(Boolean).map((v) => ` · ${v}`)}
          </p>
        )}
      </form>

      {wide && <div className="hidden lg:block">{summaryCard}</div>}
    </div>
  );
}

/** The planner's final call to action: sends the plan as a WhatsApp message. */
export function WhatsAppSubmit({ className = '' }: { className?: string }) {
  return (
    <button
      type="submit"
      className={`h-12 inline-flex items-center justify-center gap-2 bg-rich-plum text-warm-white px-6 rounded-full font-body text-label-lg shadow-md shadow-rich-plum/15 transition hover:bg-[#422847] hover:shadow-lg active:scale-[0.98] cursor-pointer whitespace-nowrap ${className}`}
    >
      <WhatsAppIcon className="w-[18px] h-[18px] text-[#25D366]" />
      <span>Send my plan on WhatsApp</span>
    </button>
  );
}
