import { Suspense } from "react";
import type { Metadata } from "next";
import { ReviewsExperiencePage } from "@/components/pages/ReviewsExperiencePage";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Authentic client reviews and Google Business Profile feedback for ÉLEVÉ in Bhuj, Gujarat.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <ReviewsExperiencePage />
    </Suspense>
  );
}
