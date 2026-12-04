export type AssetCategory =
  | "editorial-campaign"
  | "customer-transformation"
  | "salon-interior";

export type AssetId =
  | "hero-campaign"
  | "hero-campaign-mobile"
  | "service-hair"
  | "service-skin"
  | "service-makeup"
  | "service-nails"
  | "academy-campaign"
  | "academy-campaign-mobile";

export interface AssetManifestEntry {
  readonly id: AssetId;
  readonly category: AssetCategory;
  readonly src: string;
  readonly replacementPath: string;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
  readonly objectFit: "cover" | "contain";
  readonly objectPosition: string;
  readonly composition: string;
  readonly purpose: string;
  readonly alt: string;
  readonly isPlaceholder: boolean;
}

/**
 * Central Asset Manifest for ÉLEVÉ.
 * Includes art-directed desktop (landscape) and mobile (portrait) assets,
 * with configurable focal points (`objectFit` & `objectPosition`).
 */
export const ASSET_MANIFEST: Record<AssetId, AssetManifestEntry> = {
  "hero-campaign": {
    id: "hero-campaign",
    category: "editorial-campaign",
    src: "/images/campaign/hero-campaign.webp",
    replacementPath: "/images/campaign/hero-campaign.webp",
    width: 1920,
    height: 1200,
    aspectRatio: "16:10",
    objectFit: "cover",
    objectPosition: "75% 10%",
    composition:
      "Desktop landscape dark-key luxury beauty portrait; model positioned right-of-centre with dark negative space on the left for headline and CTA legibility.",
    purpose: "Desktop & Tablet Section 1 — Full-width dark campaign hero backdrop.",
    alt: "ÉLEVÉ luxury beauty campaign editorial portrait",
    isPlaceholder: false,
  },
  "hero-campaign-mobile": {
    id: "hero-campaign-mobile",
    category: "editorial-campaign",
    src: "/images/campaign/hero-mobile.webp",
    replacementPath: "/images/campaign/hero-mobile.webp",
    width: 900,
    height: 1200,
    aspectRatio: "3:4",
    objectFit: "cover",
    objectPosition: "50% 12%",
    composition:
      "Mobile portrait dark-key beauty frame; subject's face framed in upper two-thirds leaving lower third dark for bottom-anchored headline and CTAs.",
    purpose: "Mobile (< 768px) Section 1 — Portrait campaign hero backdrop.",
    alt: "ÉLEVÉ mobile portrait beauty campaign",
    isPlaceholder: false,
  },
  "service-hair": {
    id: "service-hair",
    category: "editorial-campaign",
    src: "/images/services/hair-editorial.webp",
    replacementPath: "/images/services/hair-editorial.webp",
    width: 960,
    height: 1200,
    aspectRatio: "4:5",
    objectFit: "cover",
    objectPosition: "50% 18%",
    composition:
      "Vertical editorial still of glossy sculpted dark hair with soft warm studio light against a warm mocha backdrop.",
    purpose: "Homepage Section 2 — 01 Hair service tile (desktop grid & mobile carousel).",
    alt: "ÉLEVÉ Hair artistry editorial campaign portrait",
    isPlaceholder: false,
  },
  "service-skin": {
    id: "service-skin",
    category: "editorial-campaign",
    src: "/images/services/skin-editorial.webp",
    replacementPath: "/images/services/skin-editorial.webp",
    width: 960,
    height: 1200,
    aspectRatio: "4:5",
    objectFit: "cover",
    objectPosition: "50% 20%",
    composition:
      "Vertical close-up beauty frame highlighting luminous, natural skin texture against warm ivory.",
    purpose: "Homepage Section 2 — 02 Skin service tile (desktop grid & mobile carousel).",
    alt: "ÉLEVÉ Skin radiance editorial campaign portrait",
    isPlaceholder: false,
  },
  "service-makeup": {
    id: "service-makeup",
    category: "editorial-campaign",
    src: "/images/services/makeup-editorial.webp",
    replacementPath: "/images/services/makeup-editorial.webp",
    width: 960,
    height: 1200,
    aspectRatio: "4:5",
    objectFit: "cover",
    objectPosition: "50% 18%",
    composition:
      "Vertical Indian occasion-makeup editorial portrait with bronze-champagne eyes and antique gold accents.",
    purpose: "Homepage Section 2 — 03 Makeup service tile (desktop grid & mobile carousel).",
    alt: "ÉLEVÉ Makeup artistry editorial campaign portrait",
    isPlaceholder: false,
  },
  "service-nails": {
    id: "service-nails",
    category: "editorial-campaign",
    src: "/images/services/nails-editorial.webp",
    replacementPath: "/images/services/nails-editorial.webp",
    width: 960,
    height: 1200,
    aspectRatio: "4:5",
    objectFit: "cover",
    objectPosition: "50% 50%",
    composition:
      "Vertical macro hand composition with sheer champagne-nude almond manicure on ivory satin.",
    purpose: "Homepage Section 2 — 04 Nails service tile (desktop grid & mobile carousel).",
    alt: "ÉLEVÉ Nails studio editorial manicure photograph",
    isPlaceholder: false,
  },
  "academy-campaign": {
    id: "academy-campaign",
    category: "editorial-campaign",
    src: "/images/campaign/academy-editorial.webp",
    replacementPath: "/images/campaign/academy-editorial.webp",
    width: 1400,
    height: 1050,
    aspectRatio: "4:3",
    objectFit: "cover",
    objectPosition: "50% 45%",
    composition:
      "Temporary 4:3 landscape composition derived from academy-mobile-master.jpg while awaiting native 4:3 regeneration after image-generator quota reset.",
    purpose: "Desktop & Tablet Section 4 — ÉLEVÉ Academy feature image.",
    alt: "ÉLEVÉ Academy beauty artistry still-life photograph",
    isPlaceholder: false,
  },
  "academy-campaign-mobile": {
    id: "academy-campaign-mobile",
    category: "editorial-campaign",
    src: "/images/campaign/academy-mobile.webp",
    replacementPath: "/images/campaign/academy-mobile.webp",
    width: 960,
    height: 1200,
    aspectRatio: "4:5",
    objectFit: "cover",
    objectPosition: "50% 45%",
    composition:
      "Mobile portrait studio still life highlighting matte black and champagne artistry tools on dark slate.",
    purpose: "Mobile (< 768px) Section 4 — ÉLEVÉ Academy portrait image.",
    alt: "ÉLEVÉ Academy beauty artistry still-life photograph",
    isPlaceholder: false,
  },
} as const;

export function getAsset(id: AssetId): AssetManifestEntry {
  return ASSET_MANIFEST[id];
}
