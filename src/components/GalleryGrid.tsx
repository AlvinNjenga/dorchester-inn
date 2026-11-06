import { useState } from 'react'
import CatalogueGrid from '@/components/CatalogueGrid'
import GalleryImage from '@/components/GalleryImage'
import ImageLightbox from '@/components/ImageLightbox'
import type { GalleryItem } from '@/content/gallery'

export default function GalleryGrid({ items }: { items: readonly GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null)
  const [opener, setOpener] = useState<HTMLButtonElement | null>(null)

  if (items.length === 0) return <p className="text-center">Photographs are unavailable right now. Contact the team with questions about your stay.</p>

  return (
    <>
      <CatalogueGrid>
        {items.map(({ id, image, caption }, index) => (
          <figure key={id} className="min-w-0 rounded-lg bg-surface p-2 shadow-card">
            <button type="button" className="block w-full cursor-zoom-in rounded-sm" aria-label={`Open photograph: ${caption}`}
              onClick={event => { setOpener(event.currentTarget); setActive(index) }}>
              <GalleryImage image={image} />
            </button>
            <figcaption className="p-4 text-center text-sm/normal text-text-muted wrap-anywhere">{caption}</figcaption>
          </figure>
        ))}
      </CatalogueGrid>
      <ImageLightbox items={items} index={active} onIndexChange={setActive} returnFocus={opener} />
    </>
  )
}
