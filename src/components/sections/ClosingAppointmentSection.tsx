"use client";

import { useEffect, useRef } from "react";
import { BUSINESS_CONFIG, getSalonTelHref } from "@/config/business";
import { createSectionReveal } from "@/lib/animations";
import { Eyebrow, SectionHeading } from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

export function ClosingAppointmentSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return createSectionReveal(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="closing-heading"
      className="bg-midnight py-16 text-ivory md:py-[var(--section-space)]"
    >
      <div className="editorial-container text-center">
        <div className="mx-auto max-w-2xl">
          <div data-reveal>
            <Eyebrow className="text-champagne">
              {BUSINESS_CONFIG.brandName} &middot; {BUSINESS_CONFIG.locationShort}
            </Eyebrow>
          </div>

          <div data-reveal className="mt-4 md:mt-5">
            <SectionHeading id="closing-heading" className="text-ivory">
              Your beauty journey begins here.
            </SectionHeading>
          </div>

          <div data-reveal className="mt-8 flex flex-col items-center gap-4 md:mt-9">
            <AppointmentButton
              label="Book an appointment"
              variant="champagne"
              showIcon
              className="w-full md:w-auto"
            />

            <a
              href={getSalonTelHref()}
              className="font-sans text-xs tracking-[0.2em] text-mocha transition-colors duration-200 hover:text-champagne"
            >
              {BUSINESS_CONFIG.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
