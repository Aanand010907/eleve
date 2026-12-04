import { BUSINESS_CONFIG } from "@/config/business";

export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: `${BUSINESS_CONFIG.brandName} Salon & Academy`,
    slogan: BUSINESS_CONFIG.tagline,
    telephone: BUSINESS_CONFIG.phone.e164,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bhuj",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    areaServed: "Bhuj, Gujarat, India",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
