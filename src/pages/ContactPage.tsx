import PageTitleBand from '@/components/PageTitleBand'
import ContactTile from '@/components/ContactTile'
import ActionLink from '@/components/ActionLink'
import { businessInfo } from '@/content/business'
import { enquiryLinks } from '@/content/enquiries'

export default function ContactPage() {
  return <>
    <PageTitleBand title="Contact us" description="Talk to our team about your visit." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container space-y-12 py-12 lg:space-y-16 lg:py-20">
      <section aria-label="Contact details" className="grid gap-6 md:grid-cols-3">
        <ContactTile icon="phone" title="Call us" headingLevel="h2" value={businessInfo.phone.label} action={{ label: 'Call the team', href: businessInfo.phone.href }} />
        <ContactTile icon="email" title="Email us" headingLevel="h2" value={businessInfo.email.label} action={{ label: 'Email the team', href: businessInfo.email.href }} />
        <ContactTile icon="address" title="Find us" headingLevel="h2" value={businessInfo.address} action={{ label: 'Ask for arrival directions', href: businessInfo.phone.href }} />
      </section>
      <div className="grid items-start gap-8 lg:grid-cols-2">
        <section aria-labelledby="contact-message" className="space-y-6 rounded-lg bg-surface p-6 shadow-card md:p-8">
          <h2 id="contact-message">Send us a message</h2>
          <p>For general questions, use our existing contact form on dorchesterinnke.com. You can also call or email us directly.</p>
          <ActionLink href={enquiryLinks.contact}>Open the original contact form</ActionLink>
          <p className="text-sm/normal">If the form is unavailable, use the phone or email details above. Opening the form does not send a message.</p>
          <h3>Planning an overnight stay?</h3>
          <p>Choose your room and dates on our booking page, then send a stay request to the team.</p>
          <ActionLink to="/make-a-booking">Request a stay</ActionLink>
        </section>
        <section aria-labelledby="contact-arrival" className="space-y-6 rounded-lg bg-surface p-6 md:p-8">
          <h2 id="contact-arrival">Before you travel</h2>
          <p>Find us on Outering Road, off Thika Road, opposite Qwetu Student Apartments in Ruaraka, Nairobi.</p>
          <p>Please call for the entrance location and arrival directions before travelling. Discuss any early or late arrival and transport arrangements with staff.</p>
          <p>A confirmed map pin will be added here once the property location has been checked.</p>
          <ActionLink href={businessInfo.phone.href}>Call for directions</ActionLink>
        </section>
      </div>
    </div>
  </>
}
