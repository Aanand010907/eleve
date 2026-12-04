"use client";

import Link from "next/link";
import type { RefObject } from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import { AppointmentButton } from "@/components/ui/AppointmentButton";

interface SiteHeaderProps {
  isMenuOpen: boolean;
  onOpenMenu: () => void;
  menuTriggerRef: RefObject<HTMLButtonElement | null>;
}

export function SiteHeader({
  isMenuOpen,
  onOpenMenu,
  menuTriggerRef,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-midnight/10 bg-ivory/95 backdrop-blur-sm md:bg-ivory/88 md:backdrop-blur-md md:shadow-[inset_0_-1px_0_rgba(217,183,124,0.22)]">
      <div className="editorial-container flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link
          href="/"
          className="font-serif text-2xl font-medium tracking-[0.22em] text-midnight transition-opacity duration-200 hover:opacity-75 sm:text-[1.75rem]"
          aria-label={`${BUSINESS_CONFIG.brandName} Home`}
        >
          {BUSINESS_CONFIG.brandName}
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <AppointmentButton label="Book Now" variant="header" />

          <button
            ref={menuTriggerRef}
            type="button"
            onClick={onOpenMenu}
            aria-expanded={isMenuOpen}
            aria-controls="eleve-navigation-overlay"
            aria-label="Open navigation menu"
            className="group inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-midnight/15 bg-transparent text-midnight transition-colors duration-200 hover:border-midnight sm:h-11 sm:w-11"
          >
            <span className="block h-[1.5px] w-5 bg-midnight transition-transform duration-300 group-hover:translate-x-0.5" />
            <span className="block h-[1.5px] w-5 bg-midnight transition-transform duration-300 group-hover:-translate-x-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
