# E04-T04 first homepage slice

Implemented and reviewed 2 November 2026. The homepage now composes a room-photo hero, honest stay-request action, overlapping amenity strip and two-row introductory story mosaic. This is the first slice, not the complete Epic 5 homepage.

## Ordered implementation record

1. Reviewed the saved Kinsley homepage captures at 390/1440px and the reference notes in `docs/WEBSITE_REBUILD_PLAN.md`. Retained the tested Dorchester header and established palette/type.
2. Inspected the original [Dorchester homepage](https://dorchesterinnke.com/) and [About page](https://dorchesterinnke.com/about-us/) for factual identity and imagery. Selected private-room/backpacker/Ruaraka copy without adopting luxury, awards or experience claims. Lounge access uses the owner's recorded approval.
3. Defined a centred photographic hero with content-driven minimum height; a two-column mobile/four-column desktop amenity strip; and the existing alternating story composition. A shared CSS Grid row provides the 48px overlap without negative margins or absolute-positioned text.
4. Built HomeHero with a navy image-failure surface, a 70% navy overlay, responsive heading, high-priority eager image and explicit dimensions.
5. Added `Request a stay` to `/make-a-booking`, staff-confirmation wording and the approved phone link. No fake availability form, rating or booking confirmation.
6. Reused AmenityTile for private rooms, bar, restaurant and included lounge access; no additional facility claims. The strip's grid is separate from the catalogue grid because its mobile target is two columns.
7. Reused StoryMosaic with original room photos, factual copy, and Services/Rooms actions. Story rows alternate from tablet widths and stack image-first on mobile.
8. Replaced the HomePage placeholder and opted only the homepage into full-width section ownership. Header/footer/navigation source was not changed.
9. Visually compared matching-width saved reference and local desktop/mobile captures, then checked tablet/wide layouts. Comparison details below.
10. Ran TypeScript, production Vite build, ESLint, browser checks and a production-preview check; recorded results, assets and limitations here.

## Sources and asset decisions

| Use | Local file / source | Dimensions / decision |
|---|---|---|
| Hero | `src/assets/home/standard-double-room-hero.jpg` from [original homepage photo](https://dorchesterinnke.com/wp-content/uploads/2024/04/Dorchester-Hotel-Kenya-room-2.jpg) | 1280 x 960, 111,031 bytes. Downloaded unchanged and visually inspected. Shows an actual source-site room; no tier is asserted. Decorative hero alt is empty because adjacent text introduces the property rather than describing the photo |
| First story | `src/assets/rooms/Dorchester-basic-double-room-2-1024x768.jpg` | Source-mapped Basic photograph, 1024 x 768; descriptive alt |
| Second story | `src/assets/rooms/standard-double-room-photo-1024x768.jpg` | Shared Standard/Deluxe source photograph, 1024 x 768; descriptive alt; no distinct tier claim |

Room provenance remains in [room image audit](../../ROOM_IMAGE_AUDIT.md). No Royal Suburbs rendering or Kinsley demo media is used on the homepage. No Lounge/Bar/Massage Chair photo is substituted while the owner prepares those assets. Source-site reuse is user-authorized; independent authorship/licensing verification was not performed.

## Visual comparison

| Area | Observed reference target | Result / intentional adaptation |
|---|---|---|
| Hero | Full-width photo/dark overlay, centred large title, most of first desktop viewport | Desktop hero is 920px at a 1000px viewport; photo/text fill the width below the unchanged header. Mobile height is content-driven (636px at 390px width). Room imagery replaces the resort/pool; serif Dorchester heading wraps naturally |
| Action | White availability form underneath title | Replaced by gold stay-request CTA, direct phone link and staff-confirmation copy. Mobile has less height than the reference's stacked form; no empty form-shaped space is preserved |
| Amenity strip | White frame overlapping hero, four desktop/two mobile tiles | Matches the structure with a measured 48px overlap. Owner-approved labels and line icons replace unsupported cooling/all-inclusive facilities; strip does not obscure hero actions |
| Story mosaic | Unified white frame, image-left/text-right then reversed, image-first mobile | Shared component preserves geometry and spacing; factual welcome/room copy replaces experience claims. Room subjects remain visible in crops |
| Spacing and typography | Broad section rhythm, constrained content, large headings | Shared 1220px cap, existing responsive Cormorant/Inter and section spacing retained. No major clipping, crop or collision issue found in reviewed captures; no pixel-perfect font/photo match claimed |

References: [desktop](../../reference/kinsley/homepage-1440.png), [mobile](../../reference/kinsley/homepage-390.png). Local captures: [390px](home-390.png), [768px](home-768.png), [1440px](home-1440.png), [1600px](home-1600.png). Local captures include the existing footer and development-tools area; later homepage sections are outside this slice.

## Validation results

- TypeScript, Vite production build and ESLint: PASS.
- [Browser checker](check-home.cjs) and [recorded results](results.json): PASS at 390/768/1440/1600px, including decoded images, one H1 followed by two H2s, eager/high-priority hero image, 48px overlap, correct strip columns, no false availability controls and no overflow.
- Twelve keyboard journeys to booking/Services/Rooms and four pointer booking journeys: PASS for existing route destinations/history return. Hero phone URL matches the approved number.
- Doubled root font size plus a deliberately long heading at 390px: PASS for overflow and CTA/strip separation. This is text resizing, not a real browser-zoom audit.
- Hero-photo request aborted: PASS for navy fallback surface and visible stay-request action. The first test attempt also blocked Vite's image-import module; the interception was corrected to block only image requests, then rerun successfully.
- Reduced-motion preference: PASS for no action transition/movement.
- Production preview at 320/1024px: PASS for decoded image assets, no horizontal overflow and excluded development tools. This is local Vite preview, not hosted routing verification.
- White hero text on the 70% navy overlay has a calculated worst-case contrast of 6.57:1 even over a white source pixel. This is an overlay bound, not a complete site accessibility audit. Standard gold/navy action text remains the established palette.
- No uncaught page errors in the final browser run.

## Missing information / unable to verify

| Item | Status and consequence |
|---|---|
| Booking destination | EXISTING PLACEHOLDER: `/make-a-booking` loads and is correctly linked, but its real request flow is E08 work. The hero additionally exposes the approved phone URL. No enquiry submission or booking was made |
| Other onward destinations | EXISTING PLACEHOLDERS: Services and Rooms pages load but their full content is assigned to E06 |
| Larger/lifestyle hero asset | NOT AVAILABLE: the selected source room photo is 1280px wide and may soften on wide/high-density screens. A larger owner-approved landscape photo would improve final imagery; no nonexistent exterior/luxury property is implied |
| Lounge, Massage Chair and Bar photos | OWNER INPUT PENDING: not needed for this room-photo slice and not invented or borrowed from a different venue |
| Original facts | Hours, availability, occupancy, meal inclusions, history, ratings and awards not confirmed for this slice; omitted |
| Keyboard focus visibility | KNOWN EXISTING LIMITATION: the user-requested ringless gold focus change is approximately 1.12:1 between states. Keyboard journeys pass, but this is not a sufficient focus-visibility pass; remains for E10-T02 |
| Calls / delivery | NOT PERFORMED: phone URL checked only; no real call, email or external form delivery test |
| Accessibility breadth | NOT PERFORMED: screen-reader, forced-colour, real browser zoom and full cross-site audit. No accessibility conformance claim |
| Device/browser breadth | NOT PERFORMED: real touch hardware, Safari and Firefox. Tests used installed headless Chrome |
| Performance/hosting | NOT PERFORMED: production LCP/CLS/Lighthouse, actual Pages deployment/deep-link routing and high-density-device image assessment remain E11 work |
| Full homepage | OUTSIDE TICKET: gallery, featured rooms/services, feedback and publications remain Epic 5/9 work |

## Reproduction

Run Vite on `127.0.0.1:5173` and production preview on `127.0.0.1:4173` after a build. Set `NODE_PATH=C:/Users/alvin/AppData/Local/Temp/dorchester-routing-check/node_modules` and run `node docs/validation/e04-t04/check-home.cjs`. The checker uses installed Chrome and existing external Playwright Core. Commands used the installed Node v26.12.0 directly because the npm launcher lacks an active Node version. No dependencies were added.
