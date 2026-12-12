import { waLink } from '@/lib/momentia-data';
import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export function WhatsAppFloatingButton() {
  return (
    <a
      href={waLink("Hi The Momentia — I'd like to plan a celebration.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="wa-float fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-gutter-sm bg-[#25D366] text-white w-12 sm:w-auto h-12 sm:px-gutter-lg rounded-full shadow-xl font-body text-label-lg hover:bg-[#1EBE5A] whitespace-nowrap"
    >
      <WhatsAppIcon className="w-6 h-6 sm:w-5 sm:h-5 shrink-0" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
