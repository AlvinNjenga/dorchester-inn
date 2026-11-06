import PageTitleBand from '@/components/PageTitleBand'
import GalleryGrid from '@/components/GalleryGrid'
import SectionHeading from '@/components/SectionHeading'
import ActionLink from '@/components/ActionLink'
import { galleryImages } from '@/content/gallery'

export default function GalleryPage() {
  return (
    <>
      <PageTitleBand title="Gallery" description="Take a closer look at the rooms at Dorchester Inn in Ruaraka, Nairobi." breadcrumbs={[{ label: 'Home', to: '/' }]} />
      <section aria-labelledby="gallery-photos-title" className="site-container space-y-8 py-12 lg:py-20">
        <SectionHeading id="gallery-photos-title" title="Inside our rooms" description="Browse our room photographs. Select a photograph to view it in full." />
        <GalleryGrid items={galleryImages} />
      </section>
      <section aria-labelledby="gallery-stay-title" className="bg-surface py-12 lg:py-20">
        <div className="site-container space-y-8">
          <SectionHeading id="gallery-stay-title" title="Plan your stay" description="Explore our rooms or contact the team with questions. Staff will confirm availability and the details of your booking." />
          <div className="flex flex-wrap justify-center gap-4">
            <ActionLink to="/rooms">Explore our rooms</ActionLink>
            <ActionLink to="/make-a-booking">Request a stay</ActionLink>
            <ActionLink to="/contact">Contact the team</ActionLink>
          </div>
        </div>
      </section>
    </>
  )
}
