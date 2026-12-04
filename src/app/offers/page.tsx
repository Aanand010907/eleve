import { Suspense } from "react";
import type { Metadata } from "next";
import { OffersExperiencePage } from "@/components/pages/OffersExperiencePage";

export const metadata: Metadata = {
  title: "Offers",
  description:
    "Seasonal privileges and verified salon offers at ÉLEVÉ in Bhuj, Gujarat.",
  alternates: { canonical: "/offers" },
};

export default function OffersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <OffersExperiencePage />
    </Suspense>
  );
}
