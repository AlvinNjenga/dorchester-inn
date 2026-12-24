import { Armchair, GlassWater } from 'lucide-react'
import { Link } from 'react-router'
import { useId } from 'react'
import ActionLink from '@/components/ActionLink'
import type { Service } from '@/content/services'
import { cn } from '@/lib/utils'

type ServiceCardProps = {
  service: Service
  headingLevel?: 'h2' | 'h3'
}

export default function ServiceCard({ service, headingLevel: Heading = 'h3' }: ServiceCardProps) {
  const headingId = useId()

  if (!service.image) {
    const Icon = service.slug === 'bar' ? GlassWater : Armchair
    return <article aria-labelledby={headingId} className="flex min-w-0 flex-col gap-4 border-t border-border py-6">
      <Icon aria-hidden="true" className="size-7" strokeWidth={1.5} />
      <Heading id={headingId}>{service.title}</Heading><p>{service.description}</p>
      <ul className="list-disc space-y-2 pl-5 text-sm text-text-muted">{service.practicalDetails.map(detail => <li key={detail}>{detail}</li>)}</ul>
      <Link to={service.to} className="mt-auto inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Explore {service.title}</Link>
    </article>
  }
  return (
    <article aria-labelledby={headingId} className="flex min-w-0 flex-col rounded-lg bg-surface p-2 shadow-card">
      <div className={cn('relative isolate flex min-w-0 flex-col justify-end rounded-sm bg-background p-4', service.image ? 'aspect-3/4' : 'min-h-44')}>
        {service.image ? (
          <img
            src={service.image.src}
            alt={service.image.alt}
            width={service.image.width}
            height={service.image.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full rounded-sm object-cover object-bottom"
          />
        ) : (
          <p className="my-auto py-6 text-center text-sm/normal text-text-muted">Ask the team about your visit</p>
        )}
        <Heading id={headingId} className="rounded-sm bg-surface p-4 text-center font-bold wrap-anywhere [font-synthesis:weight]">{service.title}</Heading>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4 p-3 wrap-anywhere sm:p-4 lg:p-6">
        <p>{service.description}</p>
        {service.practicalDetails.length > 0 && (
          <ul className="list-disc space-y-2 pl-5 text-sm/normal">
            {service.practicalDetails.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        )}
        <div className="mt-auto pt-2">
          <ActionLink to={service.to} aria-label={`Explore ${service.title}`} className="px-3 sm:px-6">Explore service</ActionLink>
        </div>
      </div>
    </article>
  )
}
