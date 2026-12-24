import { cn } from '@/lib/utils'
import ActionLink from '@/components/ActionLink'
import { businessInfo } from '@/content/business'

export default function LocationMap({ fullWidth = false }: { fullWidth?: boolean }) {
  return (
    <section aria-labelledby="contact-map" className="space-y-6">
      <iframe
        title="Google Maps location of Dorchester Inn in Ruaraka, Nairobi"
        src="https://maps.google.com/maps?cid=706679058899079036&z=16&hl=en&output=embed"
        className={cn('block h-80 w-full border-0 md:h-[450px]', !fullWidth && 'rounded-lg')}
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <div className={cn('flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between', fullWidth && 'site-container')}>
        <div className="max-w-2xl space-y-3">
          <h2 id="contact-map">Find us in Nairobi</h2>
          <p>{businessInfo.address}</p>
        </div>
        <ActionLink className="shrink-0" href="https://www.google.com/maps/dir/?api=1&destination=Dorchester+Inn%2C+Nairobi%2C+Kenya&destination_place_id=ChIJFXmrEzIVLxgRfA_jI9ygzgk">
          Get directions
        </ActionLink>
      </div>
    </section>
  )
}
