# SizeSync Architecture

## Architecture style
Modular monolith for the MVP. One Next.js deployment, PostgreSQL via Supabase, and a shared recommendation package. Extract services only when scale or team boundaries justify it.

## Modules
- Identity: Supabase Auth.
- Profile: private body measurements and fit preference.
- Catalogue: brands, products, categories and retailer adapters.
- Sizing data: size options, measurement type, provenance and verification.
- Recommendation: deterministic scoring and explanation.
- Feedback: user-reported fit outcomes.
- Extension: later client consuming the same API.

## Critical measurement distinction
`body_range` means a size chart specifies the body measurements intended for that labelled size. `garment` means the dimensions describe the physical garment. Garment dimensions must not be compared directly with body measurements without an ease model and garment/category-specific rules.

## Recommendation lifecycle
1. Validate profile values and units.
2. Resolve product category and sizing chart.
3. Reject incompatible or insufficient data.
4. Score each available size using category-specific weighted dimensions.
5. Apply fit preference only when calibrated garment/ease data exists.
6. Return ranked sizes, explanation, confidence and data-quality warnings.
7. Capture user feedback for evaluation.

## Privacy
Body measurements are personal data. Use row-level security, least-privilege access, TLS, explicit consent, retention/deletion controls and no public profile endpoints. Do not store body photos in the MVP.
