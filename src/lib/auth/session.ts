import crypto from "node:crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "eleve_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

// Ephemeral fallback secret for local dev when ELEVE_SESSION_SECRET is not set
const RUNTIME_FALLBACK_SECRET = crypto.randomBytes(32).toString("hex");

// Server-side revoked token JTIs (invalidates logged-out tokens immediately)
const revokedTokenIds = new Set<string>();

function getSessionSecret(): string {
  const configured = process.env.ELEVE_SESSION_SECRET?.trim();
  if (configured && configured.length >= 32) {
    return configured;
  }
  if (
    process.env.NODE_ENV === "production" &&
    process.env.ELEVE_ALLOW_LOCAL_CMS !== "true"
  ) {
    // Still avoid crashing build-time analysis; runtime checks enforce configured password
  }
  return configured || RUNTIME_FALLBACK_SECRET;
}

function getExpectedAdminCredentials(): {
  email: string;
  password: string;
  configured: boolean;
} {
  const email =
    process.env.ELEVE_ADMIN_EMAIL?.trim() || "owner@eleve-bhuj.local";
  const password = process.env.ELEVE_ADMIN_PASSWORD?.trim() || "";
  return {
    email,
    password,
    configured: password.length >= 8,
  };
}

export function isLocalDevFallbackAllowed(): boolean {
  return (
    process.env.NODE_ENV !== "production" ||
    process.env.ELEVE_ALLOW_LOCAL_CMS === "true"
  );
}

export function verifyAdminCredentials(
  emailInput: string,
  passwordInput: string
): { valid: boolean; reason?: string } {
  const { email, password, configured } = getExpectedAdminCredentials();

  const effectivePassword = configured
    ? password
    : isLocalDevFallbackAllowed()
      ? "eleve-owner-local"
      : "";

  if (!effectivePassword) {
    return {
      valid: false,
      reason: "Admin credentials are not configured on this server.",
    };
  }

  const emailMatch =
    emailInput.trim().toLowerCase() === email.toLowerCase();

  const a = Buffer.from(passwordInput);
  const b = Buffer.from(effectivePassword);
  const passwordMatch =
    a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!emailMatch || !passwordMatch) {
    return { valid: false, reason: "Invalid email or password." };
  }

  return { valid: true };
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(email: string): string {
  const payload = {
    jti: crypto.randomUUID(),
    sub: email,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function revokeSessionToken(token: string | undefined): void {
  if (!token) return;
  const parts = token.split(".");
  if (parts.length !== 2) return;
  try {
    const decoded = JSON.parse(
      Buffer.from(parts[0], "base64url").toString("utf8")
    ) as { jti?: string };
    if (decoded.jti) {
      revokedTokenIds.add(decoded.jti);
    }
  } catch {
    // ignore malformed token
  }
}

export function verifySessionToken(token: string | undefined): {
  valid: boolean;
  email?: string;
} {
  if (!token) return { valid: false };
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };
  const [payloadB64, sig] = parts;
  const expectedSig = signPayload(payloadB64);

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return { valid: false };
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { jti?: string; sub?: string; exp?: number };
    if (decoded.jti && revokedTokenIds.has(decoded.jti)) {
      return { valid: false };
    }
    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
      return { valid: false };
    }
    return { valid: true, email: decoded.sub };
  } catch {
    return { valid: false };
  }
}

export async function getAdminSession(): Promise<{
  authenticated: boolean;
  email?: string;
}> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const verified = verifySessionToken(token);
  return {
    authenticated: verified.valid,
    email: verified.email,
  };
}
