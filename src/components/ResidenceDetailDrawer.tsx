import { useEffect, useState } from 'react';
import { Check, MapPin, MessageCircle, X } from 'lucide-react';
import { UI_COPY } from '../data/content';
import { Language, Residence } from '../types/property';
import { reportLeadEvent } from '../utils/tracking';

interface ResidenceDetailDrawerProps {
  residence: Residence | null;
  language: Language;
  initialShowPoster?: boolean;
  onClose: () => void;
  onBookWhatsApp: (residence: Residence) => void;
}

export function ResidenceDetailDrawer({
  residence,
  language,
  initialShowPoster = false,
  onClose,
  onBookWhatsApp,
}: ResidenceDetailDrawerProps) {
  const [showPoster, setShowPoster] = useState(initialShowPoster);
  const copy = UI_COPY[language].drawer;

  useEffect(() => {
    setShowPoster(initialShowPoster);
  }, [residence, initialShowPoster]);

  useEffect(() => {
    if (!residence) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [residence, onClose]);

  if (!residence) return null;

  const isRtl = language === 'ar';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-residence-title"
      onClick={onClose}
    >
      <div
        className={`flex h-full w-full max-w-lg flex-col bg-white shadow-2xl ${
          isRtl ? 'animate-drawer-rtl' : 'animate-drawer-ltr'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-warm px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-maroon">
              {residence.unitType.toUpperCase()} · {residence.district[language]}
            </p>
            <h2
              id="drawer-residence-title"
              className="mt-0.5 text-lg font-bold text-ink truncate"
            >
              {residence.title[language]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-sandstone hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="relative bg-sandstone">
            {showPoster ? (
              <img
                src={residence.posterUrl}
                alt={residence.title[language]}
                className="mx-auto max-h-[460px] w-full object-contain bg-ivory p-2"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            ) : (
              <img
                src={residence.imageUrl}
                alt={residence.imageAlt[language]}
                className="aspect-[3/2] w-full object-cover"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            )}

            <div className="absolute bottom-3 end-3 inline-flex rounded-lg bg-white/95 p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setShowPoster(false)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  !showPoster
                    ? 'bg-maroon text-white'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {copy.showPhotos}
              </button>
              <button
                type="button"
                onClick={() => setShowPoster(true)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  showPoster
                    ? 'bg-maroon text-white'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {copy.showPoster}
              </button>
            </div>
          </div>

          <div className="space-y-6 px-5 py-6 sm:px-6">
            <div className="border-b border-border-warm pb-4">
              <p className="text-2xl font-bold text-maroon tabular-nums">
                QAR {residence.monthlyRentQar.toLocaleString('en-US')}
                <span className="ms-1 text-sm font-normal text-ink-muted">
                  {UI_COPY[language].units.perMonth}
                </span>
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {residence.furnishedStatus[language]} ·{' '}
                {UI_COPY[language].units.maintenanceIncluded} ·{' '}
                {residence.billsPolicy[language]}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-ink-muted">
              {residence.description[language]}
            </p>

            {/* Unboxed spec grid */}
            <div>
              <h3 className="text-sm font-bold text-ink">{copy.specsTitle}</h3>
              <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-border-warm pt-3 text-sm sm:grid-cols-4">
                <div>
                  <p className="text-xs text-ink-muted">{copy.beds}</p>
                  <p className="mt-0.5 font-semibold text-ink tabular-nums">
                    {residence.bedrooms}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-muted">{copy.baths}</p>
                  <p className="mt-0.5 font-semibold text-ink tabular-nums">
                    {residence.bathrooms}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-muted">{copy.parking}</p>
                  <p className="mt-0.5 font-semibold text-ink tabular-nums">
                    {residence.parkingSpaces}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-ink-muted">{copy.maintenance}</p>
                  <p className="mt-0.5 font-semibold text-ink">{copy.included}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-ink">{copy.highlightsTitle}</h3>
              <ul className="mt-3 space-y-2">
                {residence.highlights[language].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2.5 text-[11px] text-ink-muted">
                {UI_COPY[language].units.amenitiesNote}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-ink">{copy.landmarksTitle}</h3>
              <ul className="mt-3 space-y-2">
                {residence.landmarks[language].map((place) => (
                  <li key={place} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-maroon" />
                    <span>{place}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border-warm pt-4">
              <p className="text-xs font-semibold text-ink-muted">
                {copy.posterNumbersLabel}
              </p>
              <p dir="ltr" className="mt-1 text-sm font-semibold text-ink tabular-nums">
                {residence.posterNumbers.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border-warm bg-ivory px-5 py-4 sm:px-6">
          <button
            id="button_whatsapp_5"
            data-button-name="button_whatsapp_5"
            type="button"
            onClick={() => {
              reportLeadEvent('button_whatsapp_5');
              onClose();
              onBookWhatsApp(residence);
            }}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{copy.bookCta}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
