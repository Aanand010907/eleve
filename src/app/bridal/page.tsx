import { Suspense } from "react";
import type { Metadata } from "next";
import { BridalExperiencePage } from "@/components/pages/BridalExperiencePage";

export const metadata: Metadata = {
  title: "Bridal",
  description:
    "Bespoke bridal makeup, engagement artistry, and wedding beauty consultations at ÉLEVÉ in Bhuj, Gujarat.",
  alternates: { canonical: "/bridal" },
};

export default function BridalPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <BridalExperiencePage />
    </Suspense>
  );
}
