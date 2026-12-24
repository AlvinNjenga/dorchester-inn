import { Link } from 'react-router'
import { useId } from 'react'
import ActionLink from '@/components/ActionLink'
import RoomCard from '@/components/RoomCard'
import GalleryGrid from '@/components/GalleryGrid'
import { rooms } from '@/content/rooms'
import { homeFeedback, homeGallery } from '@/content/home'
import { serviceCatalogue } from '@/content/services'
import HomePublications from '@/components/HomePublications'
import type { ReactNode } from 'react'

export default function HomeLowerSections({ publications }: { publications?: ReactNode }) {
  const patternId = useId()
  return <>
    <section className="site-container py-12 lg:py-20" aria-labelledby="home-rooms-title">
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl space-y-4"><h2 id="home-rooms-title">Find your place to stay</h2><p>Compare our three double-room options, then talk to the team about your stay.</p></div>
        <Link to="/rooms" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Compare all rooms</Link>
      </div>
      <div className="grid gap-9 md:grid-cols-3 md:gap-7">{rooms.map(room => <RoomCard key={room.slug} room={room} editorial />)}</div>
      <p className="mt-6 max-w-3xl text-sm text-text-muted">Staff confirm availability and total prices.</p>
    </section>
    <section className="relative isolate overflow-hidden bg-primary py-12 text-surface lg:py-20" aria-labelledby="home-services-title">
      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute -bottom-8 -left-8 -z-10 hidden size-72 text-gold opacity-[0.09] md:block" viewBox="0 0 240 240"><defs><pattern id={patternId} width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 10H32M0 20H32M10 0V32M20 0V32" fill="none" stroke="currentColor" strokeWidth="1" /></pattern></defs><rect width="240" height="240" fill={`url(#${patternId})`} /></svg>
      <div className="site-container grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <div className="space-y-6"><h2 id="home-services-title" className="max-w-md text-surface">A little time around the guesthouse</h2><p className="max-w-sm">Explore the massage chair and in-house bar. Speak to the team about arrangements for your visit.</p><ActionLink to="/services">Explore our services</ActionLink></div>
        <div className="divide-y divide-surface/20">{['bar', 'massage-chair'].map(slug => {
          const service = serviceCatalogue.find(item => item.slug === slug)!
          const title = slug === 'bar' ? 'Spend time at the bar' : 'Take a massage chair break'
          return <article key={slug} className="space-y-3 py-6 first:pt-0 last:pb-0"><h3><Link to={service.to} className="flex min-h-11 items-center justify-between gap-6 text-surface no-underline hover:underline"><span>{title}</span><span aria-hidden="true" className="text-gold">›</span></Link></h3><p className="max-w-lg text-base">{slug === 'bar' ? 'Our in-house bar is part of the guesthouse. Check current drinks and dining arrangements with staff.' : 'Sessions last 15 or 30 minutes. Ask about current prices and the discount for staying guests.'}</p></article>
        })}</div>
      </div>
    </section>
    <section id="gallery" className="bg-surface py-12 lg:py-20" aria-labelledby="home-gallery-title"><div className="site-container">
      <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><div className="space-y-4"><h2 id="home-gallery-title">A closer look inside</h2><p>Room views and small details from Dorchester Inn.</p></div><Link to="/gallery" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">View all photographs</Link></div>
      <GalleryGrid items={homeGallery} featured />
    </div></section>
    {homeFeedback.length > 0 && <section className="site-container space-y-8 py-12 lg:py-20" aria-labelledby="home-feedback-title"><h2 id="home-feedback-title">Feedback from our guests</h2>{homeFeedback.map(item => <figure key={item.id}><blockquote>{item.quote}</blockquote><figcaption>{item.attribution}</figcaption></figure>)}</section>}
    <section className="site-container grid gap-8 py-12 lg:grid-cols-[1.3fr_1fr] lg:gap-24 lg:py-16" aria-labelledby="home-stay-title"><div className="space-y-5"><h2 id="home-stay-title">Planning your Nairobi stay?</h2><p className="max-w-xl">Choose a room and share your dates with the team. Your booking is confirmed by staff.</p><ActionLink to="/make-a-booking">Request a stay</ActionLink></div><div className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12"><HomePublications compact>{publications}</HomePublications></div></section>
  </>
}
