import { Armchair, GlassWater, Utensils } from 'lucide-react'
import ActionLink from '@/components/ActionLink'
import PageTitleBand from '@/components/PageTitleBand'
import SectionHeading from '@/components/SectionHeading'
import { barContent } from '@/content/bar'
import { businessInfo } from '@/content/business'
import { cn } from '@/lib/utils'

export default function BarPage() {
  return (
    <>
      <PageTitleBand title="Our bar" description="Spend some time around the guesthouse." breadcrumbs={[{ label: 'Home', to: '/' }]} />
      <div className="site-container space-y-12 py-12 lg:space-y-16 lg:py-20">
        <section aria-labelledby="bar-welcome" className={cn('grid items-center gap-8 rounded-xl bg-surface p-6 shadow-card md:p-8 lg:p-12', barContent.image && 'md:grid-cols-2')}>
          {barContent.image && <img src={barContent.image.src} alt={barContent.image.alt} width={barContent.image.width} height={barContent.image.height} className="aspect-4/3 w-full rounded-lg object-cover" />}
          <div className="max-w-prose space-y-6">
            <SectionHeading id="bar-welcome" title="A place to pause in Nairobi" align="left" />
            <p>Dorchester Inn has an in-house bar and restaurant alongside its private guest rooms in Ruaraka. Speak to the team about drinks, dining and arrangements for your visit.</p>
            <p>Ask staff about pool-table games and football screenings. The pool table is for games; it is not a swimming pool.</p>
            <ActionLink to="/cocktail-happy-hour">Check happy-hour status</ActionLink>
          </div>
        </section>
        <section aria-labelledby="bar-around" className="space-y-8">
          <SectionHeading id="bar-around" title="Around the guesthouse" description="Explore your options, then check the practical details with the team." />
          <div className="grid gap-6 md:grid-cols-3">
            <article className="space-y-5 rounded-lg bg-surface p-6 shadow-card">
              <GlassWater aria-hidden="true" className="size-8 text-primary" />
              <h3>Cocktail happy hour</h3>
              <p>Check the current status before visiting for a promotion. An offer is only available when the team confirms its schedule and terms.</p>
              <ActionLink to="/cocktail-happy-hour">Happy-hour details</ActionLink>
            </article>
            <article className="space-y-5 rounded-lg bg-surface p-6 shadow-card">
              <Utensils aria-hidden="true" className="size-8 text-primary" />
              <h3>Food &amp; drink</h3>
              <p>Ask staff about the current selection, prices, serving times and dietary requirements before your visit.</p>
              <ActionLink href={businessInfo.phone.href}>Ask about dining</ActionLink>
            </article>
            <article className="space-y-5 rounded-lg bg-surface p-6 shadow-card">
              <Armchair aria-hidden="true" className="size-8 text-primary" />
              <h3>The lounge</h3>
              <p>Lounge access is included for staying guests, with no additional access charge.</p>
              <ActionLink to="/services/lounge">Explore the lounge</ActionLink>
            </article>
          </div>
        </section>
        <section aria-labelledby="bar-visit" className="space-y-6 rounded-lg bg-surface p-6 md:p-8">
          <h2 id="bar-visit">Plan your visit</h2>
          <p>{businessInfo.address}</p>
          <p>Please confirm opening times and any arrangements with staff before travelling.</p>
          <div className="flex flex-wrap gap-4">
            <ActionLink href={businessInfo.phone.href}>Call {businessInfo.phone.label}</ActionLink>
            <ActionLink href={businessInfo.email.href}>Email the team</ActionLink>
            <ActionLink to="/rooms">Explore our rooms</ActionLink>
          </div>
        </section>
      </div>
    </>
  )
}
