import { MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/momentia-data';

export function WhatsAppFloatingButton() {
  return (
    <a
      href={waLink("Hi The Momentia — I'd like to plan a celebration.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-11 sm:h-12 inline-flex items-center justify-center gap-gutter-sm bg-rich-plum/95 backdrop-blur-md text-warm-white w-11 sm:w-auto sm:px-gutter-lg rounded-full shadow-xl border border-soft-gold font-body text-label-lg hover:bg-rich-plum whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 text-soft-gold shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
