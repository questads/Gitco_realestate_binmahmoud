import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Phone, X } from 'lucide-react';
import { UI_COPY, WHATSAPP_LINES } from '../data/content';
import {
  AttributionContext,
  Language,
  UnitCategory,
  WhatsAppContext,
  WhatsAppLine,
} from '../types/property';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  reportContactConversion,
  reportLeadEvent,
} from '../utils/tracking';

interface WhatsAppSelectorModalProps {
  isOpen: boolean;
  language: Language;
  context: WhatsAppContext;
  attribution: AttributionContext;
  onClose: () => void;
  onSelectLine: (line: WhatsAppLine, context: WhatsAppContext) => void;
  onCopyNumber: (num: string) => void;
}

const UNIT_OPTIONS: UnitCategory[] = ['all', '2bhk', '3bhk'];

export function WhatsAppSelectorModal({
  isOpen,
  language,
  context,
  attribution,
  onClose,
  onSelectLine,
  onCopyNumber,
}: WhatsAppSelectorModalProps) {
  const [customNote, setCustomNote] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedUnit, setSelectedUnit] = useState<UnitCategory>('all');
  const copy = UI_COPY[language].modal;
  const unitLabels = UI_COPY[language].units.filters;

  useEffect(() => {
    if (!isOpen) {
      setCustomNote('');
      setCopiedId(null);
      return;
    }
    setSelectedUnit(context.residence?.unitType ?? context.unitType ?? 'all');
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, context.residence?.unitType, context.unitType, onClose]);

  if (!isOpen) return null;

  const activeContext: WhatsAppContext = {
    residence:
      selectedUnit === context.residence?.unitType ? context.residence : undefined,
    unitType: selectedUnit === 'all' ? undefined : selectedUnit,
    customNote: customNote.trim() || undefined,
  };
  const message = buildWhatsAppMessage(language, activeContext, attribution);

  const handleCopy = (line: WhatsAppLine) => {
    onCopyNumber(line.displayNumber);
    setCopiedId(line.id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-2xl bg-white shadow-xl sm:rounded-2xl animate-sheet-in sm:animate-modal-in max-h-[92dvh] overflow-y-auto"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Subtle bottom-sheet handle on mobile */}
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-border-warm" />
        </div>

        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border-warm bg-white px-5 py-3.5 sm:px-6 sm:py-4">
          <div>
            <h2 id="wa-modal-title" className="text-lg font-bold text-ink">
              {copy.title}
            </h2>
            <p className="mt-0.5 text-sm text-ink-muted">{copy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-sandstone hover:text-ink active:scale-95 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 px-4 pt-4 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6">
          {/* Quick personalized unit selector (defaults to the clicked card: 2BHK or 3BHK) */}
          <div>
            <p className="text-xs font-semibold text-ink">{copy.unitSelectLabel}</p>
            <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg border border-border-warm bg-ivory p-1">
              {UNIT_OPTIONS.map((unitKey) => {
                const isActive = selectedUnit === unitKey;
                return (
                  <button
                    key={unitKey}
                    type="button"
                    onClick={() => setSelectedUnit(unitKey)}
                    className={`h-9 rounded-md px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-maroon text-white'
                        : 'text-ink-muted hover:bg-sandstone/70 hover:text-ink'
                    }`}
                  >
                    {unitLabels[unitKey]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Exact 4 named agents: Rahim, Shameem, Salih, Muhsin */}
          <div className="space-y-2.5">
            {WHATSAPP_LINES.map((line, index) => {
              const waHref = buildWhatsAppUrl(line.waNumber, message);
              const isCopied = copiedId === line.id;
              const waButtonName = `button_whatsapp_${11 + index}`;
              const callButtonName = `button_call_${5 + index}`;
              return (
                <div
                  key={line.id}
                  className="rounded-xl border border-border-warm bg-ivory/75 p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-maroon">
                        {line.label[language]}
                      </p>
                      <p
                        dir="ltr"
                        className="mt-0.5 text-lg font-bold tracking-tight text-ink tabular-nums sm:text-xl"
                      >
                        {line.displayNumber}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(line)}
                      className="inline-flex h-9 items-center gap-1 rounded-md border border-border-warm bg-white px-2.5 text-xs font-medium text-ink-muted transition-colors hover:border-maroon/40 hover:text-ink active:scale-95 cursor-pointer shrink-0 whitespace-nowrap"
                      aria-label={copy.copyBtn}
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-whatsapp" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {isCopied
                          ? UI_COPY[language].contact.copied
                          : UI_COPY[language].contact.copy}
                      </span>
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-2.5">
                    <a
                      id={waButtonName}
                      data-button-name={waButtonName}
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        reportLeadEvent(waButtonName);
                        onSelectLine(line, activeContext);
                        onClose();
                      }}
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 text-sm font-semibold text-white transition-all hover:bg-whatsapp-dark active:scale-[0.98] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>{copy.openLineBtn}</span>
                    </a>
                    <a
                      id={callButtonName}
                      data-button-name={callButtonName}
                      href={line.telHref}
                      onClick={() => {
                        reportLeadEvent(callButtonName);
                        reportContactConversion();
                      }}
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-border-warm bg-white px-4 text-sm font-medium text-ink transition-all hover:border-maroon/40 hover:text-maroon active:scale-[0.98] whitespace-nowrap shrink-0"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      <span>{copy.callLineBtn}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Optional note inserted into the personalized message */}
          <div>
            <label
              htmlFor="wa-custom-note"
              className="block text-xs font-semibold text-ink"
            >
              {copy.noteLabel}
            </label>
            <input
              id="wa-custom-note"
              type="text"
              value={customNote}
              onChange={(event) => setCustomNote(event.target.value)}
              placeholder={copy.notePlaceholder}
              maxLength={140}
              className="mt-1.5 h-11 w-full rounded-lg border border-border-warm bg-white px-3.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-maroon focus:outline-none focus:ring-2 focus:ring-maroon/15 sm:text-sm"
            />
          </div>

          {/* Live personalized message preview */}
          <div className="rounded-lg border border-border-warm/80 bg-sandstone/45 p-3">
            <p className="text-xs font-semibold text-ink-muted">{copy.previewLabel}</p>
            <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-ink">
              {message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
