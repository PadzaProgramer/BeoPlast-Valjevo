import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/beoplastData';

interface MobileActionBarProps {
  onOpenQuote: () => void;
}

export function MobileActionBar({ onOpenQuote }: MobileActionBarProps) {
  return (
    <div
      aria-label="Brzi kontakt"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D1117]/95 backdrop-blur-md border-t border-white/15 px-3 py-2"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={CONTACT_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 h-11 px-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-md transition-colors whitespace-nowrap"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Pozovi odmah</span>
        </a>
        <button
          type="button"
          onClick={onOpenQuote}
          className="inline-flex items-center justify-center gap-2 h-11 px-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-md transition-colors whitespace-nowrap cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
          <span>Viber / Poruka</span>
        </button>
      </div>
    </div>
  );
}
