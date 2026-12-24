# Original room photography

Downloaded 30 October 2026 at the user's request from the original Dorchester website. Photos are stored locally under `src/assets/rooms`; [source mappings](room-image-sources.json) record each page, image URL and local path. Source-site prices do not override the owner-approved prices in [catalogue decisions](CATALOGUE_CONTENT_DECISIONS.md).

| Tier | Source page | Lead photograph | Gallery |
|---|---|---|---|
| Basic Double | https://dorchesterinnke.com/basic-double-room/ | `Dorchester-basic-double-room-2-1024x768.jpg` | Five Basic photos |
| Standard Double | https://dorchesterinnke.com/standard-double-room/ | `standard-double-room-photo-1024x768.jpg` | Five double-room photos |
| Deluxe Double | https://dorchesterinnke.com/deluxe-double-room/ | `standard-double-room-photo-1024x768.jpg` | The same five files as Standard |

Ten unique images serve fifteen page/image associations. Shared images are downloaded once. All downloaded files were decoded to verify valid image dimensions; the two lead photographs were visually inspected. Page association is based on actual room-page image elements, not filenames alone. Standard and Deluxe use exactly the same image URLs on the source site; do not claim these demonstrate distinct physical rooms or infer amenities from them. A separate Deluxe photo set would require further owner input.

Lounge, Massage Chair and Bar photos will be supplied by the user later. Royal Suburbs remains a development-mosaic image, not room catalogue photography. This audit does not establish image authorship/licensing beyond the user's instruction to reuse the original site's images.

E05-T04 follow-up, 3 November 2026: all ten unique photographs have now been visually inspected for captions/alt text and decoded in browser checks against declared dimensions. Nine are 1024 × 768; `standard-double-room-photo-4-1024x663.jpg` is 1024 × 663. They are represented once each in `src/content/gallery.ts`, shared by `/gallery` and the homepage preview. Source associations and ownership limits above are unchanged. Evidence: [Gallery validation](validation/e05-t04/README.md).
