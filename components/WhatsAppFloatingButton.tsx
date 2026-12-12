import Link from 'next/link';
import { Images } from 'lucide-react';
import { waLink } from '@/lib/momentia-data';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

const WA_HREF = waLink("Hi The Momentia — I'd like to plan a celebration.");

/**
 * Phones: a sticky bottom bar (browse looks + WhatsApp), always in thumb reach.
 * Larger screens: the floating WhatsApp pill.
 */
export function WhatsAppFloatingButton() {
  return (
    <>
      <div className="wa-float sm:hidden fixed inset-x-0 bottom-0 z-40 bg-warm-white/95 backdrop-blur-md border-t border-soft-gold/40 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] grid grid-cols-[auto_1fr] gap-2">
        <Link
          href="/gallery"
          className="h-12 inline-flex items-center justify-center gap-2 px-4 rounded-full border border-soft-gold/60 text-rich-plum font-body text-label-lg"
        >
          <Images className="w-4 h-4" aria-hidden="true" />
          View looks
        </Link>
        <a
          href={WA_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="h-12 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white font-body text-label-lg shadow-md"
        >
          <WhatsAppIcon className="w-5 h-5" />
          Chat on WhatsApp
        </a>
      </div>

      <a
        href={WA_HREF}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float hidden sm:inline-flex fixed bottom-6 right-6 z-40 items-center justify-center gap-gutter-sm bg-[#25D366] text-white h-12 px-gutter-lg rounded-full shadow-xl font-body text-label-lg hover:bg-[#1EBE5A] whitespace-nowrap"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span>Chat on WhatsApp</span>
      </a>
    </>
  );
}
