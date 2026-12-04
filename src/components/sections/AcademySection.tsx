"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { getAsset } from "@/config/assets";
import { createSectionReveal } from "@/lib/animations";
import {
  Eyebrow,
  LeadCopy,
  SectionHeading,
} from "@/components/typography/EditorialText";
import { ArtDirectedImage } from "@/components/ui/ArtDirectedImage";
import { LiquidDistortionOverlay } from "@/components/graphics/LiquidDistortionOverlay";

export function AcademySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const academyDesktop = getAsset("academy-campaign");
  const academyMobile = getAsset("academy-campaign-mobile");

  useEffect(() => {
    if (!sectionRef.current) return;
    return createSectionReveal(sectionRef.current);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="academy-heading"
      className="bg-ivory py-14 text-midnight md:py-20 lg:py-[var(--section-space)]"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10 lg:gap-16">
          <div data-reveal data-mask-reveal className="md:col-span-6 lg:col-span-7">
            <div
              data-parallax
              className="editorial-frame relative aspect-[4/5] w-full bg-midnight md:aspect-[4/3]"
            >
              <ArtDirectedImage
                desktop={academyDesktop}
                mobile={academyMobile}
                sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 58vw"
              />
              <LiquidDistortionOverlay src={academyDesktop.src} />
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-5">
            <div data-reveal>
              <Eyebrow className="text-mocha-ink">
                LEARN &middot; CREATE &middot; ELEVATE
              </Eyebrow>
            </div>

            <div data-reveal className="mt-3 md:mt-4">
              <SectionHeading id="academy-heading" className="text-midnight">
                ÉLEVÉ Academy
              </SectionHeading>
            </div>

            <div data-reveal className="mt-4 md:mt-5">
              <LeadCopy className="text-midnight/85">
                Explore the art and profession of beauty.
              </LeadCopy>
            </div>

            <div data-reveal className="mt-7 md:mt-8">
              <Link
                href="/academy"
                className="inline-flex w-full items-center justify-center border border-midnight bg-midnight px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:bg-transparent hover:text-midnight md:w-auto"
              >
                Enquire about courses
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
