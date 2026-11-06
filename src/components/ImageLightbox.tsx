import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import GalleryImage from '@/components/GalleryImage'
import type { GalleryItem } from '@/content/gallery'

const controlClass = 'inline-flex min-h-11 min-w-11 max-w-full cursor-pointer flex-wrap items-center justify-center gap-2 rounded-full border border-primary bg-surface px-3 py-2 text-primary wrap-anywhere hover:bg-background aria-disabled:cursor-not-allowed aria-disabled:opacity-50'

type ImageLightboxProps = {
  items: readonly GalleryItem[]
  index: number | null
  onIndexChange: (index: number | null) => void
  returnFocus: HTMLButtonElement | null
}

export default function ImageLightbox({ items, index, onIndexChange, returnFocus }: ImageLightboxProps) {
  const current = index === null ? undefined : items[index]
  const move = (step: number) => {
    if (index !== null) onIndexChange(Math.max(0, Math.min(items.length - 1, index + step)))
  }

  return (
    <Dialog open={current !== undefined} onOpenChange={open => { if (!open) onIndexChange(null) }}>
      <DialogContent aria-modal="true" showCloseButton={false} className="max-h-[calc(100dvh-2rem)] overflow-y-auto border-border bg-surface p-4 text-primary motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none sm:max-w-5xl sm:p-6"
        onCloseAutoFocus={event => { event.preventDefault(); if (returnFocus?.isConnected) returnFocus.focus() }}
        onKeyDown={event => {
          if (event.altKey || event.ctrlKey || event.metaKey || index === null) return
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            move(event.key === 'ArrowRight' ? 1 : -1)
          }
        }}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <DialogTitle className="min-w-0 wrap-anywhere">Property photographs</DialogTitle>
          <DialogClose className={controlClass}><X aria-hidden="true" className="size-5" /><span>Close</span></DialogClose>
        </div>
        <DialogDescription>Use the arrow keys or buttons to explore. Press Escape to close.</DialogDescription>
        {current && (
          <figure className="min-w-0 space-y-4">
            <GalleryImage key={current.id} image={current.image} full />
            <figcaption aria-live="polite" aria-atomic="true" className="text-center wrap-anywhere">
              {current.caption} — Photograph {(index ?? 0) + 1} of {items.length}
            </figcaption>
          </figure>
        )}
        {items.length > 1 && (
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className={controlClass} aria-label="Previous photograph" aria-disabled={index === 0} onClick={() => move(-1)}><ArrowLeft aria-hidden="true" className="size-5" />Previous</button>
            <button type="button" className={controlClass} aria-label="Next photograph" aria-disabled={index === items.length - 1} onClick={() => move(1)}>Next<ArrowRight aria-hidden="true" className="size-5" /></button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
