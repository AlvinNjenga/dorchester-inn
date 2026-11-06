import { useState } from 'react'
import type { CatalogueImage } from '@/content/catalogue'

export default function GalleryImage({ image, full = false }: { image: CatalogueImage; full?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <div role="img" aria-label={image.alt} className={`${full ? 'min-h-40' : 'aspect-4/3'} flex w-full items-center justify-center rounded-sm bg-background p-6 text-center text-text-muted`}>
      Photograph unavailable. {image.alt}
    </div>
  ) : (
    <img {...image} loading={full ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)}
      className={full ? 'mx-auto max-h-[55dvh] w-full rounded-sm object-contain' : 'aspect-4/3 w-full rounded-sm object-cover'} />
  )
}
