import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { BUSINESS_CONFIG } from "@/config/business";
import type { CmsRepository } from "./repository";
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

function getSupabaseAdminClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) {
    throw new Error(
      "Supabase credentials (NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) are required."
    );
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export class SupabaseCmsRepository implements CmsRepository {
  readonly mode = "supabase" as const;

  async getState(): Promise<CmsState> {
    const db = getSupabaseAdminClient();
    const [bizRes, svcRes, portRes, courseRes, offerRes, revRes, anaRes] =
      await Promise.all([
        db.from("business_settings").select("*").eq("id", 1).maybeSingle(),
        db.from("services").select("*").order("sort_order", { ascending: true }),
        db
          .from("portfolio_items")
          .select("*")
          .order("sort_order", { ascending: true }),
        db
          .from("academy_courses")
          .select("*")
          .order("sort_order", { ascending: true }),
        db.from("offers").select("*").order("created_at", { ascending: false }),
        db
          .from("testimonials")
          .select("*")
          .order("created_at", { ascending: false }),
        db
          .from("analytics_events")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(500),
      ]);

    const b = bizRes.data;
    const business: CmsBusinessSettings = b
      ? {
          brandName: b.brand_name,
          tagline: b.tagline,
          locationShort: b.location_short,
          locationFull: b.location_full,
          phoneDisplay: b.phone_display,
          phoneE164: b.phone_e164,
          phoneVerified: Boolean(b.phone_verified),
          whatsappE164: b.whatsapp_e164,
          streetAddress: b.street_address,
          openingHours: b.opening_hours,
          googleMapsUrl: b.google_maps_url,
          googleReviewUrl: b.google_review_url,
          instagramUrl: b.instagram_url,
          founderName: b.founder_name,
          founderBio: b.founder_bio,
          brandPhilosophy: b.brand_philosophy,
        }
      : {
          brandName: BUSINESS_CONFIG.brandName,
          tagline: BUSINESS_CONFIG.tagline,
          locationShort: BUSINESS_CONFIG.locationShort,
          locationFull: BUSINESS_CONFIG.locationFull,
          phoneDisplay: BUSINESS_CONFIG.phone.display,
          phoneE164: BUSINESS_CONFIG.phone.e164,
          phoneVerified: false,
          whatsappE164: null,
          streetAddress: null,
          openingHours: null,
          googleMapsUrl: null,
          googleReviewUrl: null,
          instagramUrl: null,
          founderName: null,
          founderBio: null,
          brandPhilosophy: null,
        };

    return {
      business,
      services: (svcRes.data || []).map((s) => ({
        id: s.id,
        category: s.category,
        subcategory: s.subcategory,
        name: s.name,
        description: s.description,
        priceDisplay: s.price_display,
        durationDisplay: s.duration_display,
        sortOrder: s.sort_order,
        isPublished: Boolean(s.is_published),
      })),
      portfolio: (portRes.data || []).map((p) => ({
        id: p.id,
        category: p.category,
        title: p.title,
        caption: p.caption,
        imageUrl: p.image_url,
        originalMasterPath: p.original_master_path,
        beforeImageUrl: p.before_image_url,
        sortOrder: p.sort_order,
        isPublished: Boolean(p.is_published),
        createdAt: p.created_at,
      })),
      courses: (courseRes.data || []).map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description,
        duration: c.duration,
        feeDisplay: c.fee_display,
        sortOrder: c.sort_order,
        isPublished: Boolean(c.is_published),
      })),
      offers: (offerRes.data || []).map((o) => ({
        id: o.id,
        title: o.title,
        description: o.description,
        category: o.category,
        validFrom: o.valid_from,
        validUntil: o.valid_until,
        isPublished: Boolean(o.is_published),
      })),
      testimonials: (revRes.data || []).map((t) => ({
        id: t.id,
        clientName: t.client_name,
        serviceCategory: t.service_category,
        quote: t.quote,
        rating: t.rating,
        source: t.source,
        isPublished: Boolean(t.is_published),
        createdAt: t.created_at,
      })),
      analytics: (anaRes.data || []).map((a) => ({
        id: String(a.id),
        eventType: a.event_type,
        pagePath: a.page_path,
        createdAt: a.created_at,
      })),
    };
  }

  async updateBusiness(
    patch: Partial<CmsBusinessSettings>
  ): Promise<CmsBusinessSettings> {
    const db = getSupabaseAdminClient();
    await db
      .from("business_settings")
      .upsert({
        id: 1,
        ...(patch.phoneDisplay !== undefined
          ? { phone_display: patch.phoneDisplay }
          : {}),
        ...(patch.phoneE164 !== undefined
          ? { phone_e164: patch.phoneE164 }
          : {}),
        ...(patch.phoneVerified !== undefined
          ? { phone_verified: patch.phoneVerified }
          : {}),
        ...(patch.whatsappE164 !== undefined
          ? { whatsapp_e164: patch.whatsappE164 }
          : {}),
        ...(patch.streetAddress !== undefined
          ? { street_address: patch.streetAddress }
          : {}),
        ...(patch.openingHours !== undefined
          ? { opening_hours: patch.openingHours }
          : {}),
        ...(patch.googleMapsUrl !== undefined
          ? { google_maps_url: patch.googleMapsUrl }
          : {}),
        ...(patch.googleReviewUrl !== undefined
          ? { google_review_url: patch.googleReviewUrl }
          : {}),
        ...(patch.instagramUrl !== undefined
          ? { instagram_url: patch.instagramUrl }
          : {}),
        ...(patch.founderBio !== undefined
          ? { founder_bio: patch.founderBio }
          : {}),
        ...(patch.brandPhilosophy !== undefined
          ? { brand_philosophy: patch.brandPhilosophy }
          : {}),
        updated_at: new Date().toISOString(),
      });
    return (await this.getState()).business;
  }

  async upsertService(
    input: Omit<CmsServiceItem, "id"> & { id?: string }
  ): Promise<CmsServiceItem[]> {
    const db = getSupabaseAdminClient();
    await db.from("services").upsert({
      ...(input.id ? { id: input.id } : {}),
      category: input.category,
      subcategory: input.subcategory,
      name: input.name,
      description: input.description,
      price_display: input.priceDisplay,
      duration_display: input.durationDisplay,
      sort_order: input.sortOrder,
      is_published: input.isPublished,
    });
    return (await this.getState()).services;
  }

  async deleteService(id: string): Promise<CmsServiceItem[]> {
    const db = getSupabaseAdminClient();
    await db.from("services").delete().eq("id", id);
    return (await this.getState()).services;
  }

  async addPortfolio(
    input: Omit<CmsPortfolioItem, "id" | "createdAt" | "sortOrder">
  ): Promise<CmsPortfolioItem[]> {
    const db = getSupabaseAdminClient();
    const state = await this.getState();
    await db.from("portfolio_items").insert({
      category: input.category,
      title: input.title,
      caption: input.caption,
      image_url: input.imageUrl,
      original_master_path: input.originalMasterPath,
      before_image_url: input.beforeImageUrl,
      sort_order: state.portfolio.length,
      is_published: input.isPublished,
    });
    return (await this.getState()).portfolio;
  }

  async updatePortfolio(
    id: string,
    patch: Partial<CmsPortfolioItem>
  ): Promise<CmsPortfolioItem[]> {
    const db = getSupabaseAdminClient();
    await db
      .from("portfolio_items")
      .update({
        ...(patch.title !== undefined ? { title: patch.title } : {}),
        ...(patch.category !== undefined ? { category: patch.category } : {}),
        ...(patch.isPublished !== undefined
          ? { is_published: patch.isPublished }
          : {}),
        ...(patch.sortOrder !== undefined
          ? { sort_order: patch.sortOrder }
          : {}),
      })
      .eq("id", id);
    return (await this.getState()).portfolio;
  }

  async reorderPortfolio(
    id: string,
    direction: "up" | "down"
  ): Promise<CmsPortfolioItem[]> {
    const db = getSupabaseAdminClient();
    const items = (await this.getState()).portfolio;
    const idx = items.findIndex((i) => i.id === id);
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (idx === -1 || swapIdx < 0 || swapIdx >= items.length) return items;
    const a = items[idx];
    const b = items[swapIdx];
    await Promise.all([
      db.from("portfolio_items").update({ sort_order: b.sortOrder }).eq("id", a.id),
      db.from("portfolio_items").update({ sort_order: a.sortOrder }).eq("id", b.id),
    ]);
    return (await this.getState()).portfolio;
  }

  async deletePortfolio(id: string): Promise<CmsPortfolioItem[]> {
    const db = getSupabaseAdminClient();
    await db.from("portfolio_items").delete().eq("id", id);
    return (await this.getState()).portfolio;
  }

  async upsertCourse(
    input: Omit<CmsAcademyCourse, "id"> & { id?: string }
  ): Promise<CmsAcademyCourse[]> {
    const db = getSupabaseAdminClient();
    await db.from("academy_courses").upsert({
      ...(input.id ? { id: input.id } : {}),
      title: input.title,
      description: input.description,
      duration: input.duration,
      fee_display: input.feeDisplay,
      sort_order: input.sortOrder,
      is_published: input.isPublished,
    });
    return (await this.getState()).courses;
  }

  async deleteCourse(id: string): Promise<CmsAcademyCourse[]> {
    const db = getSupabaseAdminClient();
    await db.from("academy_courses").delete().eq("id", id);
    return (await this.getState()).courses;
  }

  async upsertOffer(
    input: Omit<CmsOfferItem, "id"> & { id?: string }
  ): Promise<CmsOfferItem[]> {
    const db = getSupabaseAdminClient();
    await db.from("offers").upsert({
      ...(input.id ? { id: input.id } : {}),
      title: input.title,
      description: input.description,
      category: input.category,
      valid_from: input.validFrom,
      valid_until: input.validUntil,
      is_published: input.isPublished,
    });
    return (await this.getState()).offers;
  }

  async deleteOffer(id: string): Promise<CmsOfferItem[]> {
    const db = getSupabaseAdminClient();
    await db.from("offers").delete().eq("id", id);
    return (await this.getState()).offers;
  }

  async upsertTestimonial(
    input: Omit<CmsTestimonialItem, "id" | "createdAt"> & { id?: string }
  ): Promise<CmsTestimonialItem[]> {
    const db = getSupabaseAdminClient();
    await db.from("testimonials").upsert({
      ...(input.id ? { id: input.id } : {}),
      client_name: input.clientName,
      service_category: input.serviceCategory,
      quote: input.quote,
      rating: input.rating,
      source: input.source,
      is_published: input.isPublished,
    });
    return (await this.getState()).testimonials;
  }

  async deleteTestimonial(id: string): Promise<CmsTestimonialItem[]> {
    const db = getSupabaseAdminClient();
    await db.from("testimonials").delete().eq("id", id);
    return (await this.getState()).testimonials;
  }

  async recordAnalytics(
    eventType: AnalyticsEventType,
    pagePath: string
  ): Promise<void> {
    const db = getSupabaseAdminClient();
    await db.from("analytics_events").insert({
      event_type: eventType,
      page_path: pagePath,
    });
  }
}
