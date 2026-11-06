import PageTitleBand from '@/components/PageTitleBand'
import CatalogueGrid from '@/components/CatalogueGrid'
import ServiceCard from '@/components/ServiceCard'
import AmenityTile from '@/components/AmenityTile'
import SectionHeading from '@/components/SectionHeading'
import ActionLink from '@/components/ActionLink'
import { serviceCatalogue } from '@/content/services'
import { amenities } from '@/content/catalogue'
import { businessInfo } from '@/content/business'

export default function ServicesPage() {
  return <>
    <PageTitleBand title="Services" description="Make the most of your time around the guesthouse." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container space-y-12 py-12 lg:space-y-16 lg:py-20">
      <section aria-labelledby="services-heading" className="space-y-8"><SectionHeading id="services-heading" title="Around Dorchester Inn" description="Explore the lounge, massage chair and in-house bar. Ask the team about current access and arrangements." /><CatalogueGrid>{serviceCatalogue.map(service => <ServiceCard key={service.slug} service={service} />)}</CatalogueGrid></section>
      <section aria-labelledby="amenities-heading" className="space-y-8"><SectionHeading id="amenities-heading" title="At the guesthouse" /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{amenities.map(amenity => <AmenityTile key={amenity.id} amenity={amenity} />)}</div></section>
      <section className="space-y-5 rounded-lg bg-surface p-6 md:p-8" aria-labelledby="service-questions"><h2 id="service-questions">Plan your visit with the team</h2><p>For service availability, dining arrangements or specific requirements, speak to staff before travelling.</p><ActionLink href={businessInfo.phone.href}>Call the guesthouse</ActionLink></section>
    </div>
  </>
}
