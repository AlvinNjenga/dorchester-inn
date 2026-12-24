import ActionLink from '@/components/ActionLink'
import PageTitleBand from '@/components/PageTitleBand'
import StoryMosaic from '@/components/StoryMosaic'
import { barStories } from '@/content/bar'
import { businessInfo } from '@/content/business'

export default function BarPage() {
  return (
    <>
      <PageTitleBand title="Our bar" description="Meet locals and fellow travellers at Dorchester Inn in Ruaraka." breadcrumbs={[{ label: 'Home', to: '/' }]} />
      <div className="site-container space-y-12 pt-8 pb-12 lg:space-y-16 lg:pt-12 lg:pb-20">
        <StoryMosaic items={barStories} open />
        <section aria-labelledby="bar-visit" className="space-y-5 rounded-lg bg-surface p-6 md:p-8 lg:p-12">
          <h2 id="bar-visit">Plan your visit</h2>
          <p>{businessInfo.address}</p>
          <p>Call us for opening hours or to check which matches we’re showing.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ActionLink href={businessInfo.phone.href}>Call {businessInfo.phone.label}</ActionLink>
            <ActionLink quiet to="/contact">Find us on the map</ActionLink>
            <ActionLink quiet href="https://www.instagram.com/dorchesterinnkenya/">Follow us on Instagram</ActionLink>
          </div>
        </section>
      </div>
    </>
  )
}
