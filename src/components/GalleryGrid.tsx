import { cn } from '@/lib/utils'
import { useState } from 'react'
import GalleryImage from '@/components/GalleryImage'
import ImageLightbox from '@/components/ImageLightbox'
import type { GalleryItem } from '@/content/gallery'

export default function GalleryGrid({ items, featured = false }: { items: readonly GalleryItem[]; featured?: boolean }) {
  const [active, setActive] = useState<number | null>(null)
  const [opener, setOpener] = useState<HTMLButtonElement | null>(null)

  if (items.length === 0) return <p className="text-center">Photographs are unavailable right now. Contact the team with questions about your stay.</p>

  return (
    <>
      <div className={cn('grid gap-6', featured ? 'grid-cols-2 md:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3')}>
        {items.map(({ id, image, caption }, index) => (
          <figure key={id} className={cn('min-w-0', featured ? index === 0 ? 'col-span-2 md:row-span-2' : '' : 'rounded-lg bg-surface p-2 shadow-card')}>
            <button type="button" className="block w-full cursor-zoom-in rounded-sm" aria-label={`Open photograph: ${caption}`}
              onClick={event => { setOpener(event.currentTarget); setActive(index) }}>
              <GalleryImage image={image} className={cn(
                featured && (index === 0 ? 'md:aspect-auto md:h-[475px]' : 'aspect-[4/5] md:aspect-auto md:h-[280px]'),
                id === 'massage-chair' && 'object-[50%_75%]',
              )} />
            </button>
            <figcaption className={cn('text-sm/normal text-text-muted wrap-anywhere', featured ? 'pt-3' : 'p-4 text-center')}>{caption}</figcaption>
          </figure>
        ))}
      {featured && <div className="col-span-2 space-y-4"><h3>See the space before your stay</h3><p className="max-w-md text-base text-text-muted">Browse the room photographs, then ask the team about the option that suits your visit.</p></div>}
      </div>
      <ImageLightbox items={items} index={active} onIndexChange={setActive} returnFocus={opener} />
    </>
  )
}
