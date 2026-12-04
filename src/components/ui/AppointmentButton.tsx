"use client";

import { Phone } from "lucide-react";
import { getSalonTelHref } from "@/config/business";
import { trackSiteEvent } from "@/lib/analytics/client";
import type { AnalyticsEventType } from "@/lib/cms/types";

type AppointmentButtonVariant =
  | "champagne"
  | "header"
  | "outline-dark"
  | "outline-light";

interface AppointmentButtonProps {
  label?: string;
  variant?: AppointmentButtonVariant;
  showIcon?: boolean;
  className?: string;
  telHref?: string;
  trackingEvent?: AnalyticsEventType;
}

const VARIANT_CLASSES: Record<AppointmentButtonVariant, string> = {
  champagne:
    "bg-champagne text-midnight hover:bg-[#e3c691] border border-champagne px-7 py-3.5 text-xs tracking-[0.2em]",
  header:
    "bg-midnight text-ivory hover:bg-[#242320] border border-midnight px-4 py-2 text-[11px] tracking-[0.18em] sm:px-5 sm:py-2.5",
  "outline-dark":
    "bg-transparent text-ivory border border-ivory/40 hover:border-champagne hover:text-champagne px-7 py-3.5 text-xs tracking-[0.2em]",
  "outline-light":
    "bg-transparent text-midnight border border-midnight/35 hover:border-midnight hover:bg-midnight hover:text-ivory px-7 py-3.5 text-xs tracking-[0.2em]",
};

export function AppointmentButton({
  label = "Book an appointment",
  variant = "champagne",
  showIcon = false,
  className = "",
  telHref,
  trackingEvent = "tel_click",
}: AppointmentButtonProps) {
  const href = telHref || getSalonTelHref();

  return (
    <a
      href={href}
      onClick={() => trackSiteEvent(trackingEvent)}
      className={`inline-flex items-center justify-center gap-2.5 font-sans font-medium uppercase whitespace-nowrap transition-colors duration-300 ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {showIcon && <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      <span>{label}</span>
    </a>
  );
}
