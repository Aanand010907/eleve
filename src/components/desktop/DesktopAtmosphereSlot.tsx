"use client";

import { ChampagneSilkCanvas } from "@/components/graphics/ChampagneSilkCanvas";
import { useDesktopCapabilities } from "@/lib/device";

/**
 * Desktop-only GPU champagne-silk atmosphere layer.
 * Never mounts or initializes WebGL on mobile/touch devices.
 */
export function DesktopAtmosphereSlot() {
  const { isDesktop } = useDesktopCapabilities();

  if (!isDesktop) {
    return null;
  }

  return <ChampagneSilkCanvas />;
}
