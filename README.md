# SizeSync

**One body. Every brand. Your fit, in sync.**

India-first sizing intelligence for Gen Z and young adults.

## Current status
Early implementation scaffold:
- Responsive Next.js landing page.
- Measurement profile editor and Supabase data adapter, awaiting account-session integration.
- Typed recommendation engine foundation.
- Initial recommendation unit tests.
- Supabase schema migration with row-level security.
- Product, architecture and API documentation.

This is not yet a production-ready sizing service. Account-session integration, retailer data ingestion, product catalogue UI and validated garment-ease logic remain to be implemented.

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

The landing page works without Supabase credentials. The profile editor requires a configured Supabase project and an application session integration. Until that integration is supplied, it displays an unavailable state and does not save measurements locally.

## Tests
```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```

## Supabase setup
1. Create a Supabase project.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`. Keep this file out of Git.
3. Apply `supabase/migrations/0001_initial_schema.sql`.
4. Connect the application’s existing account-session provider to `ProfileEditor` in `src/app/profile/page.tsx`. No account provider is currently present in this repository. The editor accepts a Supabase `Session` and uses the browser client for profile storage. The client and session must belong to the same Supabase project and account. Until this is integrated, profile persistence cannot be exercised in the app.

The editor loads `body_profiles` by the session user ID and upserts on `user_id`. Measurements use centimetres and the limits in the initial migration. The existing schema permits nullable measurements, while the editor requires all six when saving. No schema migration is needed for this editor.

## Important data rules
- Never treat garment dimensions as body-size ranges.
- Store source URLs and verification timestamps for sizing records.
- Mark sample or unverified data clearly.
- Do not market recommendations as guaranteed fit.

## Roadmap
See `docs/PRD.md`, `docs/ARCHITECTURE.md` and `docs/API.md`.
