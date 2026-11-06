import heroPhoto from '@/assets/home/room-hero.jpg'
import basicRoomPhoto from '@/assets/rooms/Dorchester-basic-double-room-2-1024x768.jpg'
import doubleRoomPhoto from '@/assets/rooms/Double-Room-Photo-1024x768.jpg'
import type { StoryMosaicItem } from '@/components/StoryMosaic'
import { galleryImages } from './gallery'

// Select the homepage preview from the shared full Gallery catalogue.
// No distinct Standard/Deluxe room claim; see docs/ROOM_IMAGE_AUDIT.md.
export const homeGallery = galleryImages.filter(item => ['basic-room', 'bed-details', 'double-room'].includes(item.id))

export type HomeFeedback = { id: string; quote: string; attribution: string }
// Add only quotations and attribution approved for public reuse. An empty list
// omits the entire section, including its heading and spacing.
export const homeFeedback: readonly HomeFeedback[] = []

export const homeSections = {
  gallery: { title: 'Take a look inside', description: 'Explore photographs of Dorchester Inn’s rooms before planning your stay.' },
  rooms: { title: 'Find your place to stay', description: 'Compare our three double-room options. Contact the team to request a stay; staff will confirm availability and booking details.' },
  services: { title: 'Around the guesthouse', description: 'Explore the lounge, massage chair and in-house bar, and contact the team for practical details.' },
  publications: { title: 'From the blog', description: 'Explore Dorchester Inn’s blog for ideas and stories to accompany your Nairobi visit.' },
} as const

// Original homepage image source and approved copy decisions are recorded in
// docs/validation/e04-t04/README.md. No luxury/rating/availability claims.
export const homeHero = {
  image: { src: heroPhoto, width: 1280, height: 960 },
  eyebrow: 'Dorchester Inn · Ruaraka, Nairobi',
  title: 'Private rooms. A Nairobi welcome.',
  description: 'A guesthouse for backpackers and budget travellers, with an in-house bar and restaurant.',
  confirmation: 'Request your stay with the team. Availability and your booking are confirmed by staff.',
}

export const homeStories = [
  {
    id: 'welcome',
    title: 'Make yourself at home in Nairobi',
    paragraphs: ['Dorchester Inn offers private rooms for backpackers and budget travellers in Ruaraka, Nairobi. An in-house bar, restaurant and included lounge access are part of the guesthouse experience.'],
    image: { src: basicRoomPhoto, alt: 'A Dorchester room with a double bed, mosquito net and tea tray', width: 1024, height: 768 },
    action: { label: 'Explore our services', to: '/services' },
  },
  {
    id: 'private-rooms',
    title: 'Find your room for the journey',
    paragraphs: ['Explore our Basic, Standard and Deluxe Double room options, then contact the team to request your stay. We’ll confirm availability and the details of your booking with you.'],
    image: { src: doubleRoomPhoto, alt: 'A Dorchester double bed with white bedding, red accents and folded towels', width: 1024, height: 768 },
    action: { label: 'Explore our rooms', to: '/rooms' },
  },
] as const satisfies readonly StoryMosaicItem[]
