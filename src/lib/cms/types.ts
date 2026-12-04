export type ServiceCategorySlug =
  | "hair"
  | "skin"
  | "makeup"
  | "nails"
  | "bridal";

export type PortfolioCategorySlug =
  | "hair"
  | "skin"
  | "makeup"
  | "bridal"
  | "nails"
  | "academy";

export type AnalyticsEventType =
  | "tel_click"
  | "whatsapp_click"
  | "directions_click"
  | "service_view"
  | "bridal_enquiry"
  | "academy_enquiry"
  | "portfolio_view";

export interface CmsBusinessSettings {
  brandName: string;
  tagline: string;
  locationShort: string;
  locationFull: string;
  phoneDisplay: string;
  phoneE164: string;
  phoneVerified: boolean;
  whatsappE164: string | null;
  streetAddress: string | null;
  openingHours: string | null;
  googleMapsUrl: string | null;
  googleReviewUrl: string | null;
  instagramUrl: string | null;
  founderName: string | null;
  founderBio: string | null;
  brandPhilosophy: string | null;
}

export interface CmsServiceItem {
  id: string;
  category: ServiceCategorySlug;
  subcategory: string;
  name: string;
  description: string | null;
  priceDisplay: string | null;
  durationDisplay: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface CmsPortfolioItem {
  id: string;
  category: PortfolioCategorySlug;
  title: string;
  caption: string | null;
  imageUrl: string;
  originalMasterPath: string | null;
  beforeImageUrl: string | null;
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
}

export interface CmsAcademyCourse {
  id: string;
  title: string;
  description: string;
  duration: string | null;
  feeDisplay: string | null;
  sortOrder: number;
  isPublished: boolean;
}

export interface CmsOfferItem {
  id: string;
  title: string;
  description: string;
  category: string | null;
  validFrom: string | null;
  validUntil: string | null;
  isPublished: boolean;
}

export interface CmsTestimonialItem {
  id: string;
  clientName: string;
  serviceCategory: string | null;
  quote: string;
  rating: number | null;
  source: string;
  isPublished: boolean;
  createdAt: string;
}

export interface CmsAnalyticsEvent {
  id: string;
  eventType: AnalyticsEventType;
  pagePath: string;
  createdAt: string;
}

export interface CmsState {
  business: CmsBusinessSettings;
  services: CmsServiceItem[];
  portfolio: CmsPortfolioItem[];
  courses: CmsAcademyCourse[];
  offers: CmsOfferItem[];
  testimonials: CmsTestimonialItem[];
  analytics: CmsAnalyticsEvent[];
}
