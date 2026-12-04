import type { AssetId } from "./assets";

export interface HomepageServiceItem {
  readonly number: string;
  readonly title: string;
  readonly href: string;
  readonly subtitle: string;
  readonly assetId: AssetId;
}

export const HOMEPAGE_SERVICES: readonly HomepageServiceItem[] = [
  {
    number: "01",
    title: "Hair",
    href: "/hair",
    subtitle: "Precision cuts, colour & ritual care",
    assetId: "service-hair",
  },
  {
    number: "02",
    title: "Skin",
    href: "/skin",
    subtitle: "Restorative facials & luminous skin therapy",
    assetId: "service-skin",
  },
  {
    number: "03",
    title: "Makeup",
    href: "/makeup",
    subtitle: "Editorial, occasion & bespoke artistry",
    assetId: "service-makeup",
  },
  {
    number: "04",
    title: "Nails",
    href: "/nails",
    subtitle: "Refined manicure, artistry & nail care",
    assetId: "service-nails",
  },
] as const;

export interface PreliminaryPageContent {
  readonly slug: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly note: string;
  readonly ctaLabel: string;
}

export const PRELIMINARY_PAGES: Record<string, PreliminaryPageContent> = {
  hair: {
    slug: "hair",
    eyebrow: "01 — SERVICES",
    title: "Hair",
    description:
      "Tailored hair artistry, precision cutting, colour, and restorative scalp and hair rituals at ÉLEVÉ in Bhuj.",
    note: "Detailed service menus are being finalised. Call our salon desk for personal consultations and appointments.",
    ctaLabel: "Book a hair consultation",
  },
  skin: {
    slug: "skin",
    eyebrow: "02 — SERVICES",
    title: "Skin",
    description:
      "Thoughtful skin rituals designed to restore balance, clarity, and natural radiance.",
    note: "Full treatment details are being prepared. Speak with our team by phone to discuss your skin goals.",
    ctaLabel: "Book a skin consultation",
  },
  makeup: {
    slug: "makeup",
    eyebrow: "03 — SERVICES",
    title: "Makeup",
    description:
      "Refined makeup artistry crafted for modern elegance, special occasions, and editorial poise.",
    note: "Portfolio and lookbook imagery will be published here soon. Call us directly to reserve your date.",
    ctaLabel: "Book a makeup appointment",
  },
  nails: {
    slug: "nails",
    eyebrow: "04 — SERVICES",
    title: "Nails",
    description:
      "Clean, sculptural nail care, refined finishes, and understated artistry in a calm studio setting.",
    note: "Our complete nail care menu is coming soon. Call the salon to schedule your visit.",
    ctaLabel: "Book a nail appointment",
  },
  bridal: {
    slug: "bridal",
    eyebrow: "BRIDAL AT ÉLEVÉ",
    title: "Bridal",
    description:
      "Bespoke bridal beauty experiences led by over seven years of professional industry expertise.",
    note: "Private bridal consultations are arranged by telephone and in-salon appointments in Bhuj.",
    ctaLabel: "Enquire for bridal",
  },
  collections: {
    slug: "collections",
    eyebrow: "CURATED EDIT",
    title: "Collections",
    description:
      "Seasonal beauty edits and signature salon rituals curated for Bhuj.",
    note: "Our seasonal collections are currently being curated and will be unveiled here.",
    ctaLabel: "Speak with the salon",
  },
  academy: {
    slug: "academy",
    eyebrow: "LEARN · CREATE · ELEVATE",
    title: "ÉLEVÉ Academy",
    description:
      "Explore the art and profession of beauty with guidance rooted in over seven years of industry practice.",
    note: "Course schedules and batch enquiries are handled directly by our academy desk via telephone.",
    ctaLabel: "Enquire about courses",
  },
  "our-work": {
    slug: "our-work",
    eyebrow: "SALON ARCHIVE",
    title: "Our Work",
    description:
      "Authentic transformations and real studio work photographed at ÉLEVÉ, Bhuj.",
    note: "As a newly opened destination, our verified client transformation gallery is being documented and will appear here without retouched or fabricated imagery.",
    ctaLabel: "Book your transformation",
  },
  about: {
    slug: "about",
    eyebrow: "THE HOUSE OF ÉLEVÉ",
    title: "About Us",
    description:
      "A newly established luxury beauty salon and academy in Bhuj, Gujarat, founded on over seven years of dedicated beauty expertise.",
    note: "A Little Luxury. A Lot of Beauty. Visit us in Bhuj or call to arrange your appointment.",
    ctaLabel: "Call ÉLEVÉ",
  },
  reviews: {
    slug: "reviews",
    eyebrow: "CLIENT PERSPECTIVES",
    title: "Reviews",
    description:
      "Verified client feedback and Google Business Profile reviews will be displayed here.",
    note: "ÉLEVÉ has recently opened in Bhuj. Authentic client reviews will be published here as they are received.",
    ctaLabel: "Book an appointment",
  },
  offers: {
    slug: "offers",
    eyebrow: "SEASONAL PRIVILEGES",
    title: "Offers",
    description:
      "Current salon privileges and seasonal invitations from ÉLEVÉ, Bhuj.",
    note: "Call our reception desk to learn about current in-salon privileges and seasonal availability.",
    ctaLabel: "Call for current offers",
  },
  contact: {
    slug: "contact",
    eyebrow: "VISIT & APPOINTMENTS",
    title: "Contact",
    description:
      "Appointments at ÉLEVÉ are arranged personally by telephone and in-salon visits in Bhuj, Gujarat.",
    note: "Tap below to open your phone dialler and speak directly with our reception desk.",
    ctaLabel: "Call to book",
  },
};
