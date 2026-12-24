import { stayUrl } from '@/content/enquiries'
import PageTitleBand from '@/components/PageTitleBand'
import CatalogueGrid from '@/components/CatalogueGrid'
import RoomCard from '@/components/RoomCard'
import ActionLink from '@/components/ActionLink'
import { rooms } from '@/content/rooms'

export default function RoomsPage() {
  return <>
    <PageTitleBand title="Rooms" description="Three double-room options for your Nairobi stay." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container space-y-12 pt-8 pb-12 lg:space-y-16 lg:pt-12 lg:pb-20">
      <section aria-label="Room options" className="space-y-8">
        <CatalogueGrid>{rooms.map(room => <div key={room.slug} className="flex min-w-0 flex-col gap-4 [&>article]:flex-1"><RoomCard room={room} headingLevel="h2" showInclusions editorial /><ActionLink href={stayUrl(room)} aria-label={`Request ${room.title} via WhatsApp`}>Request via WhatsApp</ActionLink></div>)}</CatalogueGrid>
      </section>
      <section aria-labelledby="room-details" className="space-y-5 rounded-lg bg-surface p-6 md:p-8">
        <h2 id="room-details">Before you request a stay</h2>
        <p>Rates are per night. USD and KES are fixed listed amounts, rather than currency conversions. Ask staff to confirm occupancy, meals, taxes and the inclusions for your chosen tier.</p>
        <ActionLink quiet to="/faqs">Questions about your stay</ActionLink>
      </section>
    </div>
  </>
}
