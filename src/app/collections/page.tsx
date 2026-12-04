import { Suspense } from "react";
import type { Metadata } from "next";
import { CollectionsExperiencePage } from "@/components/pages/CollectionsExperiencePage";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Editorial beauty collections and illustrative seasonal inspiration from ÉLEVÉ in Bhuj, Gujarat.",
  alternates: { canonical: "/collections" },
};

export default function CollectionsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <CollectionsExperiencePage />
    </Suspense>
  );
}
