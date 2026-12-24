import { chairImage } from './massageChair'
import { barImage } from './bar'
import type { CatalogueImage } from './catalogue'

export type Service = {
  slug: string
  title: string
  to: `/${string}`
  description: string
  practicalDetails: readonly string[]
  image?: CatalogueImage
}

// Optional detail-page prose extends the same catalogue record. Empty/missing
// paragraphs leave the short description usable; no second fact catalogue.
export type ServiceDetail = Service & { paragraphs?: readonly string[] }

// These service records also drive /services/:serviceSlug and navigation.
export const services = [
  {
    slug: 'massage-chair', title: 'Massage Chair', to: '/services/massage-chair',
    image: chairImage,
    description: 'Put your feet up for a 15-minute break or unwind for a full 30 minutes.',
    practicalDetails: ['Discount available for staying guests.', 'Ask staff for current prices, availability and instructions before using the chair.'],
  },
] as const satisfies readonly Service[]

// Bar has its own route; do not add it to the service-detail slug list above.
export const serviceCatalogue = [
  ...services,
  {
    slug: 'bar', title: 'Our bar', to: '/our-bar',
    image: barImage,
    description: 'Watch football on the big screen or join a game of pool.',
    practicalDetails: ['Order a meal from the restaurant or stop by for tea, coffee and snacks.'],
  },
] as const satisfies readonly Service[]
