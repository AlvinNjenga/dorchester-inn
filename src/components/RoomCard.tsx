import { useId } from 'react'
import ActionLink from '@/components/ActionLink'
import type { Room } from '@/content/rooms'

type RoomCardProps = {
  room: Room
  headingLevel?: 'h2' | 'h3'
  showInclusions?: boolean
}

export default function RoomCard({ room, headingLevel: Heading = 'h3', showInclusions = false }: RoomCardProps) {
  const headingId = useId()

  return (
    <article aria-labelledby={headingId} className="flex min-w-0 flex-col rounded-lg bg-surface p-2 shadow-card">
      <img
        src={room.image.src}
        alt={room.image.alt}
        width={room.image.width}
        height={room.image.height}
        loading="lazy"
        decoding="async"
        className="aspect-3/2 w-full rounded-sm object-cover"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-4 p-3 wrap-anywhere sm:p-4 lg:p-6">
        <Heading id={headingId} className="font-bold [font-synthesis:weight]">{room.title}</Heading>
        <p>{room.description}</p>
        {showInclusions && (room.inclusions.length > 0
          ? <ul className="list-disc space-y-2 pl-5 text-sm/normal">{room.inclusions.map(item => <li key={item}>{item}</li>)}</ul>
          : <p className="text-sm/normal">Ask staff for current room inclusions.</p>)}
        <div className="mt-auto space-y-4 pt-2">
          <p className="text-primary">
            <span className="block font-semibold">USD ${room.price.usd.toLocaleString('en-US')} / KES {room.price.kes.toLocaleString('en-KE')}</span>
            <span className="text-sm/normal text-text-muted">per night</span>
          </p>
          <ActionLink to={`/rooms/${room.slug}`} aria-label={`View ${room.title}`} className="px-3 sm:px-6">View room</ActionLink>
        </div>
      </div>
    </article>
  )
}
