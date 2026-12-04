export interface BusinessConfig {
  readonly brandName: string;
  readonly tagline: string;
  readonly locationShort: string;
  readonly locationFull: string;
  readonly announcementText: string;
  readonly founderExperienceYears: string;
  readonly phone: {
    readonly display: string;
    readonly e164: string;
    readonly pendingVerification: boolean;
  };
  readonly categories: readonly string[];
}

const DEFAULT_PHONE_DISPLAY = "+91 84908 18143";
const DEFAULT_PHONE_E164 = "+918490818143";

function sanitizePhoneE164(raw: string): string {
  const cleaned = raw.replace(/[^\d+]/g, "");
  return cleaned.length > 0 ? cleaned : DEFAULT_PHONE_E164;
}

const phoneDisplay =
  process.env.NEXT_PUBLIC_SALON_PHONE_DISPLAY?.trim() || DEFAULT_PHONE_DISPLAY;
const phoneE164 = sanitizePhoneE164(
  process.env.NEXT_PUBLIC_SALON_PHONE_E164?.trim() || DEFAULT_PHONE_E164
);

export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: "ÉLEVÉ",
  tagline: "A Little Luxury. A Lot of Beauty.",
  locationShort: "Bhuj, Gujarat",
  locationFull: "Bhuj, Gujarat, India",
  announcementText: "DISCOVER BHUJ'S NEW BEAUTY DESTINATION.",
  founderExperienceYears: "7+",
  phone: {
    display: phoneDisplay,
    e164: phoneE164,
    pendingVerification: true,
  },
  categories: ["Hair", "Skin", "Nails", "Makeup", "Academy"],
} as const;

/**
 * Returns the standardized telephone URI for appointment CTAs.
 */
export function getSalonTelHref(): string {
  return `tel:${BUSINESS_CONFIG.phone.e164}`;
}
