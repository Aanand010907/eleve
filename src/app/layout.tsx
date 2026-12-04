import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { BUSINESS_CONFIG } from "@/config/business";
import { SiteShell } from "@/components/layout/SiteShell";
import { LocalBusinessJsonLd } from "@/components/seo/LocalBusinessJsonLd";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://eleve-bhuj.example";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS_CONFIG.brandName} | Beauty Salon & Academy in ${BUSINESS_CONFIG.locationShort}`,
    template: `%s | ${BUSINESS_CONFIG.brandName}`,
  },
  description: `${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.tagline} A luxury beauty salon and academy in ${BUSINESS_CONFIG.locationFull} offering Hair, Skin, Makeup, Nails, and Academy.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: `${BUSINESS_CONFIG.brandName} Salon & Academy`,
    title: `${BUSINESS_CONFIG.brandName} | Beauty, Elevated.`,
    description: `${BUSINESS_CONFIG.tagline} Beauty salon and academy in ${BUSINESS_CONFIG.locationFull}.`,
    images: [
      {
        url: "/images/campaign/hero-campaign.webp",
        width: 1920,
        height: 1200,
        alt: "ÉLEVÉ luxury beauty campaign",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-midnight text-ivory">
        <LocalBusinessJsonLd />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
