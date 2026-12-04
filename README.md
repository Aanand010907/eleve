# ÉLEVÉ — Salon & Academy (Bhuj, Gujarat)

Official website for **ÉLEVÉ**, a luxury beauty salon and academy located in Bhuj, Gujarat, India.

> **A Little Luxury. A Lot of Beauty.**

## Architecture Overview

- **Framework**: Next.js 16 (App Router) with React 19 and TypeScript (`strict: true`)
- **Styling**: Tailwind CSS v4 + custom editorial CSS tokens (`src/styles/tokens.css`, `src/styles/editorial.css`)
- **Typography**: `Cormorant Garamond` (editorial display serif) & `Plus Jakarta Sans` (supporting sans-serif) hosted locally via `next/font/google`
- **Motion**: GSAP with `ScrollTrigger`, respecting `prefers-reduced-motion`
- **Icons**: `lucide-react`

### Directory Structure

```text
src/
├── app/                    # App Router pages & global layout
│   ├── hair/               # Preliminary route
│   ├── skin/               # Preliminary route
│   ├── makeup/             # Preliminary route
│   ├── nails/              # Preliminary route
│   ├── bridal/             # Preliminary route
│   ├── collections/        # Preliminary route
│   ├── academy/            # Preliminary route
│   ├── our-work/           # Preliminary route
│   ├── about/              # Preliminary route
│   ├── reviews/            # Preliminary route
│   ├── offers/             # Preliminary route
│   ├── contact/            # Preliminary route
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx            # Approved 5-section homepage
├── components/
│   ├── layout/             # AnnouncementBar, SiteHeader, SiteFooter, SiteShell
│   ├── navigation/         # NavigationOverlay (accessible full-screen menu)
│   ├── pages/              # PreliminaryPage template
│   ├── sections/           # HeroSection, ServicesSection, ExperienceSection, AcademySection, ClosingAppointmentSection
│   ├── typography/         # EditorialText primitives
│   └── ui/                 # AppointmentButton (tel: URI)
├── config/
│   ├── assets.ts           # Central asset manifest & placeholder metadata
│   ├── business.ts         # Central business & telephone configuration
│   ├── navigation.ts       # Navigation destinations
│   └── services.ts         # Homepage services & preliminary page copy
├── lib/
│   ├── animations.ts       # GSAP reveal utilities
│   └── future/             # Contracts for planned future modules
└── styles/
    ├── editorial.css       # Editorial layout & frame rules
    └── tokens.css          # Brand colour & rhythm tokens
```

## Configuration

Copy `.env.example` to `.env.local` to override the default salon telephone number when confirmed by the owner:

```bash
NEXT_PUBLIC_SALON_PHONE_DISPLAY="+91 84908 18143"
NEXT_PUBLIC_SALON_PHONE_E164="+918490818143"
```

All `Book Now` and `Book an appointment` CTAs read from `src/config/business.ts` and emit `tel:` URIs.

## Asset Replacement

Development uses clearly identified local SVG placeholders in `public/images/placeholders/`.
To replace them with final photography without touching layout components:

1. Place optimised `.webp` or `.jpg` files at the `replacementPath` listed in `src/config/assets.ts`.
2. Update `src` and set `isPlaceholder: false` in `src/config/assets.ts`.

## Commands

```bash
npm install
npm run dev      # Start development server
npm run lint     # Run ESLint
npx tsc --noEmit # Run TypeScript type check
npm run build    # Production build
npm run start    # Start production server
```
