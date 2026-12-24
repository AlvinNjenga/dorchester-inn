import { data, useParams } from 'react-router'
import ActionLink from '@/components/ActionLink'
import PageTitleBand from '@/components/PageTitleBand'
import { businessInfo } from '@/content/business'
import { services } from '@/content/services'
import { chairDetails } from '@/content/massageChair'

export default function ServiceDetailsPage() {
  const { serviceSlug } = useParams<'serviceSlug'>()
  const service = services.find(item => item.slug === serviceSlug)
  if (!service) throw data('Service not found', { status: 404 })

  return <>
    <PageTitleBand title={service.title} breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services', to: '/services' }]} />
    <div className="site-container space-y-12 pt-8 pb-12 lg:space-y-16 lg:pt-12 lg:pb-20">
      <section aria-labelledby="session-title" className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <img {...service.image} className="mx-auto aspect-4/5 w-full max-w-lg rounded-lg object-cover object-[50%_80%]" />
        <div className="space-y-6">
          <h2 id="session-title">Take a little time for yourself</h2>
          <p>Been on your feet all day in Nairobi? Settle into the quilted seat, rest your head and let the chair take over.</p>
          <div className="divide-y divide-border border-y border-border">
            <div className="space-y-2 py-5">
              <h3>15 minutes · A quick break</h3>
              <p>Have a little time before dinner? Slip your feet into the padded rests and enjoy a short massage before your evening begins.</p>
            </div>
            <div className="space-y-2 py-5">
              <h3>30 minutes · A slower pace</h3>
              <p>After a long journey, give yourself half an hour to switch off. Set your phone aside, lean back and enjoy a longer massage without watching the clock.</p>
            </div>
          </div>
          <p><strong>Staying at Dorchester Inn?</strong> You get a discount. Call for current prices and available times.</p>
          <ActionLink href={businessInfo.phone.href}>Call {businessInfo.phone.label}</ActionLink>
        </div>
      </section>
      <section aria-labelledby="chair-details" className="space-y-6">
        <h2 id="chair-details">A closer look at the chair</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-6">
          {chairDetails.map(({ id, caption, image }) => (
            <figure key={id} className="space-y-3">
              <img {...image} loading="lazy" className="aspect-5/4 w-full rounded-lg object-cover" />
              <figcaption className="font-medium">{caption}</figcaption>
            </figure>
          ))}
        </div>
        <p>First time using the chair? Ask our team to show you the controls before you begin.</p>
      </section>
    </div>
  </>
}
