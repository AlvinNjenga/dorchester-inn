import type { CatalogueImage } from './catalogue'
import { basicPhotos, standardPhotos, deluxePhotos, type GalleryItem } from './gallery'

export type Room = {
  slug: string
  title: string
  description: string
  image: CatalogueImage
  photos: readonly GalleryItem[]
  inclusions: readonly string[]
  price: { usd: number; kes: number; interval: 'night' }
}

// Owner-approved fixed prices, not exchange conversions. See
// docs/CATALOGUE_CONTENT_DECISIONS.md and docs/ROOM_IMAGE_AUDIT.md.
export const rooms = [
  {
    slug: 'basic-double', title: 'Basic Double Room',
    description: 'A straightforward double-room option for a budget stay in Nairobi.',
    photos: basicPhotos,
    inclusions: ['Double bed', 'Ensuite bathroom', 'Tea, coffee and water'],
    image: basicPhotos[0].image,
    price: { usd: 15, kes: 1500, interval: 'night' },
  },
  {
    slug: 'standard-double', title: 'Standard Double Room',
    description: 'Our mid-priced double-room option. Ask the team to confirm the meal package for your dates.',
    photos: standardPhotos,
    inclusions: ['Double bed', 'Ensuite bathroom', 'Tea, coffee and water'],
    image: standardPhotos[0].image,
    price: { usd: 20, kes: 2000, interval: 'night' },
  },
  {
    slug: 'deluxe-double', title: 'Deluxe Double Room',
    description: 'The Deluxe Double has a seating area, a desk and a kitchenette with a cooker, microwave and compact fridge.',
    photos: deluxePhotos,
    inclusions: [],
    image: deluxePhotos[0].image,
    price: { usd: 60, kes: 6500, interval: 'night' },
  },
] as const satisfies readonly Room[]
