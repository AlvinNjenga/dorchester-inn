import { stayUrl } from '@/content/enquiries'
import PageTitleBand from '@/components/PageTitleBand'
import GalleryGrid from '@/components/GalleryGrid'
import SectionHeading from '@/components/SectionHeading'
import ActionLink from '@/components/ActionLink'
import { galleryImages } from '@/content/gallery'

export default function GalleryPage() {
  return (
    <>
      <PageTitleBand title="Gallery" description="Explore the rooms, amenities and bar at Dorchester Inn in Ruaraka, Nairobi." breadcrumbs={[{ label: 'Home', to: '/' }]} />
      <section aria-label="Guesthouse photographs" className="site-container space-y-8 pt-8 pb-12 lg:pt-12 lg:pb-20">

        <GalleryGrid items={galleryImages} featured />
      </section>
      <section aria-labelledby="gallery-stay-title" className="bg-surface py-12 lg:py-20">
        <div className="site-container space-y-8">
          <SectionHeading id="gallery-stay-title" title="Plan your stay" description="Explore our rooms or contact the team with questions. Staff will confirm availability and the details of your booking." />
          <div className="flex flex-wrap justify-center gap-4">
            <ActionLink to="/rooms">Explore our rooms</ActionLink>
            <ActionLink href={stayUrl()}>Request a stay on WhatsApp</ActionLink>
            <ActionLink to="/contact">Contact the team</ActionLink>
          </div>
        </div>
      </section>
    </>
  )
}
