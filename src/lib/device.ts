"use client";

import { useEffect, useState } from "react";

export const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";
export const FINE_POINTER_QUERY = "(pointer: fine)";

export function isDesktopViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

export function hasFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

/**
 * Hydration-safe hook that resolves to true only on desktop viewports (>= 1024px).
 * Prevents mobile devices from initializing desktop choreography, cursor listeners,
 * or future WebGL renderers.
 */
export function useDesktopCapabilities(): {
  isDesktop: boolean;
  isFinePointer: boolean;
} {
  const [capabilities, setCapabilities] = useState({
    isDesktop: false,
    isFinePointer: false,
  });

  useEffect(() => {
    const desktopMql = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const pointerMql = window.matchMedia(FINE_POINTER_QUERY);

    const update = () => {
      setCapabilities({
        isDesktop: desktopMql.matches,
        isFinePointer: pointerMql.matches,
      });
    };

    update();
    desktopMql.addEventListener("change", update);
    pointerMql.addEventListener("change", update);

    return () => {
      desktopMql.removeEventListener("change", update);
      pointerMql.removeEventListener("change", update);
    };
  }, []);

  return capabilities;
}
