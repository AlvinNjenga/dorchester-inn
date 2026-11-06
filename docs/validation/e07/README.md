# Epic 07 implementation and verification

5 November 2026. Two active tickets: [Our bar](E07-T01.md) and [Cocktail happy hour](E07-T04.md). Each record includes actionable steps, issues and missing inputs.

No network requests were sent to the reference website or original website. Used existing local Kinsley captures and Dorchester content decisions/audits. Bar photography remains missing, so E07-T01 stays unchecked. E07-T04 uses its expressly permitted no-confirmed-offer state; it is checked only after verification passes. No package dependencies, shared navigation or theme changes.

## Reproduce

Use installed Node v26.12.0 to run node_modules/typescript/bin/tsc -b, node_modules/vite/bin/vite.js build and node_modules/eslint/bin/eslint.js . Start Vite preview on port 4187, then run docs/validation/e07/check-epic.cjs from the project root. The checker reuses Playwright Core at the previously installed temporary routing-check path and installed Chrome; no dependency was added. Set E07_BASE/E07_OUTPUT to change the local origin/output location.

Screenshots and results.json are saved here. Headless Chrome covers four widths, keyboard/pointer journeys, local refresh, inactive content, direct contact URLs and doubled root text at 320px. It does not establish actual email delivery, live business availability, screen-reader behaviour, Safari/Firefox, real touch hardware, browser zoom or hosted routing.

The workspace permission change required explicit filesystem approval for applying changes and verification output. This is an environment constraint, not a project-code failure.

## Completed checks

Strict TypeScript, production build and ESLint pass. Production Chrome checks passed eight page/width views and four cross-page journey sets, Home/Services promotion wording, direct reload and 320px doubled-text views. No browser page errors or console warnings. See results.json and screenshots. Visual inspection follows separately. T04 complete; T01 remains open for approved bar photography.

Visual review completed: inspected both pages at 390px and 1440px. Text, breadcrumbs and actions remain readable, mobile cards stack, desktop cards form three columns, and no clipping was observed. Text-only bar story is the recorded deviation pending approved photography. Existing saved Kinsley About/homepage patterns informed the layout; no reference-site requests were made.
