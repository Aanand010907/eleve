import { NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  createSessionToken,
  verifyAdminCredentials,
} from "@/lib/auth/session";

const failedAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 8;
const WINDOW_MS = 10 * 60 * 1000;

function getClientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

export async function POST(request: Request) {
  const clientKey = getClientKey(request);
  const now = Date.now();
  const record = failedAttempts.get(clientKey);

  if (record && record.resetAt > now && record.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      { error: "Too many login attempts. Please wait a few minutes." },
      { status: 429 }
    );
  }

  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = (body.email || "").trim();
    const password = body.password || "";

    const result = verifyAdminCredentials(email, password);
    if (!result.valid) {
      const nextCount = record && record.resetAt > now ? record.count + 1 : 1;
      failedAttempts.set(clientKey, {
        count: nextCount,
        resetAt: now + WINDOW_MS,
      });
      return NextResponse.json(
        { error: result.reason || "Unauthorized" },
        { status: 401 }
      );
    }

    failedAttempts.delete(clientKey);
    const token = createSessionToken(email);
    const response = NextResponse.json({ ok: true });

    const isHttps =
      request.url.startsWith("https://") ||
      request.headers.get("x-forwarded-proto") === "https";

    response.cookies.set(ADMIN_SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
