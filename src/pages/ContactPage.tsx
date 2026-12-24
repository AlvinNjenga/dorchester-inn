import { whatsappUrl } from '@/content/enquiries'
import LocationMap from '@/components/LocationMap'
import office from '@/assets/property/office.jpg'
import PageTitleBand from '@/components/PageTitleBand'
import ContactTile from '@/components/ContactTile'
import ActionLink from '@/components/ActionLink'
import { businessInfo } from '@/content/business'
import StayRequest from '@/components/StayRequest'

export default function ContactPage() {
  return <>
    <PageTitleBand compact title="Contact us" description="Talk to our team about your visit." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <LocationMap fullWidth />
    <div className="site-container space-y-12 pt-8 pb-12 lg:space-y-16 lg:pt-12 lg:pb-20">
      <section aria-label="Contact details" className="grid gap-6 md:grid-cols-3">
        <ContactTile icon="phone" title="Call us" headingLevel="h2" value={businessInfo.phone.label} action={{ label: 'Call the team', href: businessInfo.phone.href }} />
        <ContactTile icon="whatsapp" title="WhatsApp" headingLevel="h2" value={businessInfo.phone.label} action={{ label: 'Chat on WhatsApp', href: whatsappUrl }} />
        <ContactTile icon="address" title="Find us" headingLevel="h2" value={businessInfo.address} action={{ label: 'Ask for arrival directions', href: businessInfo.phone.href }} />
      </section>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <section aria-labelledby="contact-message" className="space-y-6 rounded-lg bg-surface p-6 md:p-8">
          <h2 id="contact-message">Planning an overnight stay?</h2>
          <StayRequest />
        </section>
        <section aria-labelledby="contact-arrival" className="space-y-6 rounded-lg bg-surface p-6 md:p-8">
          <h2 id="contact-arrival">Before you travel</h2>
          <p>Please call for the entrance location and arrival directions before travelling. Discuss any early or late arrival and transport arrangements with staff.</p>
          <img src={office} alt="Dorchester Inn office with desks and guest seating" width={1920} height={1440} loading="lazy" className="aspect-video w-full rounded-lg object-cover" />
          <ActionLink quiet href={businessInfo.phone.href}>Call for directions</ActionLink>
        </section>
      </div>
    </div>
  </>
}
