"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAsset } from "@/config/assets";
import { HOMEPAGE_SERVICES } from "@/config/services";
import { createSectionReveal } from "@/lib/animations";
import { Eyebrow, SectionHeading } from "@/components/typography/EditorialText";

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;
    return createSectionReveal(sectionRef.current);
  }, []);

  // Accurate IntersectionObserver tracking for mobile swipeable carousel
  useEffect(() => {
    const root = carouselRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = Number(
              (entry.target as HTMLElement).dataset.slideIndex
            );
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      {
        root,
        threshold: 0.6,
      }
    );

    for (const slide of slideRefs.current) {
      if (slide) observer.observe(slide);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSlide = (index: number) => {
    const slide = slideRefs.current[index];
    if (!slide) return;
    slide.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveIndex(index);
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="scroll-mt-16 bg-ivory py-14 text-midnight sm:scroll-mt-20 md:py-20 lg:py-[var(--section-space)]"
    >
      <div className="editorial-container">
        <div className="mb-8 flex flex-col gap-3 border-b border-midnight/20 pb-6 md:mb-12 md:flex-row md:items-end md:justify-between md:pb-8 lg:mb-16">
          <div>
            <div data-reveal>
              <Eyebrow className="text-mocha-ink">DISCOVER YOUR BEAUTY</Eyebrow>
            </div>
            <div data-reveal className="mt-2.5 md:mt-3">
              <SectionHeading id="services-heading" className="text-midnight">
                The artistry of transformation.
              </SectionHeading>
            </div>
          </div>

          <p
            data-reveal
            className="max-w-sm font-sans text-sm leading-relaxed text-midnight/80"
          >
            Four signature disciplines crafted for refined results in Bhuj.
          </p>
        </div>
      </div>

      {/* MOBILE EXPERIENCE (< 768px): Touch-first Swipeable Service Collection */}
      <div className="md:hidden" data-testid="mobile-services-carousel">
        <div className="editorial-container mb-4 flex items-center justify-between">
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-mocha-ink">
            Swipe to explore
          </span>
          <span
            data-testid="mobile-carousel-counter"
            className="font-sans text-[11px] font-medium tracking-[0.2em] text-midnight/85"
          >
            0{activeIndex + 1} / 0{HOMEPAGE_SERVICES.length}
          </span>
        </div>

        <div
          ref={carouselRef}
          role="region"
          aria-label="Service categories"
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2"
        >
          {HOMEPAGE_SERVICES.map((service, index) => {
            const asset = getAsset(service.assetId);

            return (
              <Link
                key={service.href}
                href={service.href}
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                data-slide-index={index}
                className="editorial-service-card group block w-[78vw] max-w-[320px] shrink-0 snap-center"
              >
                <div className="editorial-frame aspect-[4/5] w-full bg-[#e6ded0]">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    sizes="80vw"
                    className="object-cover"
                    style={{ objectPosition: asset.objectPosition }}
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-3 border-b border-midnight/20 pb-3">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-sans text-[11px] font-medium tracking-[0.2em] text-mocha-ink">
                      {service.number}
                    </span>
                    <span className="font-serif text-2xl font-normal text-midnight">
                      &mdash; {service.title}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-midnight/75"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2.5 font-sans text-[13px] leading-relaxed text-midnight/80">
                  {service.subtitle}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Touch & Keyboard Slide Indicators */}
        <div
          className="editorial-container mt-5 flex items-center gap-2.5"
          aria-label="Service collection slides"
        >
          {HOMEPAGE_SERVICES.map((service, idx) => (
            <button
              key={service.href}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`View ${service.title}`}
              aria-current={activeIndex === idx ? "true" : undefined}
              className="py-2"
            >
              <span
                className={`block h-[2px] transition-all duration-300 motion-reduce:transition-none ${
                  activeIndex === idx
                    ? "w-10 bg-midnight"
                    : "w-5 bg-midnight/25"
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* TABLET & DESKTOP EXPERIENCE (768px+): Intentional 2x2 Grid & Asymmetric Desktop Stagger */}
      <div
        className="editorial-container hidden md:block"
        data-testid="desktop-services-grid"
      >
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:gap-x-14 lg:gap-y-16">
          {HOMEPAGE_SERVICES.map((service, index) => {
            const asset = getAsset(service.assetId);
            const asymmetricOffset = index % 2 === 1 ? "lg:mt-16" : "";

            return (
              <Link
                key={service.href}
                href={service.href}
                data-reveal
                className={`editorial-service-card group block ${asymmetricOffset}`}
              >
                <div className="editorial-frame aspect-[4/5] w-full bg-[#e6ded0]">
                  <Image
                    src={asset.src}
                    alt={asset.alt}
                    fill
                    sizes="(max-width: 1024px) 46vw, 44vw"
                    className="object-cover"
                    style={{ objectPosition: asset.objectPosition }}
                  />
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-midnight/20 pb-4 transition-colors duration-300 group-hover:border-midnight">
                  <div className="flex items-baseline gap-3">
                    <span className="font-sans text-xs font-medium tracking-[0.2em] text-mocha-ink">
                      {service.number}
                    </span>
                    <span className="font-serif text-2xl font-normal tracking-[-0.01em] text-midnight lg:text-3xl">
                      &mdash; {service.title}
                    </span>
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-midnight/75 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-midnight"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2.5 font-sans text-sm text-midnight/80">
                  {service.subtitle}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
