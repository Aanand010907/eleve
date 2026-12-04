# Supabase Cloud Setup Guide

When ready to move from the local file-backed CMS (`data/eleve-cms.json`) to Supabase Cloud:

1. Create a new Supabase project.
2. Run `supabase/migrations/001_initial_schema.sql` in the Supabase SQL Editor (or via `supabase db push`).
3. Create an owner user in **Authentication -> Users**.
4. Set the environment variables in `.env.local` or your hosting provider:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ELEVE_SESSION_SECRET` (32+ random characters)
   - `ELEVE_ADMIN_EMAIL`
   - `ELEVE_ADMIN_PASSWORD`
5. Never expose `SUPABASE_SERVICE_ROLE_KEY` or `ELEVE_SESSION_SECRET` to client-side code.
