# ÉLEVÉ — Production Deployment & Operations Guide

## 1. Hosting & Serverless Filesystem Warning
- Deploy to a Node.js-compatible host (e.g. Vercel, Railway, Render, or a VPS).
- **Important**: Ephemeral serverless filesystems (such as Vercel Serverless Functions) do **not** persist writes to `data/eleve-cms.json` or `public/uploads/`. In production, you **must** configure Supabase (`ELEVE_CMS_BACKEND=supabase`) so all CMS records and uploaded images persist in PostgreSQL and Supabase Storage (`eleve-media`).

## 2. Environment Variables
Set these in your hosting provider's encrypted environment settings:
- `NEXT_PUBLIC_SITE_URL` — Canonical production domain (e.g. `https://elevebhuj.in`)
- `NEXT_PUBLIC_SALON_PHONE_DISPLAY` — Confirmed salon phone number
- `NEXT_PUBLIC_SALON_PHONE_E164` — Confirmed E.164 number (`+91...`)
- `ELEVE_CMS_BACKEND=supabase`
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon/public key
- `SUPABASE_SERVICE_ROLE_KEY` — **Server-only** service role key (never prefix with `NEXT_PUBLIC_`)
- `ELEVE_SESSION_SECRET` — Strong random 32+ character secret (`openssl rand -hex 32`)
- `ELEVE_ADMIN_EMAIL` — Owner sign-in email
- `ELEVE_ADMIN_PASSWORD` — Strong owner passphrase (min 8+ chars)

## 3. Database & Storage Setup
1. Execute `supabase/migrations/001_initial_schema.sql` via `supabase db push` or the Supabase SQL Editor.
2. Verify Row Level Security (RLS) is enabled on all 7 tables and the `eleve-media` storage bucket exists.
3. Configure daily automated PostgreSQL backups in Supabase (Point-in-Time Recovery recommended).

## 4. Domain & HTTPS
1. Point your custom domain DNS (`A` / `CNAME`) to the hosting provider.
2. Enforce HTTPS-only traffic (required so `HttpOnly` + `Secure` admin session cookies are always transmitted over TLS).
3. Update `NEXT_PUBLIC_SITE_URL` to match the final HTTPS domain so `/sitemap.xml`, `/robots.txt`, and Open Graph canonicals resolve accurately.
