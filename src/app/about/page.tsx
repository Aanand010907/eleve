import { Suspense } from "react";
import type { Metadata } from "next";
import { AboutExperiencePage } from "@/components/pages/AboutExperiencePage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover the story of ÉLEVÉ in Bhuj, Gujarat, and its founder's seven-plus years of beauty industry expertise.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <AboutExperiencePage />
    </Suspense>
  );
}
