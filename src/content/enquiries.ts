import { rooms } from '@/content/rooms'

export const enquiryLinks = {
  booking: 'https://dorchesterinnke.com/booking-enquiry/',
  contact: 'https://dorchesterinnke.com/contact-us/',
  feedback: 'https://dorchesterinnke.com/reviews/',
} as const

function validDate(value: string | null) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : undefined
}

export function readStayPreferences(params: URLSearchParams, today: string) {
  const room = rooms.find(item => item.slug === params.get('room'))
  const arrival = validDate(params.get('arrival'))
  const departure = validDate(params.get('departure'))
  const hasDates = !!params.get('arrival') || !!params.get('departure')
  const datesValid = !!arrival && !!departure && arrival >= today && departure > arrival
  return {
    room,
    arrival: datesValid ? arrival : undefined,
    departure: datesValid ? departure : undefined,
    roomError: !!params.get('room') && !room,
    dateError: hasDates && !datesValid,
  }
}
