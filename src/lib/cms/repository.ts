import type {
  AnalyticsEventType,
  CmsAcademyCourse,
  CmsBusinessSettings,
  CmsOfferItem,
  CmsPortfolioItem,
  CmsServiceItem,
  CmsState,
  CmsTestimonialItem,
} from "./types";

export interface CmsRepository {
  readonly mode: "local" | "supabase";
  getState(): Promise<CmsState>;
  updateBusiness(patch: Partial<CmsBusinessSettings>): Promise<CmsBusinessSettings>;
  upsertService(
    input: Omit<CmsServiceItem, "id"> & { id?: string }
  ): Promise<CmsServiceItem[]>;
  deleteService(id: string): Promise<CmsServiceItem[]>;
  addPortfolio(
    input: Omit<CmsPortfolioItem, "id" | "createdAt" | "sortOrder">
  ): Promise<CmsPortfolioItem[]>;
  updatePortfolio(
    id: string,
    patch: Partial<CmsPortfolioItem>
  ): Promise<CmsPortfolioItem[]>;
  reorderPortfolio(
    id: string,
    direction: "up" | "down"
  ): Promise<CmsPortfolioItem[]>;
  deletePortfolio(id: string): Promise<CmsPortfolioItem[]>;
  upsertCourse(
    input: Omit<CmsAcademyCourse, "id"> & { id?: string }
  ): Promise<CmsAcademyCourse[]>;
  deleteCourse(id: string): Promise<CmsAcademyCourse[]>;
  upsertOffer(
    input: Omit<CmsOfferItem, "id"> & { id?: string }
  ): Promise<CmsOfferItem[]>;
  deleteOffer(id: string): Promise<CmsOfferItem[]>;
  upsertTestimonial(
    input: Omit<CmsTestimonialItem, "id" | "createdAt"> & { id?: string }
  ): Promise<CmsTestimonialItem[]>;
  deleteTestimonial(id: string): Promise<CmsTestimonialItem[]>;
  recordAnalytics(eventType: AnalyticsEventType, pagePath: string): Promise<void>;
}
