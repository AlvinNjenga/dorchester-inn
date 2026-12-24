import ActionLink from '@/components/ActionLink'
import { businessInfo } from '@/content/business'
import { stayUrl } from '@/content/enquiries'
import type { Room } from '@/content/rooms'

export default function StayRequest({ room }: { room?: Room }) {
  return <div className="space-y-5">
    <p>Tell us your dates and how many guests are coming. Our team will confirm availability and the total price before you book.</p>
    <div className="flex flex-wrap gap-4">
      <ActionLink href={stayUrl(room)}>Request a stay on WhatsApp</ActionLink>
      <ActionLink quiet href={businessInfo.phone.href}>Call {businessInfo.phone.label}</ActionLink>
    </div>
  </div>
}
