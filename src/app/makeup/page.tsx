import { Suspense } from "react";
import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/pages/ServiceCategoryPage";

export const metadata: Metadata = {
  title: "Makeup",
  description:
    "Party, engagement, festive, and occasion makeup artistry at ÉLEVÉ in Bhuj, Gujarat.",
  alternates: { canonical: "/makeup" },
};

const MAKEUP_CONFIG = {
  slug: "makeup" as const,
  eyebrow: "03 — MAKEUP ARTISTRY",
  title: "Makeup",
  headline: "Refined expression with skin that still looks like skin.",
  intro:
    "From understated evening elegance to Indian festive celebrations, every look is blended for natural movement, warm undertone harmony, and lasting comfort.",
  assetId: "service-makeup" as const,
  ctaLabel: "Book a makeup appointment",
  subcategories: [
    {
      title: "Party Makeup",
      note: "Polished, modern complexion and soft-focus eye work for receptions and evening gatherings.",
    },
    {
      title: "Engagement Makeup",
      note: "Luminous, camera-friendly artistry balanced to complement your outfit and jewellery.",
    },
    {
      title: "Festive Makeup",
      note: "Warm bronze, champagne, and rich jewel-toned looks tailored for Indian celebrations.",
    },
    {
      title: "Occasion Makeup",
      note: "Bespoke appointments for family milestones, portraits, and special events.",
    },
  ],
};

export default function MakeupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <ServiceCategoryPage config={MAKEUP_CONFIG} />
    </Suspense>
  );
}
