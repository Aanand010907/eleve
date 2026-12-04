"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { getAsset } from "@/config/assets";
import { createSectionReveal } from "@/lib/animations";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";
import { ArtDirectedImage } from "@/components/ui/ArtDirectedImage";
import { DesktopAtmosphereSlot } from "@/components/desktop/DesktopAtmosphereSlot";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const heroDesktop = getAsset("hero-campaign");
  const heroMobile = getAsset("hero-campaign-mobile");

  useEffect(() => {
    if (!sectionRef.current) return;
    return createSectionReveal(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[72svh] items-end bg-midnight text-ivory md:min-h-[74vh] lg:min-h-[86vh]"
    >
      {/* Art-Directed Campaign Backdrop (Portrait on Mobile, Landscape on Tablet/Desktop) */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <ArtDirectedImage
          desktop={heroDesktop}
          mobile={heroMobile}
          priority
          sizes="100vw"
        />
        {/* Restrained directional scrim: preserves dark negative space behind left typography without darkening the model's face */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-midnight/95 via-midnight/45 to-midnight/10 md:bg-gradient-to-r md:from-midnight/92 md:via-midnight/32 md:to-transparent"
        />
      </div>

      {/* Desktop-only cursor-responsive atmosphere & future WebGL seam */}
      <DesktopAtmosphereSlot />

      <div className="editorial-container relative z-10 w-full pb-10 pt-20 md:pb-16 md:pt-28 lg:pb-24 lg:pt-32">
        <div className="max-w-xl lg:max-w-2xl">
          <div data-reveal>
            <Eyebrow className="text-champagne">THE ÉLEVÉ EXPERIENCE</Eyebrow>
          </div>

          <div data-reveal className="mt-4 md:mt-5">
            <DisplayHeading id="hero-heading" className="text-ivory">
              Beauty, Elevated.
            </DisplayHeading>
          </div>

          <div data-reveal className="mt-4 max-w-lg md:mt-6">
            <LeadCopy className="text-ivory/90">
              Where years of expertise meet a new era of beauty.
            </LeadCopy>
          </div>

          <div
            id="hero-appointment-cta"
            data-reveal
            className="mt-7 flex flex-col items-stretch gap-3 md:mt-9 md:flex-row md:items-center md:gap-4"
          >
            <AppointmentButton
              label="Book an appointment"
              variant="champagne"
              showIcon
            />
            <Link
              href="#services"
              className="inline-flex items-center justify-center border border-ivory/40 bg-midnight/60 px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-[2px] transition-colors duration-300 hover:border-champagne hover:text-champagne"
            >
              Explore services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
