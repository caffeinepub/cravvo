# Specification

## Summary
**Goal:** Replace all marketing site logo usage with the new Cravvo logo asset.

**Planned changes:**
- Ensure `frontend/public/assets/generated/cravvo-logo-v2.dim_512x160.png` exists and is used as the single source of truth for the Cravvo logo.
- Update the marketing site header to render the logo from `/assets/generated/cravvo-logo-v2.dim_512x160.png`.
- Update the marketing site footer to render the logo from `/assets/generated/cravvo-logo-v2.dim_512x160.png`.
- Remove any remaining references to older Cravvo logo asset paths across marketing components.

**User-visible outcome:** The marketing site header and footer display the updated Cravvo logo consistently, rendering crisply on light/dark backgrounds and scaling correctly without distortion.
