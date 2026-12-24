import { stayUrl } from '@/content/enquiries'
import PageTitleBand from '@/components/PageTitleBand'
import ActionLink from '@/components/ActionLink'
import { faqGroups } from '@/content/faqs'
import { businessInfo } from '@/content/business'

export default function FaqsPage() {
  return <>
    <PageTitleBand title="FAQs" description="A few useful starting points for planning your stay." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container max-w-[800px] space-y-10 pt-8 pb-12 lg:space-y-16 lg:pt-12 lg:pb-20">
      {faqGroups.map((group, index) => <section key={group.title} aria-labelledby={`faq-group-${index}`} className="space-y-6"><h2 id={`faq-group-${index}`}>{group.title}</h2><div className="space-y-4">{group.items.map(item => <details key={item.question} className="rounded-lg border border-border bg-surface p-6"><summary className="cursor-pointer rounded-sm font-semibold text-primary">{item.question}</summary><div className="space-y-4 pt-5"><p>{item.answer}</p>{'href' in item && <ActionLink href={item.href}>{item.label}</ActionLink>}{'to' in item && <ActionLink to={item.to}>{item.label}</ActionLink>}</div></details>)}</div></section>)}
      <section aria-labelledby="more-questions" className="space-y-6 rounded-lg bg-surface p-6 md:p-8"><h2 id="more-questions">Still have a question?</h2><p>Speak to the team about your plans and any requirements before you book.</p><div className="flex flex-wrap gap-4"><ActionLink href={businessInfo.phone.href}>Call the guesthouse</ActionLink><ActionLink href={stayUrl()}>Request a stay on WhatsApp</ActionLink></div></section>
    </div>
  </>
}
