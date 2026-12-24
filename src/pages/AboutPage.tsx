import { stayUrl } from '@/content/enquiries'
import PageTitleBand from '@/components/PageTitleBand'
import StoryMosaic from '@/components/StoryMosaic'
import ActionLink from '@/components/ActionLink'
import { galleryImages } from '@/content/gallery'
import { businessInfo } from '@/content/business'

export default function AboutPage() {
  return <>
    <PageTitleBand title="About us" description="A private-room guesthouse for backpackers and budget travellers in Nairobi." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container space-y-12 pt-8 pb-12 lg:space-y-16 lg:pt-12 lg:pb-20">
      <StoryMosaic open items={[
        { id: 'about-stay', title: 'A private-room base in Nairobi', paragraphs: ['Dorchester Inn offers private rooms for backpackers and budget travellers in Ruaraka, Nairobi. Explore the room options and speak to the team about your plans.'], image: galleryImages[2].image, action: { label: 'Explore our rooms', to: '/rooms' } },
        { id: 'about-details', title: 'Time around the guesthouse', paragraphs: ['You can have a meal at our restaurant or play a game of pool in the bar. Ask the team about arrangements for your visit.'], image: galleryImages[4].image, action: { label: 'Explore our services', to: '/services' } },
      ]} />
      <section aria-labelledby="about-location" className="space-y-6 rounded-lg bg-surface p-6 md:p-8"><h2 id="about-location">Your base in Ruaraka</h2><p>{businessInfo.address}</p><p>Private rooms, an in-house bar and restaurant give you a place to stay and spend time between your Nairobi plans. Talk to the team about your visit and any requirements before requesting a room.</p><div className="flex flex-wrap gap-4"><ActionLink href={stayUrl()}>Request a stay on WhatsApp</ActionLink><ActionLink quiet href={businessInfo.phone.href}>Speak to the team</ActionLink></div></section>
    </div>
  </>
}
