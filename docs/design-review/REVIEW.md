# Dorchester Inn visual review

Reviewed 14 November 2026 using the frontend-design skill. This is a proposal, not an implementation change or accessibility certification.

## Evidence and scope

Inspected the running local homepage, Rooms, Services, Our bar and Contact at desktop size; inspected the homepage, Services and Basic room detail at a 390px viewport. Reviewed source for About, Gallery, FAQs, booking, the shared title band, story mosaic, service cards and publication section. Recommendations for those latter pages are source-based. The full-page browser screenshot distorted viewport-relative hero sizing, so judgments use ordinary viewport screenshots. No external forms were submitted.

## Direction

Keep Dorchester's identity: logo navy #030128, interface navy #14243A, gold #FCC95E, muted decorative gold #C6A15B, ivory #F7F4ED and white #FFFFFF. Keep Cormorant Garamond for headings and Inter for body/controls. Keep the tested header and navigation.

Use clear photographs of the actual guesthouse, open image-and-copy compositions and generous but purposeful spacing. Visitors should understand the rooms, rates and setting quickly. The strongest distinctive material already present is the room photography and red checked textiles; use these as context rather than inventing luxury cues.

Concept review: a photographic collage and decorative botanical illustration would add visual noise without saying much about Dorchester. Refine this to one lead photograph, a different supporting subject and one low-opacity textile-derived SVG at a section edge. The mockup retains existing colours and fonts; it explores composition rather than rebranding.

## Priorities

### 1. Bring inner-page content higher

The shared title band uses 64px vertical padding on mobile and 96px on desktop. The next wrapper adds another 48px/80px before its content. Rooms and Services then repeat a centered heading and description. In the rendered mobile Services view, its first service only begins near the bottom of the first screen.

Propose title-band padding of 40–48px on mobile and 56–64px on desktop, followed by 32px/48px before meaningful content. On listings, let the page title introduce the cards; remove redundant introductory headings where they add no information. Keep purposeful whitespace around photography rather than stacking it between labels.

Change breadcrumbs from a filled gold capsule to quiet navy text with separators. Gold should distinguish the booking action. These navigation links should retain clear focus styles and comfortable hit areas.

### 2. Make photography show different aspects of the property

The homepage hero, both story rows, gallery preview and room cards repeatedly show beds. Standard and Deluxe also share source photographs. The site consequently says less about the guesthouse than its length suggests.

- Hero: test the split composition in composition-study.svg. Clear copy on ivory sits beside a bright room photograph. An alternative is to retain the current full-width hero but concentrate its dark overlay behind the text, keeping more of the photograph visible. The current overlay is 70% navy across the entire image; any reduction needs contrast checks.
- Welcome story: use an approved exterior, entrance, reception or lounge photograph. The mockup uses an existing tea-tray detail only to demonstrate variety; it is not a substitute for that wider context.
- Rooms: show the three options before an extended gallery. Let visitors understand the offer and rates before browsing many similar images.
- Gallery preview: choose different subjects, ideally a room, communal space and small hospitality detail. Until communal photographs exist, shorten the preview rather than repeating near-identical beds.
- Room details: keep a clear 4:3 main photo; place two smaller alternate views below or alongside it on desktop. Avoid cropped views that conceal room layout. Keep the full gallery available through the existing lightbox.
- Standard/Deluxe: obtain distinct verified tier photographs. A different crop of the same bed must not imply a verified room difference.

Suggested photo sequence:

```
Desktop homepage
[copy + primary action       | bright actual room photo]
[quiet amenities strip                                ]
[exterior / lounge photo    | short welcome story      ]
[room heading                          compare rooms  ]
[Basic                 ][Standard              ][Deluxe]
[one wide bar/lounge feature | practical details       ]
[three varied gallery photographs                      ]
```

### 3. Give Services and Our bar real visual weight

Services currently displays empty cream image areas with repeated 'Ask the team about your visit' text. These look unfinished, especially on mobile. Our bar opens with an expansive title band followed by another text panel; it cannot convey the atmosphere without a property photograph.

Until photographs arrive, use compact service rows with a relevant icon, title, one practical fact and a text link. Avoid reserving blank photo rectangles. With approved photography, give the bar/lounge one broad 3:2 feature and smaller supporting service treatments. Make the massage chair visually secondary rather than three identical blocks of equal importance.

For Our bar, place a genuine wide interior photo immediately below a shorter title section, with the introduction beside it on desktop. Use a second detail photo near food/drink information only if it is authentic. Avoid stock cocktails, invented opening hours and staged scenes presented as the property.

### 4. Vary structure and action emphasis

StoryMosaic is a single rounded, shadowed white container with alternating image/text halves. It is coherent but repeated use on Home and About feels formulaic. Remove the enclosing card for editorial stories; keep text left aligned, pair one dominant photo with a smaller detail where useful, and separate the two stories by 48–64px rather than welding them into a checkerboard.

Keep contained cards for useful comparisons such as rooms. Remove unnecessary shadows from general information panels. Use one gold primary action per decision area; quieter underlined links can handle exploration. In Contact, three gold buttons plus further gold actions dilute priority. Keep phone/email easy to scan and use ordinary links for secondary directions/help.

### 5. Add one subject-specific SVG quietly

Recommended: a simple woven-line motif inspired by the checked room runners, drawn in muted gold. Place it behind the outer right edge of the welcome/About story, approximately 180–260px wide, clipped to its section. Start around 6–10% effective opacity and inspect at actual display size. The concept exaggerates it slightly so its placement is visible.

Use it once within a page. Leave the text area and photo clear. Use aria-hidden, pointer-events:none and no animation; hide on narrow screens if it crowds the content. A second possible placement is a restrained footer corner using the same geometry, but do not automatically repeat it in both places.

Avoid generic contour maps, floating circles, parallax leaves, gold particles and unrelated skyline silhouettes. They introduce a second visual story. A real entrance line drawing could work on Contact once a suitable photograph exists; it should help guests recognise the building.

## Proposed spacing guide

These are working targets using existing Tailwind values, not a new token layer.

| Relationship | Mobile | Desktop |
|---|---:|---:|
| Side gutters | 20–24px | retain current container and 40px minimum gutters |
| Main section padding, each side | 48px | 80px; 96px only for a deliberate feature |
| Short utility section padding | 32px | 48px |
| Heading to supporting copy | 12–16px | 16–24px |
| Section introduction to cards/photos | 24px | 32px |
| Card grid gap | 16–24px | 24–32px |
| Image to adjacent story copy | 24px | 48–64px |
| Information card padding | 24px | 32px |

Adjacent sections with the same background should share a planned gap; avoid summing both wrappers' full padding without reviewing the result. Maintain the 1220px overall cap. Keep long paragraphs around 55–65ch; the existing 70ch maximum is reasonable for selected introductions, but full-container body text is harder to scan.

## Page-specific follow-ups

| Page | Suggested adjustment |
|---|---|
| Home | Prioritise rooms, reduce bed-photo repetition, simplify amenity surfaces; shorten the blog invitation until actual articles exist. |
| Rooms | Shorter page intro, photos and rates visible earlier; align prices and actions across cards without imposing arbitrary fixed heights. |
| Room details | Photo gallery plus a clear rate/request panel; on mobile bring the rate and primary action above long feature explanations. |
| About | Give it its own exterior/lounge imagery and story instead of reusing the homepage's two room stories. |
| Services | Compact rows until real photos exist; then one dominant communal-space image rather than equally large empty cards. |
| Bar | Broad genuine bar photo and shorter intro; reduce repeated calls to ask staff by grouping practical information. |
| Contact | Pair arrival information with an entrance photo; add the verified map when available. Do not use a decorative map as directions. |
| Booking | Keep the task prominent; a small selected-room thumbnail in the summary can reassure without distracting from dates and sending the request. |
| Gallery | Lead with one strong image and group remaining views coherently; preserve the accessible lightbox and avoid unpredictable masonry reading order. |
| FAQs | Limit reading width to approximately 800px and use compact group spacing; pictures and background ornaments add little to this task. |
| Review / happy hour | Keep brief when there is little approved content; do not stretch the page with empty cards, fabricated testimonials or unavailable offers. |

## Photography request, in order

1. Entrance/exterior: landscape, daytime, showing how a guest recognises the property.
2. Bar/lounge: one wide view of each real space, plus one detail if available.
3. Standard and Deluxe: distinct, correctly identified wide room views and bathrooms where appropriate.
4. Hospitality detail: tea setup or another real touch, naturally lit.

Prefer straight verticals, consistent white balance and enough surrounding room context. Capture landscape and portrait options; select responsive crops deliberately rather than letting center-crop cut out the important feature. Existing photos suffice for layout studies; they do not resolve the missing-photo backlog.

## Suggested implementation order

1. Shared title-band spacing, quieter breadcrumbs and removal of duplicate introductions.
2. Homepage photo sequence and open story composition.
3. Services/bar photographic layouts when approved assets exist; compact fallbacks meanwhile.
4. Refine room detail/gallery hierarchy and Contact arrival content.
5. Add the single SVG accent after the composition works without it.

Preserve existing navigation, palette, typography, route behaviour and gallery interactions. At implementation, verify keyboard focus, 390px and tablet layouts, desktop crops, zoom, contrast and reduced-motion behaviour. No production UI or backlog tickets were changed for this review.
