import Link from "next/link";
import { BUSINESS_CONFIG, getSalonTelHref } from "@/config/business";

const FOOTER_LINKS = [
  { label: "Hair", href: "/hair" },
  { label: "Skin", href: "/skin" },
  { label: "Makeup", href: "/makeup" },
  { label: "Nails", href: "/nails" },
  { label: "Bridal", href: "/bridal" },
  { label: "Academy", href: "/academy" },
  { label: "Our Work", href: "/our-work" },
  { label: "Reviews", href: "/reviews" },
  { label: "Offers", href: "/offers" },
  { label: "Contact", href: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-champagne/15 bg-midnight text-ivory">
      <div className="editorial-container pb-24 pt-12 sm:pt-16 md:pb-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-serif text-2xl font-medium tracking-[0.22em] text-champagne"
            >
              {BUSINESS_CONFIG.brandName}
            </Link>
            <p className="mt-3 font-serif text-lg italic text-ivory/80">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="mt-2 font-sans text-xs uppercase tracking-[0.22em] text-mocha">
              {BUSINESS_CONFIG.locationFull}
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-mocha">
              Salon Desk
            </p>
            <a
              href={getSalonTelHref()}
              className="mt-2 inline-block font-serif text-xl tracking-[0.04em] text-ivory transition-colors duration-200 hover:text-champagne"
            >
              {BUSINESS_CONFIG.phone.display}
            </a>
          </div>

          <div className="md:col-span-3">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-xs uppercase tracking-[0.18em] text-ivory/75 transition-colors duration-200 hover:text-champagne"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-champagne/15 pt-6 font-sans text-[11px] tracking-[0.14em] text-mocha sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {BUSINESS_CONFIG.brandName}. All rights reserved.
          </p>
          <p>
            Bhuj, Gujarat &middot; Salon &amp; Academy &middot; Editorial
            campaign imagery is illustrative.
          </p>
        </div>
      </div>
    </footer>
  );
}
