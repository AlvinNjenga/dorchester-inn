# E05-T04 Gallery page

Completed 3 November 2026. `/gallery` now presents the ten unique available original-site room photographs in a responsive grid, with shared image-failure rendering and one shared lightbox. Homepage preview, header Discover link and footer Gallery links reach the completed page. No dependencies, header/navigation implementation or global styling were changed.

## Implementation

- `src/content/gallery.ts` is the single gallery catalogue: stable IDs, captions, descriptive alt text and intrinsic dimensions. `homeGallery` selects its original three entries from it; no copied preview records remain.
- Inspected all available photographs using the existing room audit/source mappings. Nine files are 1024 × 768; the towel-detail image is 1024 × 663. Browser decoding confirmed these dimensions. Ten unique URLs are displayed once each, rather than duplicating the five shared Standard/Deluxe images.
- Extracted the existing shadcn Dialog-based viewer into `ImageLightbox` and the image/failure treatment into `GalleryImage`. `GalleryCarousel` and `GalleryGrid` each render one controlled lightbox, not one per photograph. Both retain bounded navigation, contained image proportions, keyboard dismissal and focus return. An opener that has unmounted is not refocused.
- Replaced `GalleryPage`'s placeholder with the shared title/breadcrumb band, factual introduction, 1/2/3-column photo grid, and Rooms/booking/Contact actions. Only `/gallery` gained full-width section ownership in the router. Thumbnails are lazy-loaded with explicit dimensions; the viewer loads its selected image eagerly. No separate high-resolution originals were supplied.
- Preserved the previously approved homepage preview order/captions and original navigation. Selected full-gallery captions describe visible subjects, not inferred amenities, eligibility or room inclusions.

## Visual review

Reviewed the saved [Kinsley Gallery reference](../../reference/kinsley/gallery-1440.png) and local desktop/mobile captures. Retained the title/breadcrumb structure, aligned container, inset photography and section rhythm, using the agreed Dorchester palette/type. Deliberate adaptations: equal thumbnail crops rather than masonry; no category filters for a single room-photo collection; no duplicate featured-room carousel or unapproved feedback. Full uncropped photographs are available in the lightbox. Blank/faded reference regions were not copied as spacing.

| View | Local production page | Lightbox |
|---|---|---|
| Mobile 390px | [Gallery](production/gallery-390.png) | [Viewer](production/lightbox-390.png) |
| Tablet 768px | [Gallery](production/gallery-768.png) | [Viewer](production/lightbox-768.png) |
| Desktop 1440px | [Gallery](production/gallery-1440.png) | [Viewer](production/lightbox-1440.png) |
| Wide 1600px | [Gallery](production/gallery-1600.png) | [Viewer](production/lightbox-1600.png) |

## Validation

- TypeScript/Vite production build and ESLint: PASS. Final comment/whitespace cleanup has no behavioural effect.
- [Page checker](check-gallery.cjs), [development results](results.json), [production results](production/results.json): PASS at all four widths. Ten distinct photographs decode and match their declared dimensions; nonempty alt text, lazy thumbnail loading, correct columns, one H1 and no horizontal overflow.
- Forty thumbnail journeys per run: alternating Enter/Space opens the correct index, exactly one dialog is mounted, images use `object-contain`, Escape/Close restores focus to the originating thumbnail. Previous/next boundaries, arrow keys, Tab/Shift+Tab containment, modal pointer blocking and viewport bounds pass.
- Per width: Rooms, booking and Contact actions, breadcrumb Home → homepage Gallery link, footer Gallery link, desktop Discover/mobile menu link and refresh all work. Linked Rooms/booking/Contact content remains assigned to later tickets; these are route checks, not booking delivery checks.
- Production-only additional check: browser Back while the viewer is open unmounts the dialog and restores body interaction on the homepage.
- At 320/390px with doubled root text: page/dialog have no horizontal overflow; Close works. Reduced-motion modal animation is disabled. This is text resizing, not a real browser-zoom audit.
- All image requests blocked: fallback descriptions appear in thumbnail and lightbox; navigation, Escape/focus return and Contact remain usable.
- [Homepage regression results](home-regression/results.json): E05-T02's existing suite passes against the extracted lightbox on local production preview. Four widths, keyboard opening/arrows/bounds, focus trap/return, background hiding, emulated touch swipe, reduced motion, enlarged modal text and failed-image behaviour pass. No uncaught page errors or console warnings in either suite.

## Missing inputs and verification limits

| Item | Status |
|---|---|
| Service/property imagery | Lounge, Massage Chair and Bar photos remain owner inputs. This collection currently shows rooms only, and its introduction says so. No substitute venue imagery was added. |
| Separate Deluxe photos | Original Standard/Deluxe pages share one set. The catalogue deduplicates those images and does not claim distinct room appearances. |
| Ownership and current facilities | Reuse follows the existing user-authorized source audit. Independent authorship/licensing verification was not performed. Captions describe visible photographs; the presence of a kettle, television or sink does not establish current inclusions in every room. |
| Image quality/performance | Existing 1024px images are used for thumbnails and viewer; higher-resolution originals, responsive derivatives, Lighthouse and production LCP/CLS budgets remain later work. |
| Accessibility breadth | Installed headless Chrome plus emulated touch regression; no real touch hardware, Safari/Firefox, screen reader, forced-colour audit or real browser zoom. Existing gold-action focus limitation is unchanged; gallery controls use the existing navy/white focus treatment. |
| Hosting/delivery | Local production preview and local refresh only. No deployment, hosted deep-link handling, calls or form delivery were verified. |

No unresolved implementation blocker remains for the available ten-photo collection. Future photos should be added to the shared catalogue after source/alt/dimension review; no new gallery implementation is required.

## Reproduce

Use installed Node v26.12.0 on PATH, then `npm.cmd run build` and `npm.cmd run lint`. Start Vite on port 5176. Set `NODE_PATH=C:/Users/alvin/AppData/Local/Temp/dorchester-routing-check/node_modules`, then run `node docs/validation/e05-t04/check-gallery.cjs`.

For production, start Vite preview on port 4176, set `GALLERY_PAGE_BASE=http://127.0.0.1:4176` and `GALLERY_PAGE_OUTPUT=docs/validation/e05-t04/production`, then run the same checker. For homepage regression, use `GALLERY_BASE_URL=http://127.0.0.1:4176` and `GALLERY_OUTPUT_DIR=docs/validation/e05-t04/home-regression` with `node docs/validation/e05-t02/check-gallery.cjs`. Existing Playwright Core/installed Chrome are reused; no test dependencies were added.
