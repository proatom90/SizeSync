# SizeSync

**One body. Every brand. Your fit, in sync.**

India-first sizing intelligence for Gen Z and young adults.

## Current status
Early implementation scaffold:
- Responsive Next.js landing page.
- Manual measurement profile prototype (local browser storage only).
- Typed recommendation engine foundation.
- Initial recommendation unit tests.
- Supabase schema migration with row-level security.
- Product, architecture and API documentation.

This is not yet a production-ready sizing service. Authentication, persistent profile APIs, retailer data ingestion, product catalogue UI and validated garment-ease logic remain to be implemented.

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

The landing page works without Supabase credentials. The profile prototype saves to local browser storage only.

## Tests
```bash
npm test
```

## Supabase setup
1. Create a Supabase project.
2. Add project URL and anon key to `.env.local`.
3. Apply `supabase/migrations/0001_initial_schema.sql`.
4. Implement server-side profile routes before storing real user data.

## Important data rules
- Never treat garment dimensions as body-size ranges.
- Store source URLs and verification timestamps for sizing records.
- Mark sample or unverified data clearly.
- Do not market recommendations as guaranteed fit.

## Roadmap
See `docs/PRD.md`, `docs/ARCHITECTURE.md` and `docs/API.md`.
