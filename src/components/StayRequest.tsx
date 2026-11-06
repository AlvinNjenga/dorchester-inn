import ActionLink from '@/components/ActionLink'
import { businessInfo } from '@/content/business'
import type { Room } from '@/content/rooms'

export default function StayRequest({ room, arrival, departure }: { room?: Room; arrival?: string; departure?: string }) {
  const subject = room ? `Stay enquiry — ${room.title}` : 'Stay enquiry'
  const body = `Hello Dorchester Inn,\n\nI would like to enquire about ${room ? `a ${room.title}` : 'a stay'}.\nArrival date: ${arrival ?? ''}\nDeparture date: ${departure ?? ''}\nNumber of guests: \n\nPlease confirm availability, inclusions and the total price.\n`
  return <div className="space-y-5">
    <p>Send your dates and number of guests to the team. Staff will confirm availability, inclusions and the total price before your booking is agreed.</p>
    <div className="flex flex-wrap gap-4">
      <ActionLink href={`${businessInfo.email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>Email a stay request</ActionLink>
      <ActionLink href={businessInfo.phone.href}>Call {businessInfo.phone.label}</ActionLink>
    </div>
    <p className="text-sm/normal">Email opens your email app. Your request is sent only when you send the message.</p>
  </div>
}
