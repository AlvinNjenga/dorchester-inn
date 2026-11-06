import ActionLink from '@/components/ActionLink'
import PageTitleBand from '@/components/PageTitleBand'
import { happyHour } from '@/content/bar'
import { businessInfo } from '@/content/business'

export default function HappyHourPage() {
  return (
    <>
      <PageTitleBand title="Cocktail happy hour" description="Check with the team before making plans around a promotion." breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our bar', to: '/our-bar' }]} />
      <div className="site-container space-y-12 py-12 lg:space-y-16 lg:py-20">
        <section aria-labelledby="offer-status" data-offer-status={happyHour.status} className="rounded-xl bg-surface p-6 shadow-card md:p-10 lg:p-12">
          <div className="max-w-prose space-y-6">
            <p className="text-sm/normal font-semibold uppercase tracking-wide text-primary">Offer status · Unconfirmed</p>
            <h2 id="offer-status">{happyHour.title}</h2>
            <p>{happyHour.description}</p>
            <p>Ask which cocktails are included, the days and times, the price and any conditions. Staff can confirm whether an offer is available for your visit.</p>
            <div className="flex flex-wrap gap-4">
              <ActionLink href={businessInfo.phone.href}>Call to check an offer</ActionLink>
              <ActionLink href={businessInfo.email.href + '?subject=' + encodeURIComponent('Cocktail happy-hour enquiry')}>Email about happy hour</ActionLink>
            </div>
          </div>
        </section>
        <section aria-labelledby="happy-hour-bar" className="space-y-6 rounded-lg border border-border p-6 md:p-8">
          <h2 id="happy-hour-bar">Discover the bar</h2>
          <p>Explore Dorchester Inn’s in-house bar and restaurant, or ask the team about your visit.</p>
          <ActionLink to="/our-bar">Back to Our bar</ActionLink>
        </section>
      </div>
    </>
  )
}
