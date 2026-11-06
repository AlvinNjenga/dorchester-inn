# E05-T03 homepage fidelity and resilience

Implementation and engineering review: 3 November 2026. **Owner visual approval received 3 November 2026; E05-T03 is complete.** Live news integration remains E09-T04. This report does not claim launch readiness or approval of missing assets.

## Review images

| Width | Before | Final production preview |
|---|---|---|
| 390px | [Baseline](before-390.png) | [Mobile homepage](production/home-390.png) |
| 768px | [Baseline](before-768.png) | [Tablet homepage](production/home-768.png) |
| 1440px | [Baseline](before-1440.png) | [Desktop homepage](production/home-1440.png) |
| 1600px | [Baseline](before-1600.png) | [Wide homepage](production/home-1600.png) |

Reference: [desktop](../../reference/kinsley/homepage-1440.png), [mobile](../../reference/kinsley/homepage-390.png), [gallery](../../reference/kinsley/kinsley-first-carousel.png), [rooms](../../reference/kinsley/kinsley-second-carousel.png), [feedback](../../reference/kinsley/kinsley-third-carousel.png). Supplemental references establish desktop appearance, not mobile behaviour. Some original full-page reference carousel regions are blank; those gaps are not visual targets.

## Ordered implementation outcomes

1. **Baseline:** inspected current homepage/components, recorded earlier missing inputs and ran the existing production build/lint successfully. Captured the unchanged page at all four widths; [baseline metrics](baseline.json) record sections, crop positions and geometry.
2. **Full-page comparison:** reviewed reference and current desktop/mobile layouts, with tablet review and wide-width geometry checks. The hero/overlap/story composition, alternating white/ivory bands, shared container and 48px mobile/80px desktop section padding already provide consistent rhythm. Retained these rather than introducing arbitrary per-section offsets.
3. **Spacing fix:** existing service-photo placeholders reserved a full portrait-photo area. Missing-photo cards now use a compact content-driven panel with a 176px minimum at normal text size. Approved photos, when supplied, still use the existing 3:4 portrait treatment. This reduces the service section by approximately 795px on mobile, 498px at tablet and 314px on desktop before the further mobile padding change. Labels remain explicit development placeholders.
4. **Crops:** visually reviewed hero, stories, gallery and room cards, including [mobile hero](production/hero-390.png), [desktop hero](production/hero-1440.png), and gallery regression images. Kept centred crops: beds and identifying room details remain visible. Gallery lightbox continues to contain the full image. The hero's 1280px source remains a wide/high-density quality limitation; no unsupported exterior or resort image was substituted.
5. **Wrapping/stacking:** retained image-first mobile stories, one/two/three-column catalogue grids and responsive gallery behaviour. Reduced mobile card-body padding from 16px to 12px and card-action horizontal padding from 24px to 12px, preserving the established typography, colours and minimum action height. This leaves more room for labels at enlarged text sizes. Checked 320/375/390px at doubled root font size plus an injected long heading; text wraps without clipping or horizontal overflow. Extremely long headings can break within a word at this stress size; screenshots record the actual result rather than claiming an ideal typography pass at every text size.
6. **News resilience:** extracted `HomePublications`, keeping its heading and Blog link outside a local render-error boundary. A failing optional news renderer now shows a contained message rather than replacing the homepage with the route error screen. Added development-only `/__home-sample/loading`, `/__home-sample/empty` and `/__home-sample/error` routes. Loading uses stable, nonanimated placeholder cards; empty uses explicit text; error deliberately throws inside the real boundary. No public loading state, article data, API request or fake subscription was added.
7. **Interactions:** checked homepage keyboard/pointer destinations and reran the existing gallery/lightbox suite against production preview. Gallery, booking and Services remain usable in every news fixture; only the news section/footer position changes. Missing feedback still produces no heading, wrapper or reserved blank area.
8. **Intentional differences:** recorded below. No global theme, shared header/navigation, route-transition behaviour, focus styling or dependencies were changed.
9. **Evidence/approval:** build/lint and development/production checks passed; screenshots and limits are saved here. Owner visual approval was received 3 November 2026. Missing photography still requires a later review of those eventual crops/layouts.

## Verification

- **Build/lint:** TypeScript, Vite production build and ESLint passed before and after the implementation. The final import-order cleanup is behaviour-neutral.
- **Homepage:** [checker](check-home.cjs), [development results](results.json), [production results](production/results.json). At 390/768/1440/1600px: decoded images, no horizontal overflow, one H1, expected section H2/card H3 hierarchy, 44 keyboard destinations and 24 pointer destinations per run. Browser Back returns to home. Another four pointer destinations work with all image requests blocked. No uncaught page errors.
- **News fixtures:** loading/empty/error checked at 390/1440px; 18 additional keyboard journeys, six gallery open/close checks, no global busy state and unchanged geometry in all preceding homepage sections. The deliberate render error is caught by the section boundary; React's development console reporting of that intentional exception is expected. This is not a live API-outage test.
- **Production exclusion:** development fixture route shows the normal 404 recovery in production; a search of generated assets finds no fixture route/component or intentional-error string. Development tools are absent from the production layout (84px height difference from development captures).
- **Gallery regression:** [results](gallery-regression/results.json), using the E05-T02 checker with a separate output directory. Four widths; Enter/Space opening; arrows/bounds; Tab/Shift+Tab containment; Escape/Close focus return; background hiding; viewport fit; emulated touch swipe without accidental opening; reduced-motion carousel/dialog; enlarged modal text; failed-image navigation. No page errors or warnings.
- **Text/failure:** doubled root font at 320/375/390px and longer room heading have no horizontal overflow. [320px](production/text-200-320.png), [375px](production/text-200-375.png), [390px](production/text-200-390.png), [image outage](production/images-unavailable.png). Text resizing is not a real browser-zoom audit. Image-outage checks assert usable actions, not attractive broken-image rendering everywhere.
- **Contrast:** unchanged navy `#14243A` on gold `#FCC95E` is 10.17:1; muted `#555B64` on ivory `#F7F4ED` is 6.23:1 and on white 6.85:1. Calculated using WCAG relative luminance. Hero overlay bound remains the 6.57:1 recorded in E04-T04. These are selected combinations, not a full contrast audit.

Development fixture images: [loading mobile](news-loading-390.png), [empty mobile](news-empty-390.png), [error mobile](news-error-390.png), [loading desktop](news-loading-1440.png), [empty desktop](news-empty-1440.png), [error desktop](news-error-1440.png).

## Deliberate adaptations

| Reference feature | Dorchester decision |
|---|---|
| Resort hero, availability form and decorative rating | Actual budget-guesthouse room photo, honest stay-request/phone actions and staff-confirmation wording. No rating or implied live availability. |
| Blue/aqua theme and sans headings | Agreed navy/gold/ivory palette, Cormorant headings and Inter body. |
| Large centred gallery with partial neighbours | Existing 1/2/3 visible-photo carousel, descriptive labels, bounded controls and accessible lightbox. |
| Room carousel, occupancy/size metadata | Three actual tiers in a responsive grid, approved fixed USD/KES nightly prices; unconfirmed occupancy/size omitted. |
| Tall photographic services | Compact labelled missing-photo state until approved service images arrive; portrait layout retained for supplied images. |
| Counters, portraits, ratings and quotations | Unsupported counters omitted; feedback remains absent without approved quotations/attribution. |
| Three publication cards | Compact Blog introduction/link in the actual homepage; fixtures exercise future layout/error isolation. Real posts, API states and retry remain E09-T04. |

## Remaining inputs and limitations

- **Approval:** the owner approved the static homepage on 3 November 2026; the backlog ticket is complete. Approval does not resolve the missing assets or live-news dependency below. No deployment was performed.
- **Photos:** Lounge/Massage Chair/Bar photographs, higher-resolution hero and separate Deluxe photos remain unavailable. Do not interpret repeated Standard/Deluxe imagery as proof of different physical rooms. Existing source-authorization/licensing limits remain in [room audit](../../ROOM_IMAGE_AUDIT.md).
- **Content:** no approved testimonials; service charges/discount amounts, happy-hour schedule, tax/meal details and unconfirmed operational facts remain as recorded in earlier tickets. No facts were invented to fill visual gaps.
- **Focus:** the previously requested ringless gold action focus remains approximately 1.12:1 between states. This was preserved per existing guidance; passing navigation does not establish adequate focus visibility. The gallery's navy/white focus treatment remains intact. E10-T02 still owns the broader accessibility review.
- **News:** local boundary catches descendant render failures. It does not catch arbitrary event-handler errors or rejected promises. E09 must implement real transport validation, loading/empty/error/retry states and verify an actual outage. Fixture loading geometry does not establish the final live-post CLS budget.
- **Destinations:** most linked product pages remain their previously assigned placeholders; correct routes are not completed booking/blog/gallery/service experiences. Full Gallery is E05-T04.
- **Breadth:** no real touch hardware, Safari/Firefox, screen reader, forced-colour audit, true browser zoom, Lighthouse/LCP/CLS or hosted-routing verification. Chrome emulation and local production preview are the evidence here.

## Reproduce

Use the installed Node v26.12.0 on PATH, then `npm.cmd run build` and `npm.cmd run lint`. Start Vite on port 5175. Set `NODE_PATH=C:/Users/alvin/AppData/Local/Temp/dorchester-routing-check/node_modules` and run `node docs/validation/e05-t03/check-home.cjs`. The default base is `http://127.0.0.1:5175`; `--before` captures only baseline images/metrics and should not overwrite the saved historical baseline after changes.

For production, start preview on port 4175, set `HOME_BASE_URL=http://127.0.0.1:4175`, `HOME_PRODUCTION=true`, `HOME_OUTPUT_DIR=docs/validation/e05-t03/production`, then run the same checker. For gallery regression, set `GALLERY_BASE_URL=http://127.0.0.1:4175` and `GALLERY_OUTPUT_DIR=docs/validation/e05-t03/gallery-regression`, then run `node docs/validation/e05-t02/check-gallery.cjs`. No browser-testing dependencies were added.
