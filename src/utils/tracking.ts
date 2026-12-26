import {
  AttributionContext,
  Language,
  UnitCategory,
  WhatsAppClickRecord,
  WhatsAppContext,
} from '../types/property';

const ATTRIBUTION_KEY = 'gitco_ads_attribution_v2';
const WA_CLICKS_KEY = 'gitco_wa_clicks_v2';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag_report_conversion?: (url?: string) => boolean;
    gtagSendEvent?: (url?: string, buttonName?: string) => boolean;
  }
}

function normalizeUnitParam(raw: string | null): UnitCategory {
  if (!raw) return 'all';
  const cleaned = raw.trim().toLowerCase().replace(/\s+/g, '');
  if (cleaned === '2bhk' || cleaned === '2') return '2bhk';
  if (cleaned === '3bhk' || cleaned === '3') return '3bhk';
  return 'all';
}

export function captureAttribution(): AttributionContext {
  const params = new URLSearchParams(window.location.search);
  const hasUrlParams =
    params.has('utm_source') ||
    params.has('utm_campaign') ||
    params.has('gclid') ||
    params.has('unit');

  if (!hasUrlParams) {
    try {
      const cached = sessionStorage.getItem(ATTRIBUTION_KEY);
      if (cached) return JSON.parse(cached) as AttributionContext;
    } catch {
      // Ignore storage access failure
    }
  }

  const attribution: AttributionContext = {
    utmSource: params.get('utm_source') || (params.get('gclid') ? 'google' : 'direct'),
    utmMedium: params.get('utm_medium') || (params.get('gclid') ? 'cpc' : 'organic'),
    utmCampaign: params.get('utm_campaign') || 'bin_mahmoud_all',
    utmTerm: params.get('utm_term') || '',
    gclid: params.get('gclid') || '',
    landingUnit: normalizeUnitParam(params.get('unit')),
    capturedAt: new Date().toISOString(),
  };

  try {
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(attribution));
  } catch {
    // Ignore storage access failure
  }

  return attribution;
}

export function trackEvent(
  eventName: string,
  payload: Record<string, unknown> = {}
): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    timestamp: new Date().toISOString(),
    ...payload,
  });
}

export function reportContactConversion(): void {
  if (typeof window !== 'undefined' && typeof window.gtag_report_conversion === 'function') {
    window.gtag_report_conversion();
  }
}

export function reportLeadEvent(buttonName: string): void {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'whatsapp_button_click',
    button_name: buttonName,
    timestamp: new Date().toISOString(),
  });
  if (typeof window !== 'undefined' && typeof window.gtagSendEvent === 'function') {
    window.gtagSendEvent(undefined, buttonName);
  }
}

export function buildWhatsAppMessage(
  language: Language,
  context: WhatsAppContext,
  _attribution: AttributionContext
): string {
  const unitKey = context.residence?.unitType ?? context.unitType;

  if (language === 'ar') {
    const unitText =
      unitKey === '2bhk'
        ? 'شقة 2 BHK (غرفتين وصالة - 7,500 ر.ق/شهرياً) في بن محمود'
        : unitKey === '3bhk'
          ? 'شقة 3 BHK (3 غرف وصالة - 8,500 ر.ق/شهرياً) في بن محمود'
          : 'شقق 2 BHK و3 BHK المفروشة في بن محمود';

    const lines = [
      'مرحباً جيتكو،',
      `أود معرفة التفاصيل حول ${unitText}.`,
    ];
    if (context.customNote?.trim()) {
      lines.push(`الوقت المفضل: ${context.customNote.trim()}`);
    }
    return lines.join('\n');
  }

  const unitText =
    unitKey === '2bhk'
      ? 'the 2 BHK apartment in Bin Mahmoud (QAR 7,500/month)'
      : unitKey === '3bhk'
        ? 'the 3 BHK apartment in Bin Mahmoud (QAR 8,500/month)'
        : 'the 2 BHK & 3 BHK apartments in Bin Mahmoud';

  const lines = [
    'Hi Gitco,',
    `I would like to know more details about ${unitText}.`,
  ];
  if (context.customNote?.trim()) {
    lines.push(`Preferred time: ${context.customNote.trim()}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppUrl(waNumber: string, message: string): string {
  const digits = waNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function saveWhatsAppClick(record: WhatsAppClickRecord): WhatsAppClickRecord[] {
  const next = [record, ...loadWhatsAppClicks()].slice(0, 100);
  try {
    localStorage.setItem(WA_CLICKS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  return next;
}

export function loadWhatsAppClicks(): WhatsAppClickRecord[] {
  try {
    const raw = localStorage.getItem(WA_CLICKS_KEY);
    return raw ? (JSON.parse(raw) as WhatsAppClickRecord[]) : [];
  } catch {
    return [];
  }
}

export function clearWhatsAppClicks(): void {
  try {
    localStorage.removeItem(WA_CLICKS_KEY);
  } catch {
    // Ignore storage errors
  }
}
