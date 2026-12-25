# API Contract (planned)

All endpoints require an authenticated user except public catalogue reads.

## Profile storage

The current application uses `src/lib/profile/store.ts` to read and upsert `body_profiles` through the Supabase client. The editor requires an application-provided Supabase session. Account integration is still pending. No HTTP profile routes are implemented.

The following routes remain planned.

## GET /api/profile
Returns the authenticated user's body profile.

## PUT /api/profile
Upserts measurements and fit preference. Units are centimetres. Validate numeric bounds server-side.

## GET /api/brands
Lists supported retailers and data coverage.

## GET /api/products?brand=&category=&q=
Searches the verified/available catalogue.

## GET /api/products/:id
Returns product metadata and available size options with source provenance.

## POST /api/recommendations
Request:
```json
{
  "productId": "uuid",
  "profileId": "uuid"
}
```
Response:
```json
{
  "recommendedSize": "M",
  "alternativeSize": "L",
  "confidence": "medium",
  "reasons": ["Chest and waist are within the published body ranges."],
  "warnings": ["Shoulder measurements are not available in this chart."],
  "dataQuality": "partially_verified"
}
```

## POST /api/feedback
Accepts product ID, selected size, fit result (`too_small`, `perfect`, `too_large`) and optional note.
