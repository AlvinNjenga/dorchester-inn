import PageTitleBand from '@/components/PageTitleBand'
import CatalogueGrid from '@/components/CatalogueGrid'
import RoomCard from '@/components/RoomCard'
import ActionLink from '@/components/ActionLink'
import SectionHeading from '@/components/SectionHeading'
import { rooms } from '@/content/rooms'

export default function RoomsPage() {
  return <>
    <PageTitleBand title="Rooms" description="Three double-room options for your Nairobi stay." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container space-y-12 py-12 lg:space-y-16 lg:py-20">
      <section aria-labelledby="room-options" className="space-y-8">
        <SectionHeading id="room-options" title="Choose your room" description="Compare nightly rates, explore the photographs and ask the team which option suits your stay." />
        <CatalogueGrid>{rooms.map(room => <div key={room.slug} className="flex min-w-0 flex-col gap-4 [&>article]:flex-1"><RoomCard room={room} headingLevel="h3" showInclusions /><ActionLink to={`/make-a-booking?room=${room.slug}`} aria-label={`Request ${room.title}`}>Request this room</ActionLink></div>)}</CatalogueGrid>
      </section>
      <section aria-labelledby="room-details" className="space-y-5 rounded-lg bg-surface p-6 md:p-8">
        <h2 id="room-details">Before you request a stay</h2>
        <p>Rates are per night. USD and KES are fixed listed amounts, rather than currency conversions. Ask staff to confirm occupancy, meals, taxes and the inclusions for your chosen tier.</p>
        <p>Standard and Deluxe currently share the original website’s photograph collection. The images do not establish different layouts or extra facilities.</p>
        <ActionLink to="/faqs">Questions about your stay</ActionLink>
      </section>
    </div>
  </>
}
