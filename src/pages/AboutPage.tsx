import PageTitleBand from '@/components/PageTitleBand'
import StoryMosaic from '@/components/StoryMosaic'
import ActionLink from '@/components/ActionLink'
import { homeStories } from '@/content/home'
import { businessInfo } from '@/content/business'

export default function AboutPage() {
  return <>
    <PageTitleBand title="About us" description="A private-room guesthouse for backpackers and budget travellers in Nairobi." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container space-y-12 py-12 lg:space-y-16 lg:py-20">
      <StoryMosaic items={homeStories} />
      <section aria-labelledby="about-location" className="space-y-6 rounded-lg bg-surface p-6 md:p-8"><h2 id="about-location">Your base in Ruaraka</h2><p>{businessInfo.address}</p><p>Private rooms, an in-house bar and restaurant give you a place to stay and spend time between your Nairobi plans. Talk to the team about your visit and any requirements before requesting a room.</p><div className="flex flex-wrap gap-4"><ActionLink to="/make-a-booking">Request a stay</ActionLink><ActionLink href={businessInfo.phone.href}>Speak to the team</ActionLink></div></section>
    </div>
  </>
}
