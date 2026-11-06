# Epic 08 — development implementation and verification

5 November 2026. Ticket records: [T01](E08-T01.md), [T02](E08-T02.md), [T03](E08-T03.md), [T04](E08-T04.md), [T05](E08-T05.md).

## Agreed completion boundary

The owner explicitly permitted dummy booking/contact delivery for now and requested a verification note explaining how to obtain a confirmed property map link. The implementation retains the already-approved external WordPress handoffs and phone/email; the local preferences form only updates the URL and email draft. It does not send a request. Browser tests simulate external navigation using intercepted responses. No live form submission, phone call, email sending or receipt verification was performed. There is no fake success message. Map verification and real delivery remain launch follow-ups, not passes. Backlog checkmarks refer to this revised development scope.

## Design and tools

Used locally saved Kinsley About/homepage captures: title/breadcrumb band, pale background, white rounded cards, generous spacing and paired content panels. These pages are adaptations, not a claimed reproduction of an observed Kinsley contact page. No reference-site network requests. Existing palette, fonts, shell/navigation and focus styles retained. Considered installed shadcn: native select/date controls and existing tiles/actions meet this slice's interaction needs without adding components/dependencies.

## Reproduction

The npm/node shims report no active Node version in this environment. Use installed executable `C:/Users/alvin/AppData/Local/Author Software/nvm/installs/v26.12.0/node.exe` with these arguments:

- `node_modules/typescript/bin/tsc -b`
- `node_modules/vite/bin/vite.js build`
- `node_modules/eslint/bin/eslint.js .`
- `node_modules/vite/bin/vite.js --host 127.0.0.1 --port 4188`
- `docs/validation/e08/check-epic.cjs`

The checker uses existing Playwright Core from the temporary dorchester-routing-check installation and installed Chrome. E08_BASE and E08_OUTPUT override origin/output. Screenshots and results.json live here. External URLs are intercepted, so reruns do not hit the live property site.

## External evidence and limitations

One batched reader request opened each original booking, contact and feedback URL once. Booking/contact results exposed their expected form fields but were cached (five/ten months old), not fresh delivery evidence. Feedback timed out; no retry was made. Historical destination approval comes from docs/EXTERNAL_WORKFLOWS_AND_HOSTING.md. A map search did not establish a property pin. Original booking prices differ from approved local room prices: the new page tells guests to confirm prices/payment with staff and does not reproduce old payment instructions.

Sources: https://dorchesterinnke.com/booking-enquiry/ ; https://dorchesterinnke.com/contact-us/ ; https://dorchesterinnke.com/reviews/ . Browser test stubs establish correct handoff URLs, not external site availability.

## Remaining launch checks

- Obtain an owner-approved Google Maps Share link for the exact property entrance; procedure in T03.
- Arrange controlled booking/contact form receipt checks; procedure in T02.
- Open the feedback form manually once when accessible and confirm it remains private feedback.
- Repeat hosted deep links, mail-app/phone-handler behavior, real touch and screen-reader checks. Current automated coverage is Chrome, not Safari/Firefox or real device hardware.

## Issues encountered

Node/npm shims were unusable; explicit installed Node worked. Initial checker used an ambiguous footer Contact locator (two existing links) and checked lazy feedback content too soon; narrowed locator and waited for the page heading. These were verification-script issues, not reasons to change the tested footer. No unrelated pre-existing workspace changes were reverted.

## Final results

Strict TypeScript, production build and ESLint passed using explicit Node. Chrome checks passed 12 page/width views, four journey sets, six invalid/valid preference cases and three 320px doubled-text views, with no page errors. Visually reviewed Booking, Contact and Review at 390px and 1440px against locally saved reference patterns: readable text, stacked mobile panels, aligned desktop grids and no observed clipping. Original WordPress handoffs were simulated, not sent to live services. No launch-level form or map verification is implied.
