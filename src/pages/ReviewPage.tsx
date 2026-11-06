import PageTitleBand from '@/components/PageTitleBand'
import ActionLink from '@/components/ActionLink'
import ContactTile from '@/components/ContactTile'
import { enquiryLinks } from '@/content/enquiries'
import { businessInfo } from '@/content/business'

export default function ReviewPage() {
  return <>
    <PageTitleBand title="Leave a review" description="Tell us about your stay." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container grid items-start gap-8 py-12 lg:grid-cols-2 lg:gap-12 lg:py-20">
      <section aria-labelledby="private-feedback" className="space-y-6 rounded-lg bg-surface p-6 shadow-card md:p-8">
        <h2 id="private-feedback">Share private feedback</h2>
        <p>Every guest is welcome to tell us what went well and what we could improve.</p>
        <p>This opens our existing private guest feedback form on dorchesterinnke.com. It sends feedback to the property; it does not publish a public review.</p>
        <ActionLink href={enquiryLinks.feedback}>Open the private feedback form</ActionLink>
        <p className="text-sm/normal">If the form is unavailable, email or call the team. Opening a link does not submit your feedback.</p>
      </section>
      <ContactTile icon="email" title="Prefer to contact us directly?" headingLevel="h2" value={businessInfo.email.label} action={{ label: 'Email your feedback', href: `${businessInfo.email.href}?subject=Guest%20feedback` }} />
    </div>
  </>
}
