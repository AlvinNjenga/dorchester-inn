import { useCallback, useState, useSyncExternalStore } from 'react'
import GalleryImage from '@/components/GalleryImage'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel'
import ImageLightbox from '@/components/ImageLightbox'
import type { GalleryItem } from '@/content/gallery'

function subscribeReducedMotion(notify: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)')
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}
const getReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function GalleryCarousel({ items }: { items: readonly GalleryItem[] }) {
  const [api, setApi] = useState<CarouselApi>()
  const [active, setActive] = useState<number | null>(null)
  const [opener, setOpener] = useState<HTMLButtonElement | null>(null)
  const subscribe = useCallback((notify: () => void) => {
    api?.on('select', notify)
    api?.on('reInit', notify)
    return () => { api?.off('select', notify); api?.off('reInit', notify) }
  }, [api])
  const getSnapshot = useCallback(() => api?.selectedScrollSnap() ?? 0, [api])
  const selected = useSyncExternalStore(subscribe, getSnapshot, () => 0)
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false)

  if (items.length === 0) return null

  return (
    <>
      <Carousel aria-label="Property photographs" opts={{ align: 'start', loop: false, slidesToScroll: 1, duration: reducedMotion ? 0 : 25 }} setApi={setApi}>
        <CarouselContent className="py-2">
          {items.map(({ id, image, caption }, index) => (
            <CarouselItem key={id} aria-label={`${index + 1} of ${items.length}`} className="md:basis-1/2 lg:basis-1/3">
              <figure className="rounded-lg bg-background p-2">
                <button type="button" className="block w-full cursor-zoom-in rounded-sm" aria-label={`Open photograph: ${caption}`}
                  onClick={event => { setOpener(event.currentTarget); setActive(index) }}>
                  <GalleryImage image={image} />
                </button>
                <figcaption className="p-4 text-center text-sm/normal text-text-muted">{caption}</figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        {items.length > 1 && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-2">
            <p aria-live="polite" aria-atomic="true" className="text-sm/normal">Starting photograph {selected + 1} of {items.length}</p>
            <div className="flex gap-3">
              <CarouselPrevious aria-label="Previous photographs" className="static size-11 translate-y-0 border-primary bg-surface text-primary disabled:opacity-50" />
              <CarouselNext aria-label="Next photographs" className="static size-11 translate-y-0 border-primary bg-surface text-primary disabled:opacity-50" />
            </div>
          </div>
        )}
      </Carousel>
      <ImageLightbox items={items} index={active} onIndexChange={setActive} returnFocus={opener} />
    </>
  )
}
