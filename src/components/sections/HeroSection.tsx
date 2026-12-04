"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { BUSINESS_CONFIG } from "@/config/business";
import { createSectionReveal } from "@/lib/animations";
import {
  DisplayHeading,
  Eyebrow,
  LeadCopy,
} from "@/components/typography/EditorialText";
import { AppointmentButton } from "@/components/ui/AppointmentButton";
import { DesktopAtmosphereSlot } from "@/components/desktop/DesktopAtmosphereSlot";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    return createSectionReveal(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[84svh] flex-col justify-end overflow-hidden bg-midnight text-ivory md:min-h-[82vh] lg:min-h-[calc(100vh-7.25rem)]"
    >
      {/* Warm Midnight / Champagne / Mocha Studio Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(ellipse 58% 68% at 54% 46%, rgba(217, 183, 124, 0.2) 0%, rgba(184, 161, 141, 0.09) 42%, rgba(17, 17, 16, 0) 76%), linear-gradient(180deg, #161412 0%, #111110 100%)",
        }}
      />

      {/* Desktop-only OGL Champagne-Silk WebGL Atmosphere */}
      <DesktopAtmosphereSlot />

      {/* Oversized Editorial Background Word: "BEAUTY" (Sits behind cover model) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[30%] z-[1] flex -translate-y-1/2 select-none items-center justify-center overflow-hidden md:top-[56%] lg:top-[48%]"
      >
        <span className="bg-gradient-to-b from-ivory/25 via-champagne/20 to-mocha/10 bg-clip-text font-serif text-[23vw] font-normal uppercase leading-[0.82] tracking-[0.04em] text-transparent md:text-[17.5vw] lg:text-[clamp(8.5rem,17vw,16.5rem)]">
          BEAUTY
        </span>
      </div>

      {/* Prominent Centered Cover Model (Foreground, overlapping "BEAUTY") */}
      <div className="pointer-events-none absolute inset-x-0 top-[13%] z-[2] flex h-[40svh] items-center justify-center md:inset-y-0 md:top-auto md:h-full md:items-end md:pb-[11%] lg:pb-0 lg:pt-8">
        <div className="relative h-full w-[94vw] max-w-[440px] md:w-[74vw] md:max-w-[760px] lg:w-[56vw] lg:max-w-[840px]">
          <Image
            src="/images/campaign/hero-cover-bride-v2.webp"
            alt="ÉLEVÉ luxury beauty campaign cover model"
            fill
            priority
            sizes="(max-width: 768px) 94vw, (max-width: 1200px) 74vw, 840px"
            className="object-contain object-center md:object-bottom"
          />
        </div>
      </div>

      {/* Subtle Bottom Vignette so lower typography & CTAs remain crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[54%] bg-gradient-to-t from-midnight via-midnight/85 to-transparent md:h-[44%] md:via-midnight/60"
      />

      {/* Foreground Editorial Branding, Supporting Copy & CTAs */}
      <div className="editorial-container relative z-10 w-full pb-8 pt-[46svh] md:pb-12 md:pt-28 lg:pb-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md lg:max-w-lg">
            <div data-reveal>
              <Eyebrow className="text-champagne">THE ÉLEVÉ EXPERIENCE</Eyebrow>
            </div>

            <div data-reveal className="mt-3 md:mt-4">
              <DisplayHeading
                id="hero-heading"
                className="text-[clamp(2.5rem,5.2vw,4.5rem)] text-ivory"
              >
                Beauty, Elevated.
              </DisplayHeading>
            </div>

            <div data-reveal className="mt-3 max-w-sm md:mt-4">
              <LeadCopy className="text-ivory/85">
                Where years of expertise meet a new era of beauty.
              </LeadCopy>
            </div>

            <div
              id="hero-appointment-cta"
              data-reveal
              className="mt-6 flex flex-col items-stretch gap-3 md:mt-7 md:flex-row md:items-center md:gap-4"
            >
              <AppointmentButton
                label="Book an appointment"
                variant="champagne"
                showIcon
              />
              <Link
                href="#services"
                className="inline-flex items-center justify-center whitespace-nowrap border border-ivory/40 bg-midnight/65 px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-[2px] transition-colors duration-300 hover:border-champagne hover:text-champagne"
              >
                Explore services
              </Link>
            </div>
          </div>

          {/* Quiet Editorial Corner Anchor (Desktop & Tablet) */}
          <div
            data-reveal
            className="hidden text-right md:block"
          >
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-champagne">
              {BUSINESS_CONFIG.brandName} &middot; {BUSINESS_CONFIG.locationShort}
            </p>
            <p className="mt-1.5 font-serif text-base italic text-ivory/80">
              {BUSINESS_CONFIG.tagline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
