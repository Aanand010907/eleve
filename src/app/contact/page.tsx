import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactExperiencePage } from "@/components/pages/ContactExperiencePage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book by telephone or visit ÉLEVÉ Salon & Academy in Bhuj, Gujarat, India.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <ContactExperiencePage />
    </Suspense>
  );
}
