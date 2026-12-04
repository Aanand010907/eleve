import { Suspense } from "react";
import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/pages/ServiceCategoryPage";

export const metadata: Metadata = {
  title: "Hair",
  description:
    "Precision haircuts, styling, hair colouring, restorative treatments, and occasion hairstyles at ÉLEVÉ in Bhuj, Gujarat.",
  alternates: { canonical: "/hair" },
};

const HAIR_CONFIG = {
  slug: "hair" as const,
  eyebrow: "01 — HAIR ARTISTRY",
  title: "Hair",
  headline: "Sculpted movement, gloss, and tailored form.",
  intro:
    "Haircare and styling at ÉLEVÉ are shaped around texture, proportion, and long-term hair health, led by over seven years of professional salon experience.",
  assetId: "service-hair" as const,
  ctaLabel: "Book a hair consultation",
  subcategories: [
    {
      title: "Haircuts",
      note: "Bespoke cuts shaped for natural movement, balance, and effortless daily styling.",
    },
    {
      title: "Styling",
      note: "Editorial blowouts, soft waves, and polished finishes for everyday or evening wear.",
    },
    {
      title: "Hair Colouring",
      note: "Dimensional tones, subtle glossing, and thoughtful colour consultations.",
    },
    {
      title: "Hair Treatments",
      note: "Restorative scalp and strand rituals designed for lasting softness and shine.",
    },
    {
      title: "Occasion Hairstyles",
      note: "Refined updos, braids, and festive styling crafted for weddings and celebrations.",
    },
  ],
};

export default function HairPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <ServiceCategoryPage config={HAIR_CONFIG} />
    </Suspense>
  );
}
