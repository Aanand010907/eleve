"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isDesktopViewport } from "./device";

let scrollTriggerRegistered = false;

export function ensureScrollTrigger(): void {
  if (typeof window !== "undefined" && !scrollTriggerRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    scrollTriggerRegistered = true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Restrained staggered reveal for menu overlay items.
 * Lightweight CSS handles mobile; GSAP choreography runs on desktop.
 */
export function animateOverlayItems(
  elements: HTMLElement[],
  isOpen: boolean
): gsap.core.Tween | null {
  if (elements.length === 0) return null;

  if (prefersReducedMotion() || !isDesktopViewport()) {
    gsap.set(elements, { opacity: isOpen ? 1 : 0, y: 0 });
    return null;
  }

  if (isOpen) {
    return gsap.fromTo(
      elements,
      { opacity: 0, y: 12 },
      {
        opacity: 1,
        y: 0,
        duration: 0.32,
        stagger: 0.018,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  }

  return gsap.to(elements, {
    opacity: 0,
    y: 6,
    duration: 0.16,
    ease: "power2.in",
  });
}

/**
 * Desktop-only scroll-driven choreography.
 * Mobile devices (< 1024px) skip ScrollTrigger initialization entirely
 * for fast performance on budget Android smartphones.
 */
export function createSectionReveal(
  scope: HTMLElement,
  selector = "[data-reveal]"
): () => void {
  if (prefersReducedMotion() || !isDesktopViewport()) {
    return () => {};
  }

  ensureScrollTrigger();

  const ctx = gsap.context(() => {
    const targets = gsap.utils.toArray<HTMLElement>(selector, scope);
    if (targets.length === 0) return;

    gsap.fromTo(
      targets,
      { opacity: 0.92, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: scope,
          start: "top 88%",
          once: true,
        },
      }
    );

    const masks = gsap.utils.toArray<HTMLElement>("[data-mask-reveal]", scope);
    if (masks.length > 0) {
      gsap.fromTo(
        masks,
        { clipPath: "inset(6% 0% 6% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: scope,
            start: "top 85%",
            once: true,
          },
        }
      );
    }

    const parallaxEls = gsap.utils.toArray<HTMLElement>("[data-parallax]", scope);
    for (const el of parallaxEls) {
      gsap.fromTo(
        el,
        { y: -10 },
        {
          y: 10,
          ease: "none",
          scrollTrigger: {
            trigger: scope,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }
  }, scope);

  return () => ctx.revert();
}
