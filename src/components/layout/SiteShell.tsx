"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnnouncementBar } from "./AnnouncementBar";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { NavigationOverlay } from "@/components/navigation/NavigationOverlay";
import { MobileAppointmentBar } from "@/components/mobile/MobileAppointmentBar";
import { DesktopSmoothScroll } from "@/components/desktop/DesktopSmoothScroll";

interface SiteShellProps {
  children: ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-champagne focus:px-4 focus:py-2 focus:font-sans focus:text-xs focus:font-medium focus:uppercase focus:tracking-[0.2em] focus:text-midnight"
      >
        Skip to content
      </a>

      <AnnouncementBar />
      <SiteHeader
        isMenuOpen={isMenuOpen}
        onOpenMenu={() => setIsMenuOpen(true)}
        menuTriggerRef={menuTriggerRef}
      />

      <NavigationOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        returnFocusTo={menuTriggerRef}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter />
      <MobileAppointmentBar hidden={isMenuOpen} />
      <DesktopSmoothScroll />
    </div>
  );
}
