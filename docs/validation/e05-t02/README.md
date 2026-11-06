# E05-T02 gallery and feedback behaviour

Implemented 3 November 2026. The homepage uses a reusable `GalleryCarousel` with shadcn Carousel/Embla and a Radix-backed shadcn Dialog. The original three approved-source photographs, captions and alt text are unchanged. No external media was needed.

## Ordered task outcomes

1. **Review:** inspected the current homepage/catalogue, `AGENTS.md`, shadcn setup and the [supplemental gallery reference](../../reference/kinsley/kinsley-first-carousel.png). Preserved the shared navigation, palette, fonts and section order.
2. **Carousel:** installed only Dialog, Carousel and their generated Button dependency through the existing CLI. Added `radix-ui` and `embla-carousel-react` with the lockfile. Shows one mobile, two tablet and three desktop photographs, with a starting-photograph count, named controls and swipe. Navigation stops at the ends; with all three visible, both controls are disabled. No autoplay.
3. **Opening:** each preview is a native button with an accessible name. Enter, Space or pointer opens the selected photograph.
4. **Lightbox:** named modal with a description, contained full photograph, caption/count, previous/next controls and visible Close action. The dialog scrolls internally when necessary and supports enlarged text. Uses the existing image resolution; no higher-resolution originals were supplied.
5. **Keyboard/focus:** Left/Right changes images without wrapping; Tab/Shift+Tab stay inside; Escape/Close dismiss and restore focus to the originating preview. Radix prevents outside pointer interaction and hides background content from the accessibility tree. Navigation controls use `aria-disabled` at the ends with clamped handlers so reaching an end does not discard keyboard focus.
6. **Motion/failure:** reduced-motion users get instant carousel navigation/snap and no dialog/overlay entrance/exit animation. Failed photographs show explanatory fallback text with the image description; captions, navigation and dismissal remain usable. No lightbox swipe was added: swipe belongs to the preview carousel, while explicit buttons/keys serve the modal.
7. **Feedback:** `homeFeedback` is still empty. The existing conditional rendering omits its heading and wrapper, leaving no blank panel. No public testimonial content or testimonial carousel was fabricated. A single approved entry can use the current static presentation; multiple approved entries need a content-led carousel follow-up.
8. **Verification:** build/lint and the browser checks below were run. Saved desktop/mobile images were visually reviewed. No unresolved implementation blocker remains for the available-content slice.

## Validation evidence

- TypeScript/Vite production build and ESLint: PASS.
- [Checker](check-gallery.cjs), [development results](results.json), [production-preview results](production-results.json).
- At **390, 768, 1440 and 1600px**: correct carousel bounds, opening with Enter/Space, keyboard image changes, end behaviour, Tab/Shift+Tab containment, Escape/Close focus return, background hiding, contained image sizing, dialog viewport bounds and no horizontal overflow. Empty feedback remains absent. No uncaught page errors or console warnings.
- Chrome touch emulation dispatched real browser touch events: a swipe advanced the preview without accidentally opening the lightbox. This is not real-device verification.
- Reduced-motion check: carousel transform stops immediately, dialog and overlay animation names are `none`. At 390 × 640 with doubled root text, the dialog has no horizontal overflow and Close remains operable. This is text resizing, not a browser zoom or screen-reader audit.
- All image requests deliberately aborted: preview/modal fallbacks render, next-image navigation works, and Escape restores focus.
- Captures: [gallery 390](gallery-390.png), [768](gallery-768.png), [1440](gallery-1440.png), [1600](gallery-1600.png); [lightbox 390](lightbox-390.png), [768](lightbox-768.png), [1440](lightbox-1440.png), [1600](lightbox-1600.png).
- Visual adaptation: the supplied desktop reference shows one large centred photo with partial neighbours. This ticket uses the planned 1/2/3 visible-image layout and established inset frames, with controls/count below. The Dorchester room subjects remain visible; no resort media or reference claims were copied.
- New preview/lightbox controls retain the site's navy outer/white inner focus treatment; reviewed focus screenshots show it. Existing gold ActionLink focus limitations from E04-T04 remain outside this change.

## Issues encountered and resolved

- Sandbox denied registry networking. Retried the same installed CLI with approved network access; installation succeeded. No global theme initialization was run.
- Generated imports used `cn` directly; changed them to `@/lib/utils`. Generated carousel state updates inside an effect failed React lint; replaced them with `useSyncExternalStore` subscriptions.
- Native disabled lightbox navigation could lose focus at an end; switched those two controls to focusable `aria-disabled` buttons with bounded handlers.
- State-specific generated animations overrode a basic reduced-motion utility; added matching state-specific reduced-motion rules and retested.
- Enlarged text exposed header/control overflow; allowed wrapping and reduced mobile dialog padding, then retested.
- Initial checks were corrected to enable keyboard modality before measuring focus styles and to inspect a background action for `aria-hidden`: Radix preserves live regions rather than hiding every ancestor wholesale.

## Missing information, deferred work and blockers

| Item | Status / next action |
|---|---|
| Approved feedback | No approved quotation/attribution supplied. Populated testimonial interaction and its content approval cannot be completed or validated. Omission is the supported current state. Obtain owner-approved content before adding testimonials. |
| Property imagery | Service photos and a separate Deluxe set remain missing as recorded in E05-T01. This ticket adds no claims based on shared room photos. Source ownership/licensing limitations remain in the room audit. |
| Full Gallery page | `/gallery` is still its assigned placeholder; E05-T04 owns the full collection. The reusable carousel accepts gallery entries for later reuse. |
| Other homepage work | Full-page fidelity review is E05-T03; live WordPress news is E09-T04. No later ticket was marked complete. |
| Device/accessibility breadth | Real touch hardware, Safari/Firefox, screen readers, forced colours and real browser zoom were not tested. Chrome keyboard/touch emulation is the recorded evidence, not a conformance claim. |
| Hosting/performance | Local production preview only; no deployment, hosted deep-link checks, Lighthouse or production performance budget audit. Added lazy homepage chunk is approximately 32.5 kB gzip total versus 6.8 kB before this feature. |

## Reproduction

Use installed Node v26.12.0 on PATH and `npm.cmd` (PowerShell policy blocks `npm.ps1`). Run `npm.cmd run build` and `npm.cmd run lint`. Start Vite on port 5174, or set `GALLERY_BASE_URL` to the actual URL. Set `NODE_PATH=C:/Users/alvin/AppData/Local/Temp/dorchester-routing-check/node_modules`, then run `node docs/validation/e05-t02/check-gallery.cjs`. For the local production run, start Vite preview on port 4174, set `GALLERY_BASE_URL=http://127.0.0.1:4174` and `GALLERY_RESULTS_FILE=docs/validation/e05-t02/production-results.json`, then run the same checker. It uses existing Playwright Core and installed Chrome; no testing dependency is added.
