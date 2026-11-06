import type { ReactNode } from 'react'
import AmenityTile from '@/components/AmenityTile'
import HomeHero from '@/components/HomeHero'
import StoryMosaic from '@/components/StoryMosaic'
import CatalogueGrid from '@/components/CatalogueGrid'
import RoomCard from '@/components/RoomCard'
import ServiceCard from '@/components/ServiceCard'
import SectionHeading from '@/components/SectionHeading'
import GalleryCarousel from '@/components/GalleryCarousel'
import HomePublications from '@/components/HomePublications'
import { amenities } from '@/content/catalogue'
import { homeFeedback, homeGallery, homeSections, homeStories } from '@/content/home'
import { rooms } from '@/content/rooms'
import { serviceCatalogue } from '@/content/services'

export default function HomePage({ publications }: { publications?: ReactNode }) {
  return (
    <>
      <div className="grid grid-cols-1 grid-rows-[auto_3rem_auto]">
        <HomeHero />
        <section aria-label="Guesthouse amenities" className="site-container relative z-10 col-start-1 row-start-2 row-end-4 rounded-xl bg-surface p-2 shadow-card">
          <div className="grid min-w-0 grid-cols-2 gap-2 lg:grid-cols-4">
            {amenities.map(amenity => <AmenityTile key={amenity.id} amenity={amenity} />)}
          </div>
        </section>
      </div>
      <div className="site-container py-12 lg:py-20">
        <StoryMosaic items={homeStories} />
      </div>
      <section id="gallery" aria-labelledby="home-gallery-title" className="bg-surface py-12 lg:py-20">
        <div className="site-container space-y-8">
          <SectionHeading id="home-gallery-title" {...homeSections.gallery} />
          <GalleryCarousel items={homeGallery} />
        </div>
      </section>
      <section aria-labelledby="home-rooms-title" className="site-container space-y-8 py-12 lg:py-20">
        <SectionHeading id="home-rooms-title" {...homeSections.rooms} />
        <CatalogueGrid>{rooms.map(room => <RoomCard key={room.slug} room={room} />)}</CatalogueGrid>
      </section>
      <section aria-labelledby="home-services-title" className="bg-surface py-12 lg:py-20">
        <div className="site-container space-y-8">
          <SectionHeading id="home-services-title" {...homeSections.services} />
          <CatalogueGrid>{serviceCatalogue.map(service => <ServiceCard key={service.slug} service={service} />)}</CatalogueGrid>
        </div>
      </section>
      {homeFeedback.length > 0 && (
        <section aria-labelledby="home-feedback-title" className="site-container space-y-8 py-12 lg:py-20">
          <SectionHeading id="home-feedback-title" title="Feedback from our guests" />
          <CatalogueGrid>
            {homeFeedback.map(feedback => (
              <figure key={feedback.id} className="min-w-0 space-y-4 rounded-lg bg-surface p-6 wrap-anywhere">
                <blockquote><p>{feedback.quote}</p></blockquote>
                <figcaption className="font-semibold">{feedback.attribution}</figcaption>
              </figure>
            ))}
          </CatalogueGrid>
        </section>
      )}
      <HomePublications>{publications}</HomePublications>
    </>
  )
}
