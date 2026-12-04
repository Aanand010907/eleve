import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { BUSINESS_CONFIG } from "@/config/business";
import type { CmsRepository } from "./repository";
import { SupabaseCmsRepository } from "./supabase-repository";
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

const DATA_DIR = path.resolve(process.cwd(), "data");
const CMS_FILE = path.join(DATA_DIR, "eleve-cms.json");
const TMP_CMS_FILE = path.join(os.tmpdir(), "eleve-cms.json");

function createInitialCmsState(): CmsState {
  return {
    business: {
      brandName: BUSINESS_CONFIG.brandName,
      tagline: BUSINESS_CONFIG.tagline,
      locationShort: BUSINESS_CONFIG.locationShort,
      locationFull: BUSINESS_CONFIG.locationFull,
      phoneDisplay: BUSINESS_CONFIG.phone.display,
      phoneE164: BUSINESS_CONFIG.phone.e164,
      phoneVerified: !BUSINESS_CONFIG.phone.pendingVerification,
      whatsappE164: null,
      streetAddress: null,
      openingHours: null,
      googleMapsUrl: null,
      googleReviewUrl: null,
      instagramUrl: null,
      founderName: null,
      founderBio:
        "While ÉLEVÉ has recently opened its doors in Bhuj, Gujarat, its founder brings over seven years of dedicated professional experience across hair, skin, makeup, and nail artistry.",
      brandPhilosophy:
        "A Little Luxury. A Lot of Beauty. Every appointment is approached with unhurried care, refined technique, and respect for each client's natural features.",
    },
    services: [],
    portfolio: [],
    courses: [],
    offers: [],
    testimonials: [],
    analytics: [],
  };
}

let writeQueue: Promise<void> = Promise.resolve();

async function readJsonIfExists(filePath: string): Promise<CmsState | null> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    return JSON.parse(raw) as CmsState;
  } catch {
    return null;
  }
}

async function writeCmsState(state: CmsState): Promise<void> {
  const payload = JSON.stringify(state, null, 2);
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(CMS_FILE, payload, "utf8");
  } catch {
    // Serverless environments (e.g. Vercel /var/task) have a read-only working dir; fall back to /tmp.
    await fs.writeFile(TMP_CMS_FILE, payload, "utf8");
  }
}

class LocalCmsRepository implements CmsRepository {
  readonly mode = "local" as const;

  async getState(): Promise<CmsState> {
    return (
      (await readJsonIfExists(CMS_FILE)) ??
      (await readJsonIfExists(TMP_CMS_FILE)) ??
      createInitialCmsState()
    );
  }

  private async mutate(updater: (state: CmsState) => CmsState): Promise<CmsState> {
    let updatedState!: CmsState;
    writeQueue = writeQueue.then(async () => {
      const current = await this.getState();
      updatedState = updater(current);
      await writeCmsState(updatedState);
    });
    await writeQueue;
    return updatedState;
  }

  async updateBusiness(
    patch: Partial<CmsBusinessSettings>
  ): Promise<CmsBusinessSettings> {
    const next = await this.mutate((state) => ({
      ...state,
      business: { ...state.business, ...patch },
    }));
    return next.business;
  }

  async upsertService(
    input: Omit<CmsServiceItem, "id"> & { id?: string }
  ): Promise<CmsServiceItem[]> {
    const id = input.id || crypto.randomUUID();
    const next = await this.mutate((state) => {
      const exists = state.services.some((s) => s.id === id);
      const services = exists
        ? state.services.map((s) => (s.id === id ? { ...input, id } : s))
        : [...state.services, { ...input, id }];
      return {
        ...state,
        services: services.sort((a, b) => a.sortOrder - b.sortOrder),
      };
    });
    return next.services;
  }

  async deleteService(id: string): Promise<CmsServiceItem[]> {
    const next = await this.mutate((state) => ({
      ...state,
      services: state.services.filter((s) => s.id !== id),
    }));
    return next.services;
  }

  async addPortfolio(
    input: Omit<CmsPortfolioItem, "id" | "createdAt" | "sortOrder">
  ): Promise<CmsPortfolioItem[]> {
    const next = await this.mutate((state) => {
      const item: CmsPortfolioItem = {
        ...input,
        id: crypto.randomUUID(),
        sortOrder: state.portfolio.length,
        createdAt: new Date().toISOString(),
      };
      return { ...state, portfolio: [...state.portfolio, item] };
    });
    return next.portfolio;
  }

  async updatePortfolio(
    id: string,
    patch: Partial<CmsPortfolioItem>
  ): Promise<CmsPortfolioItem[]> {
    const next = await this.mutate((state) => ({
      ...state,
      portfolio: state.portfolio
        .map((item) => (item.id === id ? { ...item, ...patch } : item))
        .sort((a, b) => a.sortOrder - b.sortOrder),
    }));
    return next.portfolio;
  }

  async reorderPortfolio(
    id: string,
    direction: "up" | "down"
  ): Promise<CmsPortfolioItem[]> {
    const next = await this.mutate((state) => {
      const sorted = [...state.portfolio].sort(
        (a, b) => a.sortOrder - b.sortOrder
      );
      const idx = sorted.findIndex((i) => i.id === id);
      if (idx === -1) return state;
      const swapIdx = direction === "up" ? idx - 1 : idx + 1;
      if (swapIdx < 0 || swapIdx >= sorted.length) return state;

      const copy = [...sorted];
      const [moved] = copy.splice(idx, 1);
      copy.splice(swapIdx, 0, moved);
      return {
        ...state,
        portfolio: copy.map((item, i) => ({ ...item, sortOrder: i })),
      };
    });
    return next.portfolio;
  }

  async deletePortfolio(id: string): Promise<CmsPortfolioItem[]> {
    const next = await this.mutate((state) => ({
      ...state,
      portfolio: state.portfolio.filter((item) => item.id !== id),
    }));
    return next.portfolio;
  }

  async upsertCourse(
    input: Omit<CmsAcademyCourse, "id"> & { id?: string }
  ): Promise<CmsAcademyCourse[]> {
    const id = input.id || crypto.randomUUID();
    const next = await this.mutate((state) => {
      const exists = state.courses.some((c) => c.id === id);
      const courses = exists
        ? state.courses.map((c) => (c.id === id ? { ...input, id } : c))
        : [...state.courses, { ...input, id }];
      return {
        ...state,
        courses: courses.sort((a, b) => a.sortOrder - b.sortOrder),
      };
    });
    return next.courses;
  }

  async deleteCourse(id: string): Promise<CmsAcademyCourse[]> {
    const next = await this.mutate((state) => ({
      ...state,
      courses: state.courses.filter((c) => c.id !== id),
    }));
    return next.courses;
  }

  async upsertOffer(
    input: Omit<CmsOfferItem, "id"> & { id?: string }
  ): Promise<CmsOfferItem[]> {
    const id = input.id || crypto.randomUUID();
    const next = await this.mutate((state) => {
      const exists = state.offers.some((o) => o.id === id);
      const offers = exists
        ? state.offers.map((o) => (o.id === id ? { ...input, id } : o))
        : [...state.offers, { ...input, id }];
      return { ...state, offers };
    });
    return next.offers;
  }

  async deleteOffer(id: string): Promise<CmsOfferItem[]> {
    const next = await this.mutate((state) => ({
      ...state,
      offers: state.offers.filter((o) => o.id !== id),
    }));
    return next.offers;
  }

  async upsertTestimonial(
    input: Omit<CmsTestimonialItem, "id" | "createdAt"> & { id?: string }
  ): Promise<CmsTestimonialItem[]> {
    const id = input.id || crypto.randomUUID();
    const next = await this.mutate((state) => {
      const exists = state.testimonials.some((t) => t.id === id);
      const testimonials = exists
        ? state.testimonials.map((t) =>
          t.id === id ? { ...t, ...input, id } : t
        )
        : [
          ...state.testimonials,
          { ...input, id, createdAt: new Date().toISOString() },
        ];
      return { ...state, testimonials };
    });
    return next.testimonials;
  }

  async deleteTestimonial(id: string): Promise<CmsTestimonialItem[]> {
    const next = await this.mutate((state) => ({
      ...state,
      testimonials: state.testimonials.filter((t) => t.id !== id),
    }));
    return next.testimonials;
  }

  async recordAnalytics(
    eventType: AnalyticsEventType,
    pagePath: string
  ): Promise<void> {
    await this.mutate((state) => ({
      ...state,
      analytics: [
        ...state.analytics.slice(-999),
        {
          id: crypto.randomUUID(),
          eventType,
          pagePath: pagePath.slice(0, 120),
          createdAt: new Date().toISOString(),
        },
      ],
    }));
  }
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

const localRepo = new LocalCmsRepository();
const supabaseRepo = new SupabaseCmsRepository();

export function getCmsRepository(): CmsRepository {
  const explicit = process.env.ELEVE_CMS_BACKEND?.trim().toLowerCase();
  if (explicit === "supabase" || (explicit !== "local" && isSupabaseConfigured())) {
    return supabaseRepo;
  }
  return localRepo;
}

export const getCmsState = () => getCmsRepository().getState();
export const updateBusinessSettings = (patch: Partial<CmsBusinessSettings>) =>
  getCmsRepository().updateBusiness(patch);
export const upsertServiceItem = (
  input: Omit<CmsServiceItem, "id"> & { id?: string }
) => getCmsRepository().upsertService(input);
export const deleteServiceItem = (id: string) =>
  getCmsRepository().deleteService(id);
export const addPortfolioItem = (
  input: Omit<CmsPortfolioItem, "id" | "createdAt" | "sortOrder">
) => getCmsRepository().addPortfolio(input);
export const updatePortfolioItem = (
  id: string,
  patch: Partial<CmsPortfolioItem>
) => getCmsRepository().updatePortfolio(id, patch);
export const reorderPortfolioItem = (id: string, direction: "up" | "down") =>
  getCmsRepository().reorderPortfolio(id, direction);
export const deletePortfolioItem = (id: string) =>
  getCmsRepository().deletePortfolio(id);
export const upsertAcademyCourse = (
  input: Omit<CmsAcademyCourse, "id"> & { id?: string }
) => getCmsRepository().upsertCourse(input);
export const deleteAcademyCourse = (id: string) =>
  getCmsRepository().deleteCourse(id);
export const upsertOfferItem = (
  input: Omit<CmsOfferItem, "id"> & { id?: string }
) => getCmsRepository().upsertOffer(input);
export const deleteOfferItem = (id: string) =>
  getCmsRepository().deleteOffer(id);
export const upsertTestimonialItem = (
  input: Omit<CmsTestimonialItem, "id" | "createdAt"> & { id?: string }
) => getCmsRepository().upsertTestimonial(input);
export const deleteTestimonialItem = (id: string) =>
  getCmsRepository().deleteTestimonial(id);
export const recordAnalyticsEvent = (
  eventType: AnalyticsEventType,
  pagePath: string
) => getCmsRepository().recordAnalytics(eventType, pagePath);
