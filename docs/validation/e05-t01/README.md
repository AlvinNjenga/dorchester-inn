# E05-T01 homepage composition

Implemented 3 November 2026. The homepage now extends the E04 slice with a static gallery preview, three featured rooms, Lounge/Massage Chair/Bar service cards, conditional approved feedback, and a blog introduction/link ready for E09-T04. Header, footer, router, palette and shared card implementations are unchanged. No dependencies or shadcn primitives were needed for this static composition.

## Content and reference decisions

- Reused `rooms` and `serviceCatalogue`; prices and practical details remain governed by [catalogue decisions](../../CATALOGUE_CONTENT_DECISIONS.md). No new operational facts or promotional schedule were inferred.
- Gallery uses three existing original-site photographs: the Basic lead image, Basic photograph 5 (folded towels/checked bedding, visually inspected for alt text), and the shared Standard/Deluxe lead image. Dimensions are 1024 × 768. Sources and ownership limits remain in [room image audit](../../ROOM_IMAGE_AUDIT.md) and its linked JSON. No new downloads were needed.
- Homepage selections/copy and the empty approved-feedback list live in `src/content/home.ts`. Gallery entries can be reused by the later Gallery page. Feedback renders only when approved quotations and attribution are supplied; currently there is no heading, empty wrapper or reserved space.
- Reviewed the saved [desktop reference](../../reference/kinsley/homepage-1440.png) and [reference notes](../../reference/kinsley/README.md), including the documented supplemental carousel patterns. The composition follows gallery → rooms → services → feedback (when supplied) → publications. Existing hero/amenities/story remain first.
- Deliberate adaptations: static 1/2/3-column grids instead of carousels for this ticket; room photography instead of resort images; established navy/gold/ivory and serif typography; no duplicate benefits/counters; no unapproved feedback; compact blog invitation instead of fabricated article cards or an endless loading state. Gallery controls/lightbox remain E05-T02, the full Gallery route E05-T04, and live news E09-T04. No decorative blank carousel regions were reproduced.

## Verification

- Production TypeScript/Vite build and ESLint: PASS.
- [Browser checker](check-home.cjs), [results](results.json): PASS in installed headless Chrome at 390/768/1440/1600px. All homepage images decoded; grids use 1/2/3 columns; no horizontal overflow; one H1 with section H2/card H3 structure; no uncaught page errors.
- 44 keyboard Enter journeys and 16 pointer journeys passed. Checks cover booking, gallery, rooms, services, blog, all room details, Lounge, Massage Chair and Bar. Destination headings load and browser Back returns to home. These verify routing, not completed destination content or external delivery.
- Doubled root font size at 390px: no overflow. All image requests deliberately blocked: descriptions/actions remain present and layout has no overflow. Reduced motion: action transition duration is zero.
- Visually inspected [1440px](home-1440.png) and [390px](home-390.png) full-page captures against the saved reference structure. Desktop sections align to the shared container; mobile content stacks in reading order. Service-photo placeholders are visibly labelled. Additional captures: [768px](home-768.png), [1600px](home-1600.png).

## Missing inputs and limits

| Item | Status / consequence |
|---|---|
| Lounge, Massage Chair, Bar photos | Owner input pending. Existing ServiceCard development placeholders are retained and labelled. Must be resolved before launch. No substitute venue photos used. |
| Guest feedback | No approved quotation/attribution found in the existing content records. Entire optional section is omitted. Owner must approve text and attribution before entries are added. No stars, portraits or verification claims invented. |
| Latest publications | Heading/introduction/blog link implemented; no API request or article cards. E09-T04 owns live data and loading/empty/error behaviour. |
| Gallery behaviour/full collection | Static preview links correctly to the current Gallery placeholder. No clickable-photo affordance or inactive carousel controls. E05-T02/E05-T04 own these features. |
| Destination content | Booking, room, service, bar, blog and gallery routes still contain previously assigned placeholders. Link verification does not complete those tickets. |
| Existing facts/assets | Shared Standard/Deluxe photograph does not prove distinct rooms; separate Deluxe photos, tax/meal details and promotion schedules remain unconfirmed. Existing user-authorized source reuse is not independent licensing verification. |
| Focus visibility | Existing ringless gold focus treatment remains a documented limitation from E04-T04, not an accessibility pass. No shared focus styling was changed. |
| Broader verification | No screen-reader, real touch, Safari/Firefox, forced colours, real browser zoom, production hosting, Lighthouse or delivery test. Automated focus/Enter journeys establish reachability only. |
| Environment | Git unavailable on PATH and not at the common Program Files location; no Git diff/status claim. PowerShell blocks npm.ps1, so checks use npm.cmd with installed Node on PATH. No policy was changed. |

## Reproduce

Put `C:/Users/alvin/AppData/Local/Author Software/nvm/installs/v26.12.0` on PATH, then run `npm.cmd run build` and `npm.cmd run lint`. Start Vite on `127.0.0.1:5173`. Set `NODE_PATH` to the existing `C:/Users/alvin/AppData/Local/Temp/dorchester-routing-check/node_modules`, then run `node docs/validation/e05-t01/check-home.cjs`. The browser checker uses the installed Playwright Core and Chrome; it installs nothing.
