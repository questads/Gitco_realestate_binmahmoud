import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Image as ImageIcon,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { DirectContactSection } from './components/DirectContactSection';
import { Navbar } from './components/Navbar';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ResidenceDetailDrawer } from './components/ResidenceDetailDrawer';
import { WhatsAppSelectorModal } from './components/WhatsAppSelectorModal';
import {
  BRAND_LOGO_WINE_URL,
  HERO_BUILDING_URL,
  OFFICE_INFO,
  PROPERTY_GALLERY,
  RESIDENCES,
  UI_COPY,
  WHATSAPP_LINES,
} from './data/content';
import {
  AttributionContext,
  Language,
  Residence,
  SpecificUnitType,
  UnitCategory,
  WhatsAppContext,
  WhatsAppLine,
} from './types/property';
import {
  captureAttribution,
  reportContactConversion,
  reportLeadEvent,
  trackEvent,
} from './utils/tracking';

const UNIT_FILTERS: UnitCategory[] = ['all', '2bhk', '3bhk'];
type GalleryFilter = 'all' | 'exterior' | 'interior' | 'amenities';
const GALLERY_FILTERS: GalleryFilter[] = ['all', 'exterior', 'interior', 'amenities'];

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [attribution] = useState<AttributionContext>(() => captureAttribution());
  const [selectedFilter, setSelectedFilter] = useState<UnitCategory>(
    () => captureAttribution().landingUnit
  );
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [cardPosterMode, setCardPosterMode] = useState<Record<string, boolean>>({});
  const [activeResidence, setActiveResidence] = useState<Residence | null>(null);
  const [drawerShowPoster, setDrawerShowPoster] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [waContext, setWaContext] = useState<WhatsAppContext>({});
  const [heroOverlayOpen, setHeroOverlayOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const copy = UI_COPY[language];
  const isRtl = language === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2200);
  };

  const filteredResidences = useMemo(() => {
    if (selectedFilter === 'all') return RESIDENCES;
    return RESIDENCES.filter((unit) => unit.unitType === selectedFilter);
  }, [selectedFilter]);

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'all') return PROPERTY_GALLERY;
    return PROPERTY_GALLERY.filter((photo) => photo.category === galleryFilter);
  }, [galleryFilter]);

  const handleToggleLanguage = () => {
    const next: Language = language === 'en' ? 'ar' : 'en';
    setLanguage(next);
    trackEvent('language_switch', { language: next });
  };

  const handleFilterChange = (category: UnitCategory) => {
    setSelectedFilter(category);
    trackEvent('unit_filter_select', {
      unit_filter: category,
      utm_campaign: attribution.utmCampaign,
    });
  };

  const openWhatsAppPicker = (context: WhatsAppContext = {}) => {
    const fallbackUnit: SpecificUnitType | undefined =
      context.unitType ??
      (selectedFilter !== 'all' ? selectedFilter : undefined);
    setWaContext({ ...context, unitType: fallbackUnit });
    setWaModalOpen(true);
  };

  const handleLineSelected = (line: WhatsAppLine, context: WhatsAppContext) => {
    const unitType = context.residence?.unitType ?? context.unitType ?? 'all';
    trackEvent('whatsapp_click', {
      selected_number: line.displayNumber,
      line_order: line.orderNumber,
      residence_id: context.residence?.id ?? 'general',
      unit_type: unitType,
      language,
      utm_source: attribution.utmSource,
      utm_campaign: attribution.utmCampaign,
      gclid: attribution.gclid,
    });
    reportContactConversion();
  };

  const handleCopyNumber = (num: string) => {
    navigator.clipboard?.writeText(num).catch(() => {});
    showToast(language === 'ar' ? `تم نسخ ${num}` : `Copied ${num}`);
  };

  const openResidenceDetail = (residence: Residence, showPoster = false) => {
    setDrawerShowPoster(showPoster);
    setActiveResidence(residence);
  };

  const toggleCardPoster = (id: string) => {
    setCardPosterMode((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div id="top" className="min-h-screen bg-ivory text-ink pb-[calc(3.75rem+env(safe-area-inset-bottom))] md:pb-0">
      <Navbar
        language={language}
        onToggleLanguage={handleToggleLanguage}
        onOpenWhatsApp={() => openWhatsAppPicker({})}
      />

      <main>
        {/* First-Sight Flow: 1. Clean Building Photo (shade + CTAs reveal on hover/focus/tap) -> 2. Short Catchy Content */}
        <section className="bg-ivory">
          {/* 1. The Building */}
          <div className="bg-gradient-to-b from-[#497db8] via-[#6798ce] to-ivory sm:pt-6">
            <div className="mx-auto max-w-4xl sm:px-6">
              <div
                onClick={() => setHeroOverlayOpen((prev) => !prev)}
                onMouseLeave={() => setHeroOverlayOpen(false)}
                className="group relative cursor-pointer overflow-hidden bg-[#497db8] sm:rounded-2xl sm:shadow-xl"
              >
                <img
                  src={HERO_BUILDING_URL}
                  alt={
                    language === 'ar'
                      ? 'مبنى جيتكو السكني الجديد في بن محمود بالدوحة'
                      : 'Brand-new Gitco residential building in Bin Mahmoud, Doha'
                  }
                  width={900}
                  height={820}
                  className="mx-auto max-h-[58svh] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02] sm:max-h-[520px]"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />

                {/* Subtle darker shade revealed on hover / focus / tap */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/52 to-black/62 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 ${
                    heroOverlayOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Both CTA buttons centered inside the image, revealed on hover / focus / tap */}
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 ${
                    heroOverlayOpen
                      ? 'pointer-events-auto translate-y-0 opacity-100'
                      : 'pointer-events-none translate-y-2 opacity-0'
                  }`}
                >
                  <button
                    id="button_whatsapp_2"
                    data-button-name="button_whatsapp_2"
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      reportLeadEvent('button_whatsapp_2');
                      openWhatsAppPicker({});
                    }}
                    className="inline-flex h-12 w-full max-w-[260px] items-center justify-center gap-2 rounded-lg bg-whatsapp px-8 text-base font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.4)] ring-1 ring-white/25 transition-all hover:bg-whatsapp-dark active:scale-[0.98] cursor-pointer whitespace-nowrap sm:w-auto sm:max-w-none"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" />
                    <span>{copy.hero.primaryCta}</span>
                  </button>
                  <a
                    href="#units"
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex h-11 w-full max-w-[260px] items-center justify-center gap-2 rounded-lg border border-white/65 bg-black/35 px-6 text-sm font-semibold text-white backdrop-blur-[2px] transition-all hover:bg-white/20 active:scale-[0.98] whitespace-nowrap sm:w-auto sm:max-w-none"
                  >
                    <span>{copy.hero.secondaryCta}</span>
                    <ArrowIcon className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Short Catchy Content */}
          <div className="mx-auto max-w-3xl px-4 pt-6 pb-9 text-center sm:px-6 sm:pt-8 sm:pb-12">
            {attribution.landingUnit !== 'all' && (
              <p className="mb-2 text-xs font-semibold text-maroon">
                {copy.hero.adMatchBannerPrefix}{' '}
                {copy.units.filters[attribution.landingUnit]}
              </p>
            )}

            <p className="text-xs font-semibold tracking-wider text-maroon uppercase sm:text-sm">
              {copy.hero.eyebrow}
            </p>

            <h1 className="font-display mt-1.5 text-[clamp(1.8rem,5vw,3.15rem)] font-bold leading-[1.12] tracking-tight text-ink text-balance">
              {copy.hero.title}
            </h1>

            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
              {copy.hero.subtitle}
            </p>

            {/* Quick unit price jumps */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm">
              <button
                type="button"
                onClick={() => {
                  handleFilterChange('2bhk');
                  document.getElementById('units')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-semibold text-maroon underline underline-offset-4 hover:text-maroon-dark cursor-pointer tabular-nums"
              >
                {copy.hero.quick2bhk}
              </button>
              <span aria-hidden="true" className="text-border-warm">
                ·
              </span>
              <button
                type="button"
                onClick={() => {
                  handleFilterChange('3bhk');
                  document.getElementById('units')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-semibold text-maroon underline underline-offset-4 hover:text-maroon-dark cursor-pointer tabular-nums"
              >
                {copy.hero.quick3bhk}
              </button>
            </div>
          </div>
        </section>

        {/* Full-width 4-column Facts Strip */}
        <section className="border-b border-border-warm bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-4 px-4 py-5 sm:gap-y-5 sm:px-6 sm:py-6 md:grid-cols-4">
            {copy.trustStrip.map((item) => (
              <div key={item.label}>
                <p className="text-base font-bold text-maroon tabular-nums sm:text-xl">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted sm:text-sm">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* The 2 Bin Mahmoud Units */}
        <section
          id="units"
          className="mx-auto max-w-6xl px-4 py-11 sm:px-6 sm:py-16"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-maroon">
                {copy.units.eyebrow}
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold text-ink text-balance sm:mt-2 sm:text-4xl">
                {copy.units.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                {copy.units.subtitle}
              </p>
            </div>

            {/* Segmented Filter Control with comfortable mobile tap height */}
            <div
              role="tablist"
              aria-label="Filter residences by bedroom count"
              className="grid w-full grid-cols-3 gap-1 rounded-lg border border-border-warm bg-white p-1 sm:inline-flex sm:w-auto sm:items-center"
            >
              {UNIT_FILTERS.map((filterKey) => {
                const isActive = selectedFilter === filterKey;
                return (
                  <button
                    key={filterKey}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(filterKey)}
                    className={`h-10 rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:h-9 sm:px-3.5 sm:text-sm ${
                      isActive
                        ? 'bg-maroon text-white'
                        : 'text-ink-muted hover:bg-sandstone/70 hover:text-ink'
                    }`}
                  >
                    {copy.units.filters[filterKey]}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`mt-7 grid gap-5 sm:mt-8 sm:gap-6 ${
              filteredResidences.length === 1
                ? 'grid-cols-1 max-w-2xl'
                : 'grid-cols-1 md:grid-cols-2'
            }`}
          >
            {filteredResidences.map((unit) => {
              const showingPoster = Boolean(cardPosterMode[unit.id]);
              return (
                <article
                  key={unit.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-border-warm bg-white transition-colors hover:border-maroon/35"
                >
                  <div className="relative bg-sandstone">
                    <button
                      type="button"
                      onClick={() => openResidenceDetail(unit, showingPoster)}
                      className="block w-full overflow-hidden text-start cursor-pointer"
                    >
                      {showingPoster ? (
                        <img
                          src={unit.posterUrl}
                          alt={unit.title[language]}
                          className="aspect-[4/3] w-full bg-ivory object-contain p-2"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <img
                          src={unit.imageUrl}
                          alt={unit.imageAlt[language]}
                          width={1200}
                          height={800}
                          className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                        />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCardPoster(unit.id)}
                      className="absolute bottom-3 end-3 inline-flex h-9 items-center gap-1.5 rounded-md bg-white/95 px-3 text-xs font-semibold text-maroon shadow-sm transition-all hover:bg-white active:scale-95 cursor-pointer whitespace-nowrap"
                    >
                      <ImageIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {showingPoster ? copy.drawer.showPhotos : copy.units.posterBtn}
                      </span>
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                    <div>
                      <p className="text-xs font-medium text-ink-muted">
                        <span className="font-semibold text-maroon">
                          {unit.unitType.toUpperCase()}
                        </span>
                        <span aria-hidden="true"> · </span>
                        <span>{unit.district[language]}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{unit.furnishedStatus[language]}</span>
                      </p>

                      <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-lg font-bold text-ink sm:text-xl">
                          {unit.title[language]}
                        </h3>
                        <p className="text-xl font-bold text-maroon tabular-nums sm:text-2xl">
                          QAR {unit.monthlyRentQar.toLocaleString('en-US')}
                          <span className="ms-1 text-xs font-normal text-ink-muted">
                            {copy.units.perMonth}
                          </span>
                        </p>
                      </div>

                      <p className="mt-1.5 text-xs font-medium text-ink-muted tabular-nums">
                        {unit.bedrooms} {copy.units.bedsLabel}
                        <span aria-hidden="true"> · </span>
                        {unit.bathrooms} {copy.units.bathsLabel}
                        <span aria-hidden="true"> · </span>
                        {unit.parkingSpaces} {copy.units.parkingLabel}
                        <span aria-hidden="true"> · </span>
                        {copy.units.maintenanceIncluded}
                        <span aria-hidden="true"> · </span>
                        {unit.billsPolicy[language]}
                      </p>

                      <ul className="mt-4 grid gap-1.5 border-t border-border-warm pt-4 text-sm text-ink sm:grid-cols-2">
                        {unit.highlights[language].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-brand" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2 text-[11px] text-ink-muted">
                        {copy.units.amenitiesNote}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-muted">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-maroon" />
                        <span>{unit.landmarks[language].join(' · ')}</span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {unit.subtitle[language]}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-2.5 border-t border-border-warm pt-4">
                      <button
                        id={unit.unitType === '2bhk' ? 'button_whatsapp_3' : 'button_whatsapp_4'}
                        data-button-name={unit.unitType === '2bhk' ? 'button_whatsapp_3' : 'button_whatsapp_4'}
                        type="button"
                        onClick={() => {
                          reportLeadEvent(
                            unit.unitType === '2bhk' ? 'button_whatsapp_3' : 'button_whatsapp_4'
                          );
                          openWhatsAppPicker({ residence: unit });
                        }}
                        className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 text-sm font-semibold text-white transition-all hover:bg-whatsapp-dark active:scale-[0.98] cursor-pointer whitespace-nowrap sm:h-11"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>{copy.units.whatsappBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openResidenceDetail(unit, false)}
                        className="inline-flex h-12 items-center justify-center rounded-lg border border-border-warm bg-ivory px-4 text-sm font-semibold text-ink transition-all hover:border-maroon/40 hover:text-maroon active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 sm:h-11"
                      >
                        {copy.units.detailsBtn}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Real Exterior -> Interior Photo Gallery */}
        <section
          id="gallery"
          className="border-t border-border-warm bg-white py-11 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-wide text-maroon">
                  {copy.gallery.eyebrow}
                </p>
                <h2 className="font-display mt-1.5 text-2xl font-bold text-ink text-balance sm:mt-2 sm:text-4xl">
                  {copy.gallery.title}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">
                  {copy.gallery.subtitle}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filter property photos"
                className="grid w-full grid-cols-4 gap-1 rounded-lg border border-border-warm bg-ivory p-1 sm:inline-flex sm:w-auto sm:items-center"
              >
                {GALLERY_FILTERS.map((key) => {
                  const isActive = galleryFilter === key;
                  return (
                    <button
                      key={key}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setGalleryFilter(key)}
                      className={`h-10 rounded-md px-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer sm:h-9 sm:px-3 ${
                        isActive
                          ? 'bg-maroon text-white'
                          : 'text-ink-muted hover:bg-sandstone/70 hover:text-ink'
                      }`}
                    >
                      {copy.gallery.filters[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-maroon sm:hidden">
              <span>{copy.gallery.swipeHint}</span>
              <ArrowIcon className="h-3.5 w-3.5" />
            </p>

            {/* Mobile: horizontal snap-scroll carousel; Desktop: 4-column grid */}
            <div className="no-scrollbar -mx-4 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-7 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {filteredGallery.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group flex w-[78vw] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-border-warm bg-white text-start transition-colors hover:border-maroon/40 active:scale-[0.99] cursor-pointer sm:w-auto"
                >
                  <div className="overflow-hidden bg-sandstone">
                    <img
                      src={photo.thumbUrl}
                      alt={photo.alt[language]}
                      width={720}
                      height={480}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 bg-white px-3.5 py-2.5">
                    <p className="text-xs font-semibold text-ink truncate">
                      {photo.caption[language]}
                    </p>
                    {photo.note && (
                      <p className="mt-0.5 text-[11px] font-medium text-ink-muted">
                        {photo.note[language]}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-3 space-y-1 text-xs text-ink-muted sm:mt-4">
              <p className="font-medium text-ink/80">
                {copy.gallery.underConstructionNote}
              </p>
              <p>{copy.gallery.exteriorNotice}</p>
            </div>
          </div>
        </section>

        {/* Direct 3-Number WhatsApp Contact Band */}
        <DirectContactSection
          language={language}
          attribution={attribution}
          onDirectWhatsAppClick={handleLineSelected}
          onCopyNumber={handleCopyNumber}
        />
      </main>

      {/* Deep Wine Burgundy 3-Column Footer with Google Maps Location in the Middle */}
      <footer className="bg-wine text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="grid gap-10 md:grid-cols-3 md:items-start md:gap-8">
            {/* Left column: Seamless white Gitco logo + short tagline */}
            <div className="max-w-xs">
              <img
                src={BRAND_LOGO_WINE_URL}
                alt={copy.brand}
                width={168}
                height={156}
                className="h-20 w-auto object-contain sm:h-24"
                loading="lazy"
                decoding="async"
              />
              <p className="mt-4 text-sm leading-relaxed text-white/85">
                {copy.footer.tagline}
              </p>
            </div>

            {/* Middle column: Location & Google Maps link */}
            <div className="md:justify-self-center">
              <h2 className="text-lg font-bold tracking-wide text-white sm:text-xl">
                {copy.footer.locationHeading}
              </h2>

              <div className="mt-5 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-white" strokeWidth={1.75} />
                  <p className="text-sm leading-snug text-white/90 sm:text-base">
                    {OFFICE_INFO.propertyArea[language]}
                  </p>
                </div>

                <a
                  href={OFFICE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/20 active:scale-[0.98]"
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>{copy.footer.openMapBtn}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" />
                </a>
              </div>
            </div>

            {/* Right column: Clean CONTACT block with Phone & Email */}
            <div className="md:justify-self-end md:min-w-[240px]">
              <h2 className="text-lg font-bold tracking-wide text-white sm:text-xl">
                {copy.footer.contactHeading}
              </h2>

              <div className="mt-5 space-y-4">
                <a
                  id="button_call_footer"
                  data-button-name="button_call_footer"
                  href={OFFICE_INFO.landlineHref}
                  onClick={() => {
                    reportLeadEvent('button_call_footer');
                    reportContactConversion();
                  }}
                  className="group flex items-start gap-3 transition-opacity hover:opacity-90"
                >
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-white" strokeWidth={1.75} />
                  <div>
                    <p className="text-xs text-white/75">
                      {copy.footer.phoneLabel}
                    </p>
                    <p
                      dir="ltr"
                      className="mt-0.5 text-base font-bold text-white tabular-nums group-hover:underline underline-offset-4 sm:text-lg"
                    >
                      {OFFICE_INFO.landline}
                    </p>
                  </div>
                </a>

                <a
                  id="button_email_footer"
                  data-button-name="button_email_footer"
                  href={`mailto:${OFFICE_INFO.email}`}
                  onClick={() => {
                    reportLeadEvent('button_email_footer');
                    reportContactConversion();
                  }}
                  className="group flex items-start gap-3 transition-opacity hover:opacity-90"
                >
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-white" strokeWidth={1.75} />
                  <div>
                    <p className="text-xs text-white/75">
                      {copy.footer.emailLabel}
                    </p>
                    <p
                      dir="ltr"
                      className="mt-0.5 break-all text-base font-bold text-white group-hover:underline underline-offset-4"
                    >
                      {OFFICE_INFO.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/12 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {copy.footer.rights}</p>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#units" className="transition-colors hover:text-white">
                {copy.nav.units}
              </a>
              <a href="#gallery" className="transition-colors hover:text-white">
                {copy.nav.gallery}
              </a>
              <a href="#contact" className="transition-colors hover:text-white">
                {copy.nav.contact}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Slim Safe-Area-Aware Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-border-warm bg-white/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-sm md:hidden">
        <button
          id="button_whatsapp_6"
          data-button-name="button_whatsapp_6"
          type="button"
          onClick={() => {
            reportLeadEvent('button_whatsapp_6');
            openWhatsAppPicker({});
          }}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp px-4 text-sm font-semibold text-white transition-all active:scale-[0.98] whitespace-nowrap"
        >
          <MessageCircle className="h-4.5 w-4.5 shrink-0" />
          <span>{copy.mobileBar.whatsapp}</span>
        </button>
        <a
          id="button_call_mobile"
          data-button-name="button_call_mobile"
          href={WHATSAPP_LINES[0].telHref}
          onClick={() => {
            reportLeadEvent('button_call_mobile');
            reportContactConversion();
          }}
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-border-warm bg-ivory px-4 text-sm font-semibold text-ink transition-all active:scale-[0.98] whitespace-nowrap shrink-0"
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span>{copy.mobileBar.call}</span>
        </a>
      </div>

      {/* Overlays */}
      <WhatsAppSelectorModal
        isOpen={waModalOpen}
        language={language}
        context={waContext}
        attribution={attribution}
        onClose={() => setWaModalOpen(false)}
        onSelectLine={handleLineSelected}
        onCopyNumber={handleCopyNumber}
      />

      <ResidenceDetailDrawer
        residence={activeResidence}
        language={language}
        initialShowPoster={drawerShowPoster}
        onClose={() => setActiveResidence(null)}
        onBookWhatsApp={(unit) => openWhatsAppPicker({ residence: unit })}
      />

      <PhotoLightbox
        photos={filteredGallery}
        activeIndex={lightboxIndex}
        language={language}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      {/* Lightweight Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 left-1/2 z-50 rounded-lg bg-ink px-4 py-2 text-xs font-medium text-white shadow-lg animate-toast-in md:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
