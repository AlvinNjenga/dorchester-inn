import LocationMap from '@/components/LocationMap'
import type { ReactNode } from 'react'
import AmenityTile from '@/components/AmenityTile'
import HomeHero from '@/components/HomeHero'
import StoryMosaic from '@/components/StoryMosaic'
import HomeLowerSections from '@/components/HomeLowerSections'
import { homeStories } from '@/content/home'
import { amenities } from '@/content/catalogue'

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
      <HomeLowerSections publications={publications} />
      <div className="site-container pb-12 lg:pb-20">
        <LocationMap />
      </div>
    </>
  )
}
