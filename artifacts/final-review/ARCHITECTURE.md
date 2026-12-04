# ÉLEVÉ — System Architecture

## 1. Dual-Experience Frontend Architecture
- **Desktop & Tablet (`768px+`)**: Asymmetric editorial layouts, landscape campaign photography (`16:10` hero, `4:3` academy), GSAP `ScrollTrigger` choreography (`1024px+`), `Lenis` smooth scrolling (`1024px+`), and a custom `OGL` GLSL champagne-silk WebGL canvas (`ChampagneSilkCanvas.tsx`, `1024px+` with fine pointer).
- **Mobile (`< 768px`)**: Art-directed portrait photography (`3:4` hero, `4:5` academy) via `<ArtDirectedImage />` (`next/image` `getImageProps`), swipeable service collection (`IntersectionObserver` slide tracking), `IntersectionObserver`-driven sticky appointment bar, and a thumb-reachable mobile navigation overlay.
- **Zero Mobile GPU Overhead**: `useDesktopCapabilities()` gates `OGL`, `Lenis`, and `ScrollTrigger` so mobile devices never download or initialize desktop graphics modules.

## 2. Backend & Content Management
- **Database Schema**: `supabase/migrations/001_initial_schema.sql` defines 7 tables (`business_settings`, `services`, `portfolio_items`, `academy_courses`, `offers`, `testimonials`, `analytics_events`) with Row Level Security policies and the `eleve-media` storage bucket.
- **Server Repository**: `src/lib/cms/store.ts` provides a unified server-only API backed by local persistent JSON (`data/eleve-cms.json`) when cloud Supabase credentials are not configured.
- **Authentication**: `src/lib/auth/session.ts` issues HMAC-SHA256 signed `HttpOnly` session cookies (`eleve_admin_session`) with rate-limited login (`/api/admin/login`) and server-side verification on `/admin` and `/api/admin/**`.
- **Image Pipeline**: `/api/admin/upload` validates MIME type and file size (max 15 MB), preserves untouched masters in `data/masters/`, applies optional crop/rotation/lighting via `sharp`, strips EXIF/GPS metadata, and writes optimized WebP derivatives to `public/uploads/`.

## 3. Security & SEO
- Security headers and CSP configured in `next.config.ts`.
- `/sitemap.xml` (`src/app/sitemap.ts`), `/robots.txt` (`src/app/robots.ts`), per-page canonical URLs, Open Graph metadata, and `BeautySalon` JSON-LD (`src/components/seo/LocalBusinessJsonLd.tsx`).
