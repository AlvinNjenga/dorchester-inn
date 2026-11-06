import { data, useParams } from 'react-router'
import ServiceDetailLayout from '@/components/ServiceDetailLayout'
import { businessInfo } from '@/content/business'
import { services } from '@/content/services'

export default function ServiceDetailsPage() {
  const { serviceSlug } = useParams<'serviceSlug'>()
  const service = services.find((item) => item.slug === serviceSlug)

  if (!service) {
    throw data('Service not found', { status: 404 })
  }

  return <ServiceDetailLayout service={service} contactAction={{ label: 'Call the guesthouse', href: businessInfo.phone.href }} />
}
