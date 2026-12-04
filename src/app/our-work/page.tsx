import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCmsState } from "@/lib/cms/store";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
} from "@/components/typography/EditorialText";
import { PortfolioGalleryClient } from "@/components/pages/PortfolioGalleryClient";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Authentic salon transformations and verified studio photography from ÉLEVÉ in Bhuj, Gujarat.",
  alternates: { canonical: "/our-work" },
};

async function OurWorkContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [cms, params] = await Promise.all([getCmsState(), searchParams]);
  const published = cms.portfolio.filter((item) => item.isPublished);

  return (
    <div className="bg-midnight text-ivory">
      <section className="border-b border-champagne/15 py-12 md:py-20">
        <div className="editorial-container">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-mocha transition-colors duration-200 hover:text-champagne"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-8 max-w-3xl">
            <Eyebrow className="text-champagne">SALON ARCHIVE</Eyebrow>
            <DisplayHeading className="mt-4 text-ivory">
              Our Work
            </DisplayHeading>
            <LeadCopy className="mt-5 text-ivory/85">
              Authentic client work photographed at ÉLEVÉ in{" "}
              {cms.business.locationShort}. We never place illustrative
              campaign imagery in our client transformation archive.
            </LeadCopy>
          </div>
        </div>
      </section>

      <section className="editorial-section bg-ivory text-midnight">
        <div className="editorial-container">
          <PortfolioGalleryClient
            items={published}
            initialCategory={params.category || "all"}
          />
        </div>
      </section>
    </div>
  );
}

export default function OurWorkPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-midnight" />}>
      <OurWorkContent searchParams={searchParams} />
    </Suspense>
  );
}
