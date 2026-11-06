import ActionLink from '@/components/ActionLink'
import { businessInfo } from '@/content/business'
import { homeHero } from '@/content/home'

export default function HomeHero() {
  return (
    <section aria-labelledby="home-title" className="relative isolate col-start-1 row-start-1 row-end-3 flex min-h-152 items-center bg-primary-dark pt-20 pb-28 text-center text-surface lg:min-h-[calc(100svh-5rem)] lg:pt-28 lg:pb-36">
      <img src={homeHero.image.src} alt="" width={homeHero.image.width} height={homeHero.image.height} fetchPriority="high" loading="eager" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary-dark/70" />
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
