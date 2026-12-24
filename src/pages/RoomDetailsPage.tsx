import { stayUrl } from '@/content/enquiries'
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
    <div className="site-container space-y-12 pt-8 pb-12 lg:space-y-16 lg:pt-12 lg:pb-20">
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-4"><img src={room.image.src} alt={room.image.alt} width={room.image.width} height={room.image.height} className="aspect-4/3 w-full rounded-lg object-cover" /><div className="hidden grid-cols-2 gap-4 sm:grid">{room.photos.filter(photo => photo.image.src !== room.image.src).slice(0, 2).map(photo => <a key={photo.id} href="#room-photos" aria-label={`Explore room photographs: ${photo.caption}`} className="block rounded-lg"><img src={photo.image.src} alt={photo.image.alt} width={photo.image.width} height={photo.image.height} loading="lazy" className="aspect-4/3 w-full rounded-lg object-cover" /></a>)}</div></div>
        <section className="min-w-0 space-y-6 rounded-lg bg-surface p-6 md:p-8" aria-labelledby="room-overview">
          <h2 id="room-overview">Your stay</h2>
          <p className="font-semibold text-primary">USD ${room.price.usd} / KES {room.price.kes.toLocaleString('en-KE')} per night</p>
          <ActionLink href={stayUrl(room)}>Request via WhatsApp</ActionLink><p>{room.description}</p><p>These are fixed listed amounts. Staff will confirm the total price, taxes, occupancy and meal arrangements for your dates.</p>
          {room.inclusions.length > 0 ? <><h3>Room features</h3><ul className="list-disc space-y-2 pl-5">{room.inclusions.map(item => <li key={item}>{item}</li>)}</ul></> : <p>Ask the team which kitchen supplies are provided for your stay.</p>}

        </section>
      </div>
      <section aria-labelledby="room-photos" className="space-y-8"><SectionHeading id="room-photos" title="Explore the room photographs" /><GalleryGrid items={room.photos} /></section>
      <section aria-labelledby="request-stay" className="space-y-6 rounded-lg bg-surface p-6 md:p-8"><h2 id="request-stay">Ask about {room.title}</h2><StayRequest room={room} /></section>
      <section aria-labelledby="other-rooms" className="space-y-8"><SectionHeading id="other-rooms" title="Explore the other room options" /><CatalogueGrid>{rooms.filter(item => item.slug !== room.slug).map(item => <RoomCard key={item.slug} room={item} />)}</CatalogueGrid></section>
    </div>
  </>
}
