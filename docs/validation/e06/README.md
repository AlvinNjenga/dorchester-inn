# Epic 06 implementation and verification

5 November 2026. All nine active tickets have a supported-content implementation. Retired E06-T04/T05 remain retired. The owner confirmed in this chat that missing content/assets are not currently available and instructed us to continue with supported content. This permits useful conservative pages; it does not establish missing facts or satisfy every original completion criterion.

## Ticket breakdown

| Ticket | Actionable sequence | Verification record |
|---|---|---|
| E06-T01 | Reuse the catalogue → compose three cards → show approved rates and comparison caveats → add preference links → verify each destination | [Rooms](E06-T01.md) |
| E06-T02 | Reuse service data → compose cards → add factual amenities → connect both details and bar → verify destinations | [Services](E06-T02.md) |
| E06-T03 | Select supported identity copy and original photos → compose alternating mosaics → add address and onward actions → compare saved reference structure | [About](E06-T03.md) |
| E06-T06 | Extend shared room records → create slug-driven template → connect five Basic photos/lightbox → render features/rate → connect request/related rooms → verify invalid slug | [Basic/template](E06-T06.md) |
| E06-T07 | Select Standard record/photos → reuse template → preserve Standard preference → document unconfirmed meal distinction → verify links | [Standard](E06-T07.md) |
| E06-T08 | Select Deluxe record/shared source photos → render approved rate → omit invented premium features → preserve preference → document missing inclusions | [Deluxe](E06-T08.md) |
| E06-T09 | Inspect source FAQ once → group supported answers → divert uncertain policies to staff → implement native disclosures → verify keyboard/state | [FAQs](E06-T09.md) |
| E06-T10 | Connect existing Lounge record to shared detail layout → display included access → add direct phone → verify breadcrumbs/cards → record missing photo/access details | [Lounge](E06-T10.md) |
| E06-T11 | Connect Massage Chair record → show duration/guest discount → omit unconfirmed charges/benefits → add phone → verify breadcrumbs/cards → record missing photo/instructions | [Massage Chair](E06-T11.md) |

## Design and scope

No requests were sent to Kinsley. Used existing local About/FAQ/homepage captures and supplied room-card references. Title/breadcrumb bands, framed cards, generous section spacing, alternating story blocks and established Dorchester palette/fonts are retained. About deliberately substitutes factual property mosaics for the demo manager quote, video, team and testimonials. Missing service photographs are omitted rather than replaced with misleading room/demo photos. Service cards remain ready to accept catalogue images. Native `details`/`summary` meets this simple FAQ interaction; considered installed shadcn and retained the existing Dialog lightbox without adding dependencies. Header/navigation implementation is unchanged.

The booking route received the minimum functional phone/email handoff necessary to verify E06 preference journeys. It accepts only catalogue room slugs and encodes email subject/body. This does not complete E08: original form handoffs, delivery, date transfer and hosting remain there. No email or call was sent.

## Content sources and decisions

- Local [catalogue decisions](../../CATALOGUE_CONTENT_DECISIONS.md), [image audit](../../ROOM_IMAGE_AUDIT.md) and [content map](../../content-map.md) remain authoritative for owner-approved prices, service facts and image associations.
- Read the original [Basic](https://dorchesterinnke.com/basic-double-room/), [Standard](https://dorchesterinnke.com/standard-double-room/) and [FAQ](https://dorchesterinnke.com/frequently-asked-questions/) once through the web reader. Deluxe returned a cache miss; no retry. No new images downloaded. Source prices do not override the approved catalogue.
- Basic and Standard source descriptions support double bed, ensuite and refreshments. Owner confirmation is still needed for meals/taxes and current operational details. Deluxe features are not inferred from its name or shared imagery.
- FAQ migration disposition: location → address; accommodation → room comparison; reservations → staff-confirmed request; dining → bar/restaurant with meal arrangements confirmed by staff; dietary needs → ask staff; payment, check-in/out and cancellation → confirmation required; transfers, excursions and transport → staff enquiry; Wi-Fi, laundry, towels/toiletries and luggage → packing enquiry. Breakfast, curfew, safety assurances, exact transfer notice, laundry charges and free-storage guarantees are not republished. The source’s blanket breakfast statement conflicts with unresolved tier inclusions. No binding operational policy is invented.

## Verification

The checker, results and screenshots are stored alongside this file. See the final results and per-ticket records for completed runs. Local Chrome only; no screen reader, real hardware, Safari/Firefox, email delivery, live availability, hosted refresh or owner approval is claimed. Text resizing uses a doubled root font, not browser zoom. Existing non-Epic-6 pages may remain labelled placeholders.

Reproduce with installed Node v26.12.0. `npm.cmd` was unavailable in this shell; run its underlying tools directly:

```powershell
$nodePath = 'C:/Users/alvin/AppData/Local/Author Software/nvm/installs/v26.12.0/node.exe'
& $nodePath node_modules/typescript/bin/tsc -b
& $nodePath node_modules/vite/bin/vite.js build
& $nodePath node_modules/eslint/bin/eslint.js .
& $nodePath node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5177
# In a second terminal:
$env:NODE_PATH = 'C:/Users/alvin/AppData/Local/Temp/dorchester-routing-check/node_modules'
& $nodePath docs/validation/e06/check-epic.cjs
```

For a production run use Vite preview on port 4177, set `E06_BASE=http://127.0.0.1:4177` and `E06_OUTPUT=docs/validation/e06/production`. Build output and runtime warnings are different: Vite's plugin-timing advisory is informational.

## Final results

- Strict TypeScript, Vite production build and ESLint pass. No dependencies added.
- Development and local production checker: 36 page/width checks each, 12 room preference/lightbox/email journeys and two invalid-slug checks; no page errors or console warnings.
- Ten native FAQ disclosures per width pass Enter/Space state checks. Service cards reach both detail routes and Our bar. Images decode with alt text. Action keyboard outlines are visible.
- Invalid preference text never enters the email handoff. At 320px with doubled root text, Rooms, FAQs, Deluxe and Massage Chair have no horizontal overflow. Blocked-image Basic/lightbox remains dismissible with email contact usable.
- Visually inspected mobile Rooms/FAQ/Massage Chair and desktop About/Basic/Services captures against saved reference-derived patterns: readable stacking, consistent gutters, framed photography and no clipping. Missing service imagery remains a deliberate visible simplification.
- Three tickets checked complete (T01/T03/T06); six have useful working implementations but retain open content/asset criteria. Epic 06 is therefore not falsely marked fully complete. E08 delivery and E10/E11 broad audit/hosting work remain separate.

Final Rooms refinement exposes source-backed feature lists on the comparison cards and aligns the request buttons across desktop columns. Verified final listing visually at 1440px. The final checker also follows each listing detail link and its Rooms breadcrumb at every width. A development run interrupted by a source-file hot reload was discarded and rerun after edits stopped; production completed without that interruption. `git diff --check` passes.
