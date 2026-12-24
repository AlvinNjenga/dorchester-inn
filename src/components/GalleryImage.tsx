import { cn } from '@/lib/utils'
import { useState } from 'react'
import type { CatalogueImage } from '@/content/catalogue'

export default function GalleryImage({ image, full = false, className }: { image: CatalogueImage; full?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <div role="img" aria-label={image.alt} className={`${full ? 'min-h-40' : 'aspect-4/3'} flex w-full items-center justify-center rounded-sm bg-background p-6 text-center text-text-muted`}>
      Photograph unavailable. {image.alt}
    </div>
  ) : (
    <img {...image} loading={full ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)}
      className={cn(full ? 'mx-auto max-h-[55dvh] w-full rounded-lg object-contain' : 'aspect-4/3 w-full rounded-lg object-cover', className)} />
  )
}
