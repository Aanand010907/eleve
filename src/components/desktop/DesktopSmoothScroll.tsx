"use client";

import { useEffect } from "react";
import { useDesktopCapabilities } from "@/lib/device";
import { ensureScrollTrigger, prefersReducedMotion } from "@/lib/animations";

/**
 * Desktop-only smooth scrolling via Lenis synced with GSAP ScrollTrigger.
 * Never loads or runs on mobile/tablet or when reduced-motion is preferred.
 */
export function DesktopSmoothScroll() {
  const { isDesktop } = useDesktopCapabilities();

  useEffect(() => {
    if (!isDesktop || prefersReducedMotion()) {
      return;
    }

    let cancelled = false;
    let rafId = 0;
    let destroyLenis: (() => void) | null = null;

    (async () => {
      try {
        const [{ default: Lenis }, { ScrollTrigger }] = await Promise.all([
          import("lenis"),
          import("gsap/ScrollTrigger"),
        ]);
        if (cancelled) return;

        ensureScrollTrigger();

        const lenis = new Lenis({
          duration: 1.05,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        lenis.on("scroll", ScrollTrigger.update);

        const raf = (time: number) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        destroyLenis = () => {
          cancelAnimationFrame(rafId);
          lenis.destroy();
        };
      } catch {
        // Graceful fallback to native browser scrolling
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      destroyLenis?.();
    };
  }, [isDesktop]);

  return null;
}
