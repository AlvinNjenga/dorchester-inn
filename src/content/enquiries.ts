import { businessInfo } from './business'
import type { Room } from './rooms'

export const whatsappUrl = 'https://wa.me/' + businessInfo.phone.href.replace(/\D/g, '')

export function stayUrl(room?: Room) {
  const message = room
    ? `Hello Dorchester Inn, is the ${room.title} available for my stay?`
    : 'Hello Dorchester Inn, could I check room availability for a stay?'
  return whatsappUrl + '?text=' + encodeURIComponent(message)
}
