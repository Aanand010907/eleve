import { NextResponse } from "next/server";
import { recordAnalyticsEvent } from "@/lib/cms/store";
import type { AnalyticsEventType } from "@/lib/cms/types";

const ALLOWED_EVENTS = new Set<AnalyticsEventType>([
  "tel_click",
  "whatsapp_click",
  "directions_click",
  "service_view",
  "bridal_enquiry",
  "academy_enquiry",
  "portfolio_view",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      eventType?: string;
      pagePath?: string;
    };

    if (!body.eventType || !ALLOWED_EVENTS.has(body.eventType as AnalyticsEventType)) {
      return NextResponse.json({ error: "Invalid event type" }, { status: 400 });
    }

    const safePath =
      typeof body.pagePath === "string" && body.pagePath.startsWith("/")
        ? body.pagePath.slice(0, 120)
        : "/";

    await recordAnalyticsEvent(body.eventType as AnalyticsEventType, safePath);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Malformed request" }, { status: 400 });
  }
}
