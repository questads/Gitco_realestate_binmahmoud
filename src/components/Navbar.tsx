import { MessageCircle } from 'lucide-react';
import { BRAND_LOGO_WINE_URL, UI_COPY } from '../data/content';
import { Language } from '../types/property';
import { reportLeadEvent } from '../utils/tracking';

interface NavbarProps {
  language: Language;
  onToggleLanguage: () => void;
  onOpenWhatsApp: () => void;
}

export function Navbar({ language, onToggleLanguage, onOpenWhatsApp }: NavbarProps) {
  const copy = UI_COPY[language];

  return (
    <header className="sticky top-0 z-40 border-b border-white/12 bg-wine/98 text-white backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Seamless white Gitco Real Estate brand mark */}
        <a
          href="#top"
          className="flex items-center whitespace-nowrap shrink-0 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          aria-label={copy.brand}
        >
          <img
            src={BRAND_LOGO_WINE_URL}
            alt={copy.brand}
            width={168}
            height={156}
            className="h-10 w-auto object-contain sm:h-11"
            decoding="async"
          />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/85">
          <a
            href="#units"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4"
          >
            {copy.nav.units}
          </a>
          <a
            href="#gallery"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4"
          >
            {copy.nav.gallery}
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white hover:underline underline-offset-4"
          >
            {copy.nav.contact}
          </a>
        </nav>

        {/* Zone 3: Language toggle + Primary WhatsApp CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex h-10 items-center justify-center rounded-md border border-white/25 bg-white/10 px-3 text-xs font-semibold text-white transition-all hover:bg-white/20 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:h-9"
            aria-label={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
          >
            {copy.langSwitch}
          </button>

          <button
            id="button_whatsapp_1"
            data-button-name="button_whatsapp_1"
            type="button"
            onClick={() => {
              reportLeadEvent('button_whatsapp_1');
              onOpenWhatsApp();
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-md bg-whatsapp px-3.5 text-xs font-semibold text-white transition-all hover:bg-whatsapp-dark active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp/50 sm:h-9 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{copy.headerCta}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
