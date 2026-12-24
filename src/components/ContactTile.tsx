import { useId } from 'react'
import { MessageCircle, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router'

const icons = { phone: Phone, whatsapp: MessageCircle, address: MapPin }

type ContactTileProps = {
  icon: keyof typeof icons
  title: string
  value: string
  action?: { label: string; href: string } | { label: string; to: string }
  headingLevel?: 'h2' | 'h3'
}

export default function ContactTile({ icon, title, value, action, headingLevel: Heading = 'h3' }: ContactTileProps) {
  const headingId = useId()
  const Icon = icons[icon]

  return (
    <article aria-labelledby={headingId} className="flex min-w-0 flex-col items-center gap-4 rounded-lg border border-border bg-surface p-6 text-center wrap-anywhere">
      <Icon aria-hidden="true" focusable="false" className="size-8 shrink-0 text-primary" strokeWidth={1.5} />
      <Heading id={headingId}>{title}</Heading>
      <p className="max-w-prose select-text">{value}</p>
      {action && (
        <div className="mt-auto max-w-full pt-2">
          {'href' in action
            ? <a className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href={action.href}>{action.label}</a>
            : <Link className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" to={action.to}>{action.label}</Link>}
        </div>
      )}
    </article>
  )
}
