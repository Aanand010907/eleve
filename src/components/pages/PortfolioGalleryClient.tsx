"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { CmsPortfolioItem, PortfolioCategorySlug } from "@/lib/cms/types";
import { trackSiteEvent } from "@/lib/analytics/client";

const CATEGORIES: { label: string; value: "all" | PortfolioCategorySlug }[] = [
  { label: "All", value: "all" },
  { label: "Hair", value: "hair" },
  { label: "Makeup", value: "makeup" },
  { label: "Bridal", value: "bridal" },
  { label: "Nails", value: "nails" },
  { label: "Skin", value: "skin" },
  { label: "Academy", value: "academy" },
];

export function PortfolioGalleryClient({
  items,
  initialCategory = "all",
}: {
  items: CmsPortfolioItem[];
  initialCategory?: string;
}) {
  const validInitial = CATEGORIES.some((c) => c.value === initialCategory)
    ? (initialCategory as "all" | PortfolioCategorySlug)
    : "all";

  const [selectedCategory, setSelectedCategory] = useState<
    "all" | PortfolioCategorySlug
  >(validInitial);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [beforeSplit, setBeforeSplit] = useState(50);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const filtered =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const activeItem =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % Math.max(1, filtered.length)
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + filtered.length) % Math.max(1, filtered.length)
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, filtered.length]);

  return (
    <div>
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter salon work by category"
        className="mb-10 flex flex-wrap gap-2 border-b border-midnight/15 pb-6"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat.value;
          return (
            <button
              key={cat.value}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => {
                setSelectedCategory(cat.value);
                setLightboxIndex(null);
              }}
              className={`border px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                active
                  ? "border-midnight bg-midnight text-ivory"
                  : "border-midnight/20 bg-transparent text-midnight hover:border-midnight"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="border border-midnight/15 bg-ivory p-8 sm:p-12">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-mocha-ink">
            AUTHENTIC SALON ARCHIVE
          </p>
          <h2 className="mt-3 font-serif text-2xl font-normal text-midnight sm:text-3xl">
            Genuine client transformations are being documented.
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-midnight/80">
            As a newly opened salon in Bhuj, ÉLEVÉ publishes only authentic,
            unretouched client photographs captured in our studio. Illustrative
            campaign inspiration is kept separate in{" "}
            <Link
              href="/collections"
              className="font-medium text-midnight underline underline-offset-4"
            >
              Collections
            </Link>
            .
          </p>
          <p className="mt-4 font-sans text-xs text-mocha-ink">
            Salon owner? Upload verified studio photographs via the{" "}
            <Link
              href="/admin"
              className="underline underline-offset-4 hover:text-midnight"
            >
              Owner Studio
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setBeforeSplit(50);
                setLightboxIndex(idx);
                trackSiteEvent("portfolio_view");
              }}
              className="editorial-service-card group block text-left"
            >
              <div className="editorial-frame aspect-[4/5] w-full bg-[#e6ded0]">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 border-b border-midnight/15 pb-3">
                <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-mocha-ink">
                  {item.category}
                  {item.beforeImageUrl ? " · Before & After" : ""}
                </p>
                <p className="mt-1 font-serif text-xl text-midnight">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Accessible Full-Screen Lightbox Viewer */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex flex-col bg-midnight/95 p-4 text-ivory sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-champagne/15 pb-4">
            <div>
              <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-champagne">
                {activeItem.category}
              </p>
              <p className="font-serif text-xl text-ivory">
                {activeItem.title}
              </p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image viewer"
              className="inline-flex h-10 w-10 items-center justify-center border border-champagne/30 text-champagne hover:bg-champagne hover:text-midnight"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden py-6">
            {activeItem.beforeImageUrl ? (
              <div className="relative aspect-[4/5] h-full max-h-[68vh] w-auto overflow-hidden">
                <Image
                  src={activeItem.imageUrl}
                  alt={`${activeItem.title} after`}
                  fill
                  sizes="80vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - beforeSplit}% 0 0)` }}
                >
                  <Image
                    src={activeItem.beforeImageUrl}
                    alt={`${activeItem.title} before`}
                    fill
                    sizes="80vw"
                    className="object-cover"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-y-0 w-[2px] bg-champagne"
                  style={{ left: `${beforeSplit}%` }}
                />
              </div>
            ) : (
              <div className="relative aspect-[4/5] h-full max-h-[70vh] w-auto">
                <Image
                  src={activeItem.imageUrl}
                  alt={activeItem.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            )}
          </div>

          {activeItem.beforeImageUrl && (
            <div className="mx-auto mb-3 flex w-full max-w-sm items-center gap-3">
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-mocha">
                Before
              </span>
              <input
                type="range"
                min={5}
                max={95}
                value={beforeSplit}
                aria-label="Before and after comparison slider"
                onChange={(e) => setBeforeSplit(Number(e.target.value))}
                className="w-full accent-[#D9B77C]"
              />
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-champagne">
                After
              </span>
            </div>
          )}

          {filtered.length > 1 && (
            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex((i) =>
                    i === null
                      ? 0
                      : (i - 1 + filtered.length) % filtered.length
                  )
                }
                className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory hover:border-champagne hover:text-champagne"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="font-sans text-xs tracking-[0.2em] text-mocha">
                {(lightboxIndex ?? 0) + 1} / {filtered.length}
              </span>
              <button
                type="button"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex((i) =>
                    i === null ? 0 : (i + 1) % filtered.length
                  )
                }
                className="inline-flex h-10 w-10 items-center justify-center border border-ivory/25 text-ivory hover:border-champagne hover:text-champagne"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
