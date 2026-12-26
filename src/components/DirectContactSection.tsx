import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { OFFICE_INFO, UI_COPY, WHATSAPP_LINES } from '../data/content';
import {
  AttributionContext,
  Language,
  WhatsAppContext,
  WhatsAppLine,
} from '../types/property';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  reportContactConversion,
  reportLeadEvent,
} from '../utils/tracking';

interface DirectContactSectionProps {
  language: Language;
  attribution: AttributionContext;
  onDirectWhatsAppClick: (line: WhatsAppLine, context: WhatsAppContext) => void;
  onCopyNumber: (num: string) => void;
}

export function DirectContactSection({
  language,
  attribution,
  onDirectWhatsAppClick,
  onCopyNumber,
}: DirectContactSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copy = UI_COPY[language].contact;
  const generalMessage = buildWhatsAppMessage(language, {}, attribution);

  const handleCopy = (id: string, value: string) => {
    onCopyNumber(value);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section
      id="contact"
      className="border-t border-border-warm bg-sandstone/45 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-maroon">
            {copy.eyebrow}
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold text-ink text-balance sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* 4 named agent cards balanced cleanly in a 2x2 grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {WHATSAPP_LINES.map((line, index) => {
            const waHref = buildWhatsAppUrl(line.waNumber, generalMessage);
            const isCopied = copiedId === line.id;
            const waButtonName = `button_whatsapp_${7 + index}`;
            const callButtonName = `button_call_${1 + index}`;
            return (
              <div
                key={line.id}
                className="flex flex-col justify-between rounded-2xl border border-border-warm bg-white p-5 transition-colors hover:border-maroon/35 sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-maroon">
                      {line.label[language]}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(line.id, line.displayNumber)}
                      className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-medium text-ink-muted transition-colors hover:bg-sandstone hover:text-ink cursor-pointer whitespace-nowrap"
                    >
                      {isCopied ? (
                        <Check className="h-3.5 w-3.5 text-whatsapp" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{isCopied ? copy.copied : copy.copy}</span>
                    </button>
                  </div>

                  <p
                    dir="ltr"
                    className="mt-1.5 text-2xl font-bold tracking-tight text-ink tabular-nums"
                  >
                    {line.displayNumber}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {line.focus[language]}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2.5">
                  <a
                    id={waButtonName}
                    data-button-name={waButtonName}
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      reportLeadEvent(waButtonName);
                      onDirectWhatsAppClick(line, {});
                    }}
                    className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 text-sm font-semibold text-white transition-all hover:bg-whatsapp-dark active:scale-[0.98] whitespace-nowrap sm:h-11"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{copy.openWhatsApp}</span>
                  </a>
                  <a
                    id={callButtonName}
                    data-button-name={callButtonName}
                    href={line.telHref}
                    onClick={() => {
                      reportLeadEvent(callButtonName);
                      reportContactConversion();
                    }}
                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-lg border border-border-warm bg-ivory px-4 text-sm font-medium text-ink transition-all hover:border-maroon/40 hover:text-maroon active:scale-[0.98] whitespace-nowrap shrink-0 sm:h-11"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>{copy.callNow}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean 4-column direct contact details bar (no office address) */}
        <div className="mt-6 rounded-2xl border border-border-warm bg-white p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <a
              id="button_call_office"
              data-button-name="button_call_office"
              href={OFFICE_INFO.landlineHref}
              onClick={() => {
                reportLeadEvent('button_call_office');
                reportContactConversion();
              }}
              className="group flex items-start gap-3 transition-colors"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-maroon-soft text-maroon">
                <Phone className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink-muted">
                  {copy.landlineLabel}
                </p>
                <p
                  dir="ltr"
                  className="mt-0.5 text-sm font-semibold text-ink group-hover:text-maroon tabular-nums"
                >
                  {OFFICE_INFO.landline}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-maroon-soft text-maroon">
                <Mail className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-ink-muted">
                  {copy.emailLabel}
                </p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <a
                    id="button_email_contact"
                    data-button-name="button_email_contact"
                    href={`mailto:${OFFICE_INFO.email}`}
                    onClick={() => {
                      reportLeadEvent('button_email_contact');
                      reportContactConversion();
                    }}
                    dir="ltr"
                    className="truncate text-sm font-semibold text-ink hover:text-maroon"
                  >
                    {OFFICE_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('office-email', OFFICE_INFO.email)}
                    aria-label={copy.copy}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-ink-muted hover:bg-sandstone hover:text-ink cursor-pointer"
                  >
                    {copiedId === 'office-email' ? (
                      <Check className="h-3.5 w-3.5 text-whatsapp" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <a
              href={OFFICE_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 transition-colors"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-maroon-soft text-maroon">
                <Globe className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink-muted">
                  {copy.websiteLabel}
                </p>
                <p
                  dir="ltr"
                  className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-maroon"
                >
                  <span>gitcorealestate.com</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted group-hover:text-maroon" />
                </p>
              </div>
            </a>

            <a
              href={OFFICE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 transition-colors"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-maroon-soft text-maroon">
                <MapPin className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink-muted">
                  {copy.locationLabel}
                </p>
                <p className="mt-0.5 inline-flex items-start gap-1 text-sm font-semibold leading-snug text-ink group-hover:text-maroon">
                  <span>{OFFICE_INFO.propertyArea[language]}</span>
                  <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted group-hover:text-maroon" />
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
