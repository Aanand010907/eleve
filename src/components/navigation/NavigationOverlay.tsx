"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import { BUSINESS_CONFIG, getSalonTelHref } from "@/config/business";
import { NAVIGATION_DESTINATIONS } from "@/config/navigation";
import { animateOverlayItems } from "@/lib/animations";

interface NavigationOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusTo: React.RefObject<HTMLButtonElement | null>;
}

export function NavigationOverlay({
  isOpen,
  onClose,
  returnFocusTo,
}: NavigationOverlayProps) {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  // Body scroll lock & focus management
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      // Move focus into the dialog
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      // Staggered GSAP reveal
      const container = overlayRef.current;
      if (container) {
        const items = Array.from(
          container.querySelectorAll<HTMLElement>("[data-nav-reveal]")
        );
        animateOverlayItems(items, true);
      }

      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      requestAnimationFrame(() => {
        returnFocusTo.current?.focus();
      });
    }
  }, [isOpen, returnFocusTo]);

  // Escape-to-close & focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const primaryItems = NAVIGATION_DESTINATIONS.filter(
    (item) => item.group === "primary"
  );
  const editorialItems = NAVIGATION_DESTINATIONS.filter(
    (item) => item.group === "editorial"
  );

  return (
    <div
      id="eleve-navigation-overlay"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-midnight text-ivory"
    >
      {/* Overlay Top Bar */}
      <div className="border-b border-champagne/15">
        <div className="editorial-container flex h-16 items-center justify-between sm:h-20">
          <Link
            href="/"
            onClick={onClose}
            className="font-serif text-2xl font-medium tracking-[0.22em] text-champagne sm:text-[1.75rem]"
          >
            {BUSINESS_CONFIG.brandName}
          </Link>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center border border-champagne/30 text-champagne transition-colors duration-200 hover:border-champagne hover:bg-champagne hover:text-midnight sm:h-11 sm:w-11"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Desktop & Tablet Editorial Navigation Content (768px+) */}
      <div className="editorial-container hidden flex-1 flex-col justify-between py-12 md:flex lg:py-14">
        <nav
          aria-label="Main navigation"
          className="grid grid-cols-12 gap-8"
        >
          <div className="col-span-6">
            <p
              data-nav-reveal
              className="mb-6 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-champagne"
            >
              Salon &amp; Services
            </p>
            <ul className="space-y-4">
              {primaryItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href} data-nav-reveal>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`group inline-flex items-baseline gap-4 font-serif text-4xl leading-tight transition-colors duration-200 lg:text-[2.75rem] ${
                        isActive
                          ? "text-champagne"
                          : "text-ivory hover:text-champagne"
                      }`}
                    >
                      <span className="font-sans text-xs tracking-[0.2em] text-mocha">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-span-6 border-l border-champagne/15 pl-12">
            <p
              data-nav-reveal
              className="mb-6 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-champagne"
            >
              House &amp; Academy
            </p>
            <ul className="space-y-4">
              {editorialItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href} data-nav-reveal>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`group inline-flex items-baseline gap-4 font-serif text-3xl leading-tight transition-colors duration-200 lg:text-[2.25rem] ${
                        isActive
                          ? "text-champagne"
                          : "text-ivory hover:text-champagne"
                      }`}
                    >
                      <span className="font-sans text-xs tracking-[0.2em] text-mocha">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Desktop Overlay Footer Info */}
        <div
          data-nav-reveal
          className="mt-12 flex items-end justify-between border-t border-champagne/15 pt-8"
        >
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-mocha">
              {BUSINESS_CONFIG.locationFull}
            </p>
            <p className="mt-1.5 font-serif text-lg italic text-ivory/85">
              {BUSINESS_CONFIG.tagline}
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-mocha">
              Appointments by telephone
            </span>
            <a
              href={getSalonTelHref()}
              className="font-serif text-2xl tracking-[0.04em] text-champagne transition-opacity duration-200 hover:opacity-80"
            >
              {BUSINESS_CONFIG.phone.display}
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Native-App-Like Navigation Content (< 768px) */}
      <div className="flex min-h-0 flex-1 flex-col justify-between md:hidden">
        <nav
          aria-label="Mobile navigation"
          className="min-h-0 flex-1 overflow-y-auto px-5 py-6"
        >
          <p className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-champagne">
            Salon &amp; Services
          </p>
          <ul className="divide-y divide-champagne/15 border-y border-champagne/15">
            {primaryItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`flex min-h-12 items-center justify-between py-3 font-serif text-2xl transition-colors ${
                      isActive ? "text-champagne" : "text-ivory"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-[11px] tracking-[0.2em] text-mocha">
                      {item.index}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mb-3 mt-7 font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-champagne">
            House &amp; Academy
          </p>
          <ul className="divide-y divide-champagne/15 border-y border-champagne/15">
            {editorialItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={`flex min-h-11 items-center justify-between py-2.5 font-serif text-xl transition-colors ${
                      isActive ? "text-champagne" : "text-ivory/90"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-[11px] tracking-[0.2em] text-mocha">
                      {item.index}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Thumb-reachable Mobile Action Bar */}
        <div className="shrink-0 border-t border-champagne/20 bg-midnight px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-3">
            <a
              href={getSalonTelHref()}
              className="inline-flex flex-1 items-center justify-center gap-2 border border-champagne bg-champagne px-4 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-midnight"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Call {BUSINESS_CONFIG.phone.display}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center border border-ivory/30 px-4 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-ivory"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
