import { Suspense } from "react";
import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/pages/ServiceCategoryPage";

export const metadata: Metadata = {
  title: "Nails",
  description:
    "Manicures, pedicures, and refined nail artistry at ÉLEVÉ in Bhuj, Gujarat.",
  alternates: { canonical: "/nails" },
};

const NAILS_CONFIG = {
  slug: "nails" as const,
  eyebrow: "04 — NAIL STUDIO",
  title: "Nails",
  headline: "Clean architecture and understated detail.",
  intro:
    "Precision shaping, cuticle care, and refined sheer or neutral finishes crafted in a calm studio environment.",
  assetId: "service-nails" as const,
  ctaLabel: "Book a nail appointment",
  subcategories: [
    {
      title: "Manicure",
      note: "Detailed nail shaping, gentle cuticle care, and classic or gel finishes.",
    },
    {
      title: "Pedicure",
      note: "Restorative foot care designed for comfort, neatness, and lasting polish.",
    },
    {
      title: "Nail Art",
      note: "Minimalist accents, French refinements, and occasion-ready nail artistry.",
    },
    {
      title: "Bridal & Occasion Nails",
      note: "Coordinated champagne, nude, and soft-rose finishes for celebrations.",
    },
  ],
};

export default function NailsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <ServiceCategoryPage config={NAILS_CONFIG} />
    </Suspense>
  );
}
