import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import heroVideo from '@/assets/home/hero.mp4'
import ActionLink from '@/components/ActionLink'
import { businessInfo } from '@/content/business'
import { homeHero } from '@/content/home'

function VideoBackground() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  if (failed) return null
  return <>
    <video ref={video} src={heroVideo} muted loop playsInline autoPlay={!reducedMotion}
      preload={reducedMotion ? 'none' : 'auto'} poster={homeHero.image.src} aria-hidden="true"
      onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)}
      className="absolute inset-0 -z-20 h-full w-full object-cover" />
    <button type="button" aria-label={playing ? 'Pause background video' : 'Play background video'}
      className="absolute right-5 bottom-15 grid size-11 cursor-pointer place-items-center rounded-full border border-white/60 bg-primary-dark/80 text-white hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:right-10 md:bottom-20"
      onClick={() => {
        const player = video.current
        if (!player) return
        if (player.paused) void player.play().catch(() => setPlaying(false))
        else player.pause()
      }}>
      {playing ? <Pause size={18} /> : <Play size={18} />}
    </button>
  </>
}

export default function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="relative isolate col-start-1 row-start-1 row-end-3 flex min-h-152 items-center bg-primary-dark pt-20 pb-28 text-center text-surface lg:min-h-[calc(100svh-5rem)] lg:pt-28 lg:pb-36">
      <img src={homeHero.image.src} alt="" width={homeHero.image.width} height={homeHero.image.height} fetchPriority="high" loading="eager" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      <VideoBackground />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary-dark/60" />
      <div className="site-container space-y-6">
        <p className="text-sm/normal font-medium tracking-wide">{homeHero.eyebrow}</p>
        <h1 id="home-title" className="mx-auto max-w-4xl text-hero text-surface">{homeHero.title}</h1>
        <p className="mx-auto max-w-prose">{homeHero.description}</p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <ActionLink to="/make-a-booking">Request a stay</ActionLink>
          <a href={businessInfo.phone.href} className="rounded-sm px-2 py-3 font-medium text-surface">Call {businessInfo.phone.label}</a>
        </div>
        <p className="mx-auto max-w-prose text-sm/normal">{homeHero.confirmation}</p>
      </div>
    </section>
  )
}
