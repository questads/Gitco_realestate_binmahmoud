export type Language = 'en' | 'ar';

export type UnitCategory = 'all' | '2bhk' | '3bhk';

export type SpecificUnitType = '2bhk' | '3bhk';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface WhatsAppLine {
  id: string;
  orderNumber: number;
  displayNumber: string;
  waNumber: string;
  telHref: string;
  label: LocalizedText;
  focus: LocalizedText;
  onPosters: LocalizedText;
}

export interface GalleryPhoto {
  id: string;
  category: 'exterior' | 'interior' | 'amenities';
  thumbUrl: string;
  fullUrl: string;
  caption: LocalizedText;
  alt: LocalizedText;
  note?: LocalizedText;
}

export interface Residence {
  id: string;
  unitType: SpecificUnitType;
  title: LocalizedText;
  district: LocalizedText;
  subtitle: LocalizedText;
  monthlyRentQar: number;
  maintenanceIncluded: boolean;
  billsPolicy: LocalizedText;
  furnishedStatus: LocalizedText;
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
  highlights: {
    en: string[];
    ar: string[];
  };
  landmarks: {
    en: string[];
    ar: string[];
  };
  description: LocalizedText;
  imageUrl: string;
  imageAlt: LocalizedText;
  posterUrl: string;
  posterNumbers: string[];
  availableImmediately: boolean;
}

export interface AttributionContext {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  gclid: string;
  landingUnit: UnitCategory;
  capturedAt: string;
}

export interface WhatsAppClickRecord {
  id: string;
  selectedNumber: string;
  residenceTitle: string;
  unitType: string;
  language: Language;
  utmCampaign: string;
  clickedAt: string;
}

export interface WhatsAppContext {
  residence?: Residence;
  unitType?: SpecificUnitType;
  customNote?: string;
}
