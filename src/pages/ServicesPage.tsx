import PageTitleBand from '@/components/PageTitleBand'
import ServiceCard from '@/components/ServiceCard'
import {
  BedDouble, Binoculars, Car, Clock, Coffee, Compass,
  LockKeyhole, Map, Plane, ShowerHead, Utensils, Wifi, Wind,
} from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import ActionLink from '@/components/ActionLink'
import { serviceCatalogue } from '@/content/services'
import { businessInfo } from '@/content/business'

const stayAmenities = [
  { icon: BedDouble, title: 'Private rooms', copy: 'Choose a Basic, Standard or Deluxe Double for your stay.' },
  { icon: Wifi, title: 'Free Wi-Fi', copy: 'Plan your next stop or catch up with family back home.' },
  { icon: Utensils, title: 'Restaurant', copy: 'Enjoy home-style Kenyan cooking at the guesthouse.' },
  { icon: Coffee, title: 'Tea & coffee', copy: 'Help yourself to a complimentary cup in your room.' },
  { icon: Clock, title: 'Reception', copy: 'Arriving late? Call ahead to confirm check-in arrangements.' },
  { icon: Plane, title: 'Airport transfers', copy: 'Ask about pick-up times and fares before you fly.' },
  { icon: Wind, title: 'Hair dryer', copy: 'Check availability with reception before you pack.' },
  { icon: LockKeyhole, title: 'Secure storage', copy: 'Ask the team where you can leave your belongings.' },
  { icon: ShowerHead, title: 'En-suite bathrooms', copy: 'Enjoy the privacy of a bathroom in your room.' },
  { icon: Compass, title: 'Travel assistance', copy: 'Get help planning your route from Ruaraka.' },
]

const travelOptions = [
  { icon: Binoculars, label: 'Safaris and excursions' },
  { icon: Map, label: 'Local recommendations' },
  { icon: Car, label: 'Transport assistance' },
]

export default function ServicesPage() {
  return <>
    <PageTitleBand title="Services" description="Make the most of your time around the guesthouse." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container space-y-12 pt-8 pb-12 lg:space-y-16 lg:pt-12 lg:pb-20">
      <section aria-label="Guesthouse services" className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">{serviceCatalogue.map(service => <ServiceCard key={service.slug} service={service} />)}</section>
      <section aria-labelledby="amenities-heading" className="space-y-10 border-t border-border pt-12 lg:pt-16">
        <SectionHeading id="amenities-heading" title="Everything you need for your stay" />
        <dl className="grid grid-cols-2 gap-x-5 gap-y-10 text-center md:grid-cols-3 md:max-lg:[&>div:last-child]:col-start-2 lg:grid-cols-5 lg:gap-y-12">
          {stayAmenities.map(({ icon: Icon, title, copy }) => (
            <div key={title}>
              <dt className="font-semibold text-primary">
                <span aria-hidden="true" className="relative isolate mx-auto mb-4 block size-11 before:absolute before:-top-0.5 before:-right-1 before:-z-10 before:size-7 before:rounded-full before:bg-gold">
                  <Icon strokeWidth={1.5} className="size-full" />
                </span>
                {title}
              </dt>
              <dd className="mx-auto mt-2 max-w-60 text-sm/6 text-text-muted">{copy}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
    <section aria-labelledby="discover-kenya" className="bg-primary py-12 text-center text-surface lg:py-20">
      <div className="site-container space-y-8">
        <div className="space-y-4">
          <h2 id="discover-kenya" className="text-surface">Discover Kenya with us</h2>
          <p className="mx-auto max-w-2xl">Have an afternoon in Nairobi or a week to explore Kenya? Tell us how much time you have and what you’d love to see. Our team can help you plan the trip from Ruaraka.</p>
        </div>
        <ul className="mx-auto grid max-w-4xl gap-5 md:grid-cols-3">
          {travelOptions.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-4 text-left font-medium md:flex-col md:text-center">
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 shrink-0 text-gold" />
              {label}
            </li>
          ))}
        </ul>
        <ActionLink href={businessInfo.phone.href}>Talk to our team</ActionLink>
      </div>
    </section>
  </>
}
