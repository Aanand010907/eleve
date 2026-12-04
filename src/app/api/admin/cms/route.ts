import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth/session";
import {
  addPortfolioItem,
  deleteAcademyCourse,
  deleteOfferItem,
  deletePortfolioItem,
  deleteServiceItem,
  deleteTestimonialItem,
  getCmsState,
  reorderPortfolioItem,
  updateBusinessSettings,
  updatePortfolioItem,
  upsertAcademyCourse,
  upsertOfferItem,
  upsertServiceItem,
  upsertTestimonialItem,
} from "@/lib/cms/store";
import { isSameOriginRequest, sanitizeHttpUrl } from "@/lib/security/validate";

const PUBLIC_REVALIDATE_PATHS = [
  "/",
  "/hair",
  "/skin",
  "/makeup",
  "/nails",
  "/bridal",
  "/collections",
  "/academy",
  "/our-work",
  "/about",
  "/reviews",
  "/offers",
  "/contact",
];

function revalidatePublicRoutes() {
  for (const p of PUBLIC_REVALIDATE_PATHS) {
    revalidatePath(p);
  }
}

async function requireAuth() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function GET() {
  const denied = await requireAuth();
  if (denied) return denied;

  const state = await getCmsState();
  return NextResponse.json(state);
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const denied = await requireAuth();
  if (denied) return denied;

  try {
    const body = (await request.json()) as {
      action: string;
      payload: Record<string, unknown>;
    };

    switch (body.action) {
      case "updateBusiness": {
        const p = body.payload;
        const safePatch = {
          ...p,
          ...(p.googleMapsUrl !== undefined
            ? { googleMapsUrl: sanitizeHttpUrl(p.googleMapsUrl) }
            : {}),
          ...(p.googleReviewUrl !== undefined
            ? { googleReviewUrl: sanitizeHttpUrl(p.googleReviewUrl) }
            : {}),
          ...(p.instagramUrl !== undefined
            ? { instagramUrl: sanitizeHttpUrl(p.instagramUrl) }
            : {}),
        };
        const business = await updateBusinessSettings(safePatch);
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, business });
      }
      case "upsertService": {
        const services = await upsertServiceItem(
          body.payload as Parameters<typeof upsertServiceItem>[0]
        );
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, services });
      }
      case "deleteService": {
        const services = await deleteServiceItem(String(body.payload.id || ""));
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, services });
      }
      case "addPortfolio": {
        const portfolio = await addPortfolioItem(
          body.payload as Parameters<typeof addPortfolioItem>[0]
        );
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, portfolio });
      }
      case "updatePortfolio": {
        const portfolio = await updatePortfolioItem(
          String(body.payload.id || ""),
          body.payload
        );
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, portfolio });
      }
      case "reorderPortfolio": {
        const portfolio = await reorderPortfolioItem(
          String(body.payload.id || ""),
          body.payload.direction === "up" ? "up" : "down"
        );
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, portfolio });
      }
      case "deletePortfolio": {
        const portfolio = await deletePortfolioItem(
          String(body.payload.id || "")
        );
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, portfolio });
      }
      case "upsertCourse": {
        const courses = await upsertAcademyCourse(
          body.payload as Parameters<typeof upsertAcademyCourse>[0]
        );
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, courses });
      }
      case "deleteCourse": {
        const courses = await deleteAcademyCourse(String(body.payload.id || ""));
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, courses });
      }
      case "upsertOffer": {
        const offers = await upsertOfferItem(
          body.payload as Parameters<typeof upsertOfferItem>[0]
        );
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, offers });
      }
      case "deleteOffer": {
        const offers = await deleteOfferItem(String(body.payload.id || ""));
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, offers });
      }
      case "upsertTestimonial": {
        const testimonials = await upsertTestimonialItem(
          body.payload as Parameters<typeof upsertTestimonialItem>[0]
        );
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, testimonials });
      }
      case "deleteTestimonial": {
        const testimonials = await deleteTestimonialItem(
          String(body.payload.id || "")
        );
        revalidatePublicRoutes();
        return NextResponse.json({ ok: true, testimonials });
      }
      default:
        return NextResponse.json({ error: "Unknown action" }, { status: 400 });
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to process CMS update" },
      { status: 400 }
    );
  }
}
