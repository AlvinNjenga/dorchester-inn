import { chairDetails, chairImage } from './massageChair'
import standardWide from '@/assets/rooms/standard-double-room-bed-wide.jpg'
import standardDetail from '@/assets/rooms/standard-double-room-bed-detail.jpg'
import deluxeWide from '@/assets/rooms/deluxe-double-room-wide.jpg'
import kitchen from '@/assets/rooms/deluxe-double-room-kitchenette.jpg'
import seating from '@/assets/rooms/deluxe-double-room-seating.jpg'
import desk from '@/assets/rooms/deluxe-double-room-desk-fridge.jpg'
import microwave from '@/assets/rooms/deluxe-double-room-microwave.jpg'
import tea from '@/assets/amenities/tea-tray.jpg'
import soap from '@/assets/amenities/soap-dispenser.jpg'
import basicRoom from '@/assets/rooms/Dorchester-basic-double-room-2-1024x768.jpg'
import basicWide from '@/assets/rooms/Dorchester-basic-double-room-1024x768.jpg'
import basicDetails from '@/assets/rooms/Dorchester-basic-double-room-5-1024x768.jpg'
import basicMirror from '@/assets/rooms/Dorchester-basic-double-room-6-1024x768.jpg'
import basicTray from '@/assets/rooms/Dorchester-basic-double-room-4-1024x768.jpg'
import doubleRoom from '@/assets/rooms/standard-double-room-photo-1024x768.jpg'
import doubleBed from '@/assets/rooms/standard-double-room-photo-2-1024x768.jpg'
import doubleWide from '@/assets/rooms/standard-double-room-photo-3-1024x768.jpg'
import doubleDetails from '@/assets/rooms/standard-double-room-photo-4-1024x663.jpg'
import doubleInterior from '@/assets/rooms/standard-double-room-photo-5-1024x768.jpg'
import { barImage, poolImage } from './bar'
import type { CatalogueImage } from './catalogue'

export type GalleryItem = { id: string; caption: string; image: CatalogueImage }

export const basicPhotos = [
  { id: 'basic-room', caption: 'A look inside our rooms', image: { src: basicRoom, alt: 'A double bed beneath a mosquito net with a tea tray beside it', width: 1024, height: 768 } },
  { id: 'bed-details', caption: 'Room details', image: { src: basicDetails, alt: 'Folded towels on white bedding with red checked accents', width: 1024, height: 768 } },
  { id: 'basic-wide', caption: 'Basic room — wider view', image: { src: basicWide, alt: 'A bed with a red checked runner, a chair and a kettle on a wall-mounted shelf', width: 1024, height: 768 } },
  { id: 'basic-mirror', caption: 'Basic room — mirror view', image: { src: basicMirror, alt: 'A wall mirror reflecting a bed, chair and tea tray, with a television above', width: 1024, height: 768 } },
  { id: 'basic-tray', caption: 'Basic room — tea tray', image: { src: basicTray, alt: 'A tray holding a metal kettle, two patterned mugs and a water bottle', width: 1024, height: 768 } },
] as const satisfies readonly GalleryItem[]

export const standardPhotos = [
  { id: 'standard-double-room-bed-wide', caption: 'Standard Double — room view', image: { src: standardWide, alt: 'Double bed under a draped mosquito net beside the window', width: 1920, height: 1440 } },
  { id: 'standard-double-room-bed-detail', caption: 'Standard Double — bedding', image: { src: standardDetail, alt: 'Red checked cushions and a folded towel on the Standard Double bed', width: 1920, height: 1440 } },
  { id: 'double-room', caption: 'Standard Double — bed', image: { src: doubleRoom, alt: 'A double bed with white bedding and red accents beneath a mosquito net', width: 1024, height: 768 } },
  { id: 'double-bed', caption: 'Standard Double — bedding', image: { src: doubleBed, alt: 'Two rolled towels on a red checked runner across white bedding', width: 1024, height: 768 } },
  { id: 'double-wide', caption: 'Standard Double — wider view', image: { src: doubleWide, alt: 'A double bed under a mosquito net, with a kettle and mugs in the foreground', width: 1024, height: 768 } },
  { id: 'double-details', caption: 'Standard Double — towel details', image: { src: doubleDetails, alt: 'Close view of two rolled white towels on a red checked bed runner', width: 1024, height: 663 } },
  { id: 'double-interior', caption: 'Standard Double — interior', image: { src: doubleInterior, alt: 'A room interior with a television, wall mirror, sink and tea tray', width: 1024, height: 768 } },
] as const satisfies readonly GalleryItem[]

export const deluxePhotos = [
  { id: 'deluxe-double-room-wide', caption: 'Deluxe Double — room view', image: { src: deluxeWide, alt: 'Double bed, seating, desk and kitchenette in the Deluxe Double room', width: 1920, height: 1440 } },
  { id: 'deluxe-double-room-kitchenette', caption: 'Deluxe Double — kitchenette', image: { src: kitchen, alt: 'Cooker beside a sink and dish rack', width: 1440, height: 1920 } },
  { id: 'deluxe-double-room-seating', caption: 'Deluxe Double — seating', image: { src: seating, alt: 'Black loveseat with two red checked cushions next to a side table', width: 1920, height: 1440 } },
  { id: 'deluxe-double-room-desk-fridge', caption: 'Deluxe Double — workspace', image: { src: desk, alt: 'Desk and chair next to a compact fridge', width: 1920, height: 1440 } },
  { id: 'deluxe-double-room-microwave', caption: 'Deluxe Double — microwave', image: { src: microwave, alt: 'White microwave on a wall shelf', width: 1920, height: 1440 } },
] as const satisfies readonly GalleryItem[]

export const amenityPhotos = [
  { id: 'tea-tray', caption: 'Tea and coffee', image: { src: tea, alt: 'Kettle beside a tray of mugs, sachets and bottled water', width: 1920, height: 1440 } },
  { id: 'soap-dispenser', caption: 'Bathroom details', image: { src: soap, alt: 'Dorchester Inn soap dispenser on a tiled wall', width: 1440, height: 1920 } },
] as const satisfies readonly GalleryItem[]

export const galleryImages = [
  ...basicPhotos, ...standardPhotos, ...deluxePhotos, ...amenityPhotos,
  { id: 'bar-counter', caption: 'Our bar', image: barImage },
  { id: 'bar-pool', caption: 'Pool table', image: poolImage },
  { id: 'massage-chair', caption: 'Massage chair', image: chairImage },
  ...chairDetails,
] satisfies GalleryItem[]
