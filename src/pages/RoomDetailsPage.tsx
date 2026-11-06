import { data, useParams } from 'react-router'
import PageTitleBand from '@/components/PageTitleBand'
import SectionHeading from '@/components/SectionHeading'
import GalleryGrid from '@/components/GalleryGrid'
import CatalogueGrid from '@/components/CatalogueGrid'
import RoomCard from '@/components/RoomCard'
import ActionLink from '@/components/ActionLink'
import StayRequest from '@/components/StayRequest'
import { rooms } from '@/content/rooms'

export default function RoomDetailsPage() {
  const { roomSlug } = useParams<'roomSlug'>()
  const room = rooms.find((item) => item.slug === roomSlug)

  if (!room) {
    throw data('Room not found', { status: 404 })
  }

  return <>
    <PageTitleBand title={room.title} breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Rooms', to: '/rooms' }]} />
    <div className="site-container space-y-12 py-12 lg:space-y-16 lg:py-20">
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <img src={room.image.src} alt={room.image.alt} width={room.image.width} height={room.image.height} className="aspect-4/3 w-full rounded-lg object-cover" />
        <section className="min-w-0 space-y-6 rounded-lg bg-surface p-6 md:p-8" aria-labelledby="room-overview">
          <h2 id="room-overview">Your stay</h2><p>{room.description}</p>
          <p className="font-semibold text-primary">USD ${room.price.usd} / KES {room.price.kes.toLocaleString('en-KE')} per night</p>
          <p>These are fixed listed amounts. Staff will confirm the total price, taxes, occupancy and meal arrangements for your dates.</p>
          {room.inclusions.length > 0 ? <><h3>Room features</h3><ul className="list-disc space-y-2 pl-5">{room.inclusions.map(item => <li key={item}>{item}</li>)}</ul></> : <p>Contact the team for the Deluxe room’s current inclusions and how it differs from the other tiers.</p>}
          <ActionLink to={`/make-a-booking?room=${room.slug}`}>Request this room</ActionLink>
        </section>
      </div>
      <section aria-labelledby="room-photos" className="space-y-8"><SectionHeading id="room-photos" title="Explore the room photographs" />{room.slug !== 'basic-double' && <p>Standard and Deluxe share this photograph set on the original website. These photographs do not show a verified difference between the tiers.</p>}<GalleryGrid items={room.photos} /></section>
      <section aria-labelledby="request-stay" className="space-y-6 rounded-lg bg-surface p-6 md:p-8"><h2 id="request-stay">Ask about {room.title}</h2><StayRequest room={room} /></section>
      <section aria-labelledby="other-rooms" className="space-y-8"><SectionHeading id="other-rooms" title="Explore the other room options" /><CatalogueGrid>{rooms.filter(item => item.slug !== room.slug).map(item => <RoomCard key={item.slug} room={item} />)}</CatalogueGrid></section>
    </div>
  </>
}
