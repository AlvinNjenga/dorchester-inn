import { useSearchParams } from 'react-router'
import PageTitleBand from '@/components/PageTitleBand'
import StayRequest from '@/components/StayRequest'
import ActionLink from '@/components/ActionLink'
import { rooms } from '@/content/rooms'

export default function BookingPage() {
  const [params] = useSearchParams()
  const room = rooms.find(item => item.slug === params.get('room'))
  return <>
    <PageTitleBand title="Request a stay" breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container space-y-6 py-12 lg:py-20">
      <h2>{room?.title ?? 'Plan your stay'}</h2>
      <StayRequest room={room} />
      <ActionLink quiet to="/rooms">Compare rooms</ActionLink>
    </div>
  </>
}
