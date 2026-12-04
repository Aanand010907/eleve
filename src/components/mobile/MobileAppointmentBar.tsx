"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { BUSINESS_CONFIG, getSalonTelHref } from "@/config/business";

interface MobileAppointmentBarProps {
  hidden?: boolean;
}

/**
 * Persistent, unobtrusive mobile-only bottom bar (< 768px).
 * Uses IntersectionObserver to stay hidden while the hero appointment CTA
 * is visible, revealing smoothly once the user scrolls past the hero CTA.
 */
export function MobileAppointmentBar({
  hidden = false,
}: MobileAppointmentBarProps) {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const [pastHeroCta, setPastHeroCta] = useState(false);

  useEffect(() => {
    if (!isHomepage) {
      return;
    }

    const heroCta = document.getElementById("hero-appointment-cta");
    if (!heroCta) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        // Reveal once the hero CTA has substantially left the top of the viewport
        const hasScrolledPast =
          !entry.isIntersecting && entry.boundingClientRect.bottom < 120;
        setPastHeroCta(hasScrolledPast);
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(heroCta);
    return () => observer.disconnect();
  }, [isHomepage]);

  const shouldShow = !hidden && (isHomepage ? pastHeroCta : true);

  return (
    <div
      data-testid="mobile-appointment-bar"
      data-visible={shouldShow ? "true" : "false"}
      aria-hidden={!shouldShow}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-champagne/20 bg-midnight/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-all duration-300 ease-out motion-reduce:transition-none md:hidden ${
        shouldShow
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-mocha">
            {BUSINESS_CONFIG.brandName} &middot; {BUSINESS_CONFIG.locationShort}
          </p>
          <a
            href={getSalonTelHref()}
            tabIndex={shouldShow ? 0 : -1}
            className="block truncate font-serif text-base tracking-[0.03em] text-ivory"
          >
            {BUSINESS_CONFIG.phone.display}
          </a>
        </div>

        <a
          href={getSalonTelHref()}
          tabIndex={shouldShow ? 0 : -1}
          className="inline-flex shrink-0 items-center justify-center gap-2 border border-champagne bg-champagne px-4 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-midnight transition-colors duration-200 active:bg-[#e3c691]"
        >
          <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Book Now</span>
        </a>
      </div>
    </div>
  );
}
