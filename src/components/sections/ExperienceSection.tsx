"use client";

import { useEffect, useRef } from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import { createSectionReveal } from "@/lib/animations";
import { Eyebrow, LeadCopy } from "@/components/typography/EditorialText";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return createSectionReveal(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="border-y border-champagne/15 bg-midnight py-14 text-ivory md:py-[var(--section-space)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-8 md:gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-5">
            <Eyebrow className="text-champagne">FOUNDER&apos;S HERITAGE</Eyebrow>
            <p className="mt-3 font-serif text-[clamp(4rem,11vw,8.75rem)] font-normal leading-none tracking-[-0.03em] text-champagne md:mt-4">
              {BUSINESS_CONFIG.founderExperienceYears}
            </p>
            <h2
              id="experience-heading"
              className="mt-2.5 font-serif text-2xl font-normal tracking-[-0.01em] text-ivory md:mt-3 md:text-3xl"
            >
              Years of beauty expertise.
            </h2>
          </div>

          <div
            data-reveal
            className="border-t border-champagne/20 pt-6 md:pt-8 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0"
          >
            <p className="font-serif text-xl font-normal leading-[1.38] text-ivory md:text-3xl">
              A new destination. An experienced artist. A commitment to
              beautiful results.
            </p>

            <LeadCopy className="mt-4 max-w-xl text-mocha md:mt-6">
              While ÉLEVÉ has recently opened its doors in{" "}
              {BUSINESS_CONFIG.locationShort}, its craft is anchored by over
              seven years of dedicated professional experience across hair,
              skin, makeup, and nail artistry.
            </LeadCopy>
          </div>
        </div>
      </div>
    </section>
  );
}
