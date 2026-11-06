import basicRoom from '@/assets/rooms/Dorchester-basic-double-room-2-1024x768.jpg'
import basicWide from '@/assets/rooms/Dorchester-basic-double-room-1024x768.jpg'
import basicDetails from '@/assets/rooms/Dorchester-basic-double-room-5-1024x768.jpg'
import basicMirror from '@/assets/rooms/Dorchester-basic-double-room-6-1024x768.jpg'
import basicTray from '@/assets/rooms/Dorchester-basic-double-room-4-1024x768.jpg'
import doubleRoom from '@/assets/rooms/Double-Room-Photo-1024x768.jpg'
import doubleBed from '@/assets/rooms/double-room-photo-2-1024x768.jpg'
import doubleWide from '@/assets/rooms/double-room-photo-3-1024x768.jpg'
import doubleDetails from '@/assets/rooms/double-room-photo-4-1024x663.jpg'
import doubleInterior from '@/assets/rooms/double-room-photo-5-1024x768.jpg'
import type { CatalogueImage } from './catalogue'

export type GalleryItem = { id: string; caption: string; image: CatalogueImage }

// Ten unique original-site photos. Source/page associations are recorded in
// docs/room-image-sources.json. Standard and Deluxe share one source set;
// captions describe visible subjects, not unverified room inclusions.
export const galleryImages = [
  { id: 'basic-room', caption: 'A look inside our rooms', image: { src: basicRoom, alt: 'A double bed beneath a mosquito net with a tea tray beside it', width: 1024, height: 768 } },
  { id: 'bed-details', caption: 'Room details', image: { src: basicDetails, alt: 'Folded towels on white bedding with red checked accents', width: 1024, height: 768 } },
  { id: 'basic-wide', caption: 'Basic room — wider view', image: { src: basicWide, alt: 'A bed with a red checked runner, a chair and a kettle on a wall-mounted shelf', width: 1024, height: 768 } },
  { id: 'basic-mirror', caption: 'Basic room — mirror view', image: { src: basicMirror, alt: 'A wall mirror reflecting a bed, chair and tea tray, with a television above', width: 1024, height: 768 } },
  { id: 'basic-tray', caption: 'Basic room — tea tray', image: { src: basicTray, alt: 'A tray holding a metal kettle, two patterned mugs and a water bottle', width: 1024, height: 768 } },
  { id: 'double-room', caption: 'Double-room photography', image: { src: doubleRoom, alt: 'A double bed with white bedding and red accents beneath a mosquito net', width: 1024, height: 768 } },
  { id: 'double-bed', caption: 'Double room — bedding', image: { src: doubleBed, alt: 'Two rolled towels on a red checked runner across white bedding', width: 1024, height: 768 } },
  { id: 'double-wide', caption: 'Double room — wider view', image: { src: doubleWide, alt: 'A double bed under a mosquito net, with a kettle and mugs in the foreground', width: 1024, height: 768 } },
  { id: 'double-details', caption: 'Double room — towel details', image: { src: doubleDetails, alt: 'Close view of two rolled white towels on a red checked bed runner', width: 1024, height: 663 } },
  { id: 'double-interior', caption: 'Double room — interior', image: { src: doubleInterior, alt: 'A room interior with a television, wall mirror, sink and tea tray', width: 1024, height: 768 } },
] as const satisfies readonly GalleryItem[]
