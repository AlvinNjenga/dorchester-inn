# Implemented design refinements — 14 November 2026

Owner approved the lower-homepage concept and implementable recommendations from REVIEW.md.

## Delivered

- Lower homepage: open room comparison, navy services band with one static gold woven SVG, varied three-photo gallery, compact booking/blog closing section. Existing gallery Dialog, keyboard navigation and focus restoration retained.
- Protected homepage hero, amenity strip and introductory story JSX match HEAD. Header/navigation, content/home.ts, palette and typography are unchanged. StoryMosaic's original default presentation is retained; only About opts into the open variant.
- Inner pages: shorter title bands, quiet breadcrumbs with comfortable link targets, reduced opening gaps and removal of duplicate Rooms/Services/Gallery introductions.
- Services: compact icon/text entries when approved photos are missing, rather than blank image panels.
- About: distinct factual story content, a wider room view and tea-detail photo, with open editorial spacing.
- Room details: rate/request action before descriptive and practical text; two supplementary desktop/tablet photos link to the full gallery, omitted on phones to keep the request panel higher.
- Booking: selected-room thumbnail. FAQs: 800px reading cap. Contact: quiet direct-channel links. General information panels: fewer shadows and selected secondary actions rendered as ordinary links.
- Gallery: large lead photograph with smaller supporting images, maintaining the existing lightbox.

## Checks

Strict TypeScript, production Vite build and ESLint pass. Protected homepage block compared directly with HEAD and matches.

Browser layout checks: homepage and 11 inner routes at 390px; 11 inner routes at 1440px plus homepage; six representative routes at 768px. No horizontal document overflow observed. Reviewed desktop rooms/service/gallery composition and mobile Services and room detail visually. Each checked inner route has one h1.

Opened the homepage gallery by its button, used keyboard navigation and Escape, and confirmed focus returned to the original photograph button after the closing transition. Existing focus styles and reduced-motion handling remain; the new SVG has no animation, is hidden from assistive technology, and cannot intercept pointer events. This is focused validation, not a full screen-reader or cross-browser audit. No external forms were submitted, messages sent or deployment performed.

## Remaining asset/content work

Approved entrance/exterior and bar/lounge photos, distinct verified Standard/Deluxe room photography and the verified map pin still require owner input. Existing source photos and explicit tier caveats remain. No fabricated reviews, promotional terms, availability or property imagery added. The original external enquiry links remain; replacing those workflows is separate from this design change. The protected homepage hero/amenities/story recommendations are excluded per owner direction.

The approved standalone mockup is retained for comparison.
