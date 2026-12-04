import { Suspense } from "react";
import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/pages/ServiceCategoryPage";

export const metadata: Metadata = {
  title: "Skin",
  description:
    "Refined facials, cleanups, and restorative skin rituals at ÉLEVÉ in Bhuj, Gujarat.",
  alternates: { canonical: "/skin" },
};

const SKIN_CONFIG = {
  slug: "skin" as const,
  eyebrow: "02 — SKIN RITUALS",
  title: "Skin",
  headline: "Calm care for balanced, luminous skin.",
  intro:
    "Thoughtful salon skincare focused on hydration, clarity, and comfort—without exaggerated claims or harsh shortcuts.",
  assetId: "service-skin" as const,
  ctaLabel: "Book a skin consultation",
  disclaimer:
    "ÉLEVÉ provides cosmetic salon facials and skin rituals; specific service menus are published once confirmed by the salon.",
  subcategories: [
    {
      title: "Facials",
      note: "Relaxing, customised facial rituals tailored to hydration, comfort, and natural radiance.",
    },
    {
      title: "Cleanups",
      note: "Gentle, thorough skin cleansing and maintenance between deeper salon rituals.",
    },
    {
      title: "Pre-Occasion Prep",
      note: "Soothing skin preparation designed to leave your complexion supple ahead of makeup.",
    },
    {
      title: "Restorative Rituals",
      note: "Unhurried massage and barrier-supporting care in a quiet treatment room.",
    },
  ],
};

export default function SkinPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <ServiceCategoryPage config={SKIN_CONFIG} />
    </Suspense>
  );
}
