import { Suspense } from "react";
import type { Metadata } from "next";
import { AcademyExperiencePage } from "@/components/pages/AcademyExperiencePage";

export const metadata: Metadata = {
  title: "ÉLEVÉ Academy",
  description:
    "Explore the art and profession of beauty at ÉLEVÉ Academy in Bhuj, Gujarat.",
  alternates: { canonical: "/academy" },
};

export default function AcademyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <AcademyExperiencePage />
    </Suspense>
  );
}
