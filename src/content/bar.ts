import type { CatalogueImage } from './catalogue'

// Add only approved Dorchester bar photography; never substitute room/demo images.
export const barContent: { image?: CatalogueImage } = {}

export const happyHour = {
  status: 'unconfirmed',
  title: 'No confirmed happy-hour offer',
  description: 'We don’t have a confirmed cocktail happy-hour schedule to share at the moment. Please check with the team before planning a visit around an offer.',
  // Owner-approved offer wording, retained as editorial context only.
  // Do not display as a live offer without current days, times and terms.
  approvedOfferWording: 'Half price on cocktails during happy hour.',
} as const
