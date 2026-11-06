import { Form, useSearchParams } from 'react-router'
import PageTitleBand from '@/components/PageTitleBand'
import StayRequest from '@/components/StayRequest'
import ActionLink from '@/components/ActionLink'
import { rooms } from '@/content/rooms'
import { enquiryLinks, readStayPreferences } from '@/content/enquiries'

const controlClass = 'block min-h-12 w-full min-w-0 rounded-sm border border-text-muted bg-surface p-3 text-primary focus:outline-2 focus:outline-offset-4 focus:outline-primary'

export default function BookingPage() {
  const [params] = useSearchParams()
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Nairobi', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  const preference = readStayPreferences(params, today)
  return <>
    <PageTitleBand title="Make a booking" description="Plan a stay with our team in Nairobi." breadcrumbs={[{ label: 'Home', to: '/' }]} />
    <div className="site-container grid items-start gap-8 py-12 lg:grid-cols-2 lg:gap-12 lg:py-20">
      <section className="min-w-0 space-y-6 rounded-lg bg-surface p-6 shadow-card md:p-8" aria-labelledby="stay-preferences">
        <h2 id="stay-preferences">Plan your stay</h2>
        <p>Choose your preferences to include in an email draft. This does not reserve a room or check live availability.</p>
        <Form method="get" action="/make-a-booking" className="space-y-5">
          <label className="block space-y-2"><span>Room preference</span><select name="room" defaultValue={preference.room?.slug ?? ''} key={preference.room?.slug ?? 'any'} className={controlClass}><option value="">Any room — please advise</option>{rooms.map(room => <option key={room.slug} value={room.slug}>{room.title}</option>)}</select></label>
          <label className="block space-y-2"><span>Arrival date</span><input type="date" name="arrival" min={today} required defaultValue={preference.arrival} key={`arrival-${preference.arrival}`} className={controlClass} /></label>
          <label className="block space-y-2"><span>Departure date</span><input type="date" name="departure" min={preference.arrival ?? today} required defaultValue={preference.departure} key={`departure-${preference.departure}`} className={controlClass} /></label>
          <button className="button-primary" type="submit">Use these preferences</button>
        </Form>
        <p className="text-sm/normal">Only room and date preferences appear in this page’s URL. Share personal contact details directly with the team.</p>
        <ActionLink to="/rooms">Compare rooms</ActionLink>
      </section>
      <section className="min-w-0 space-y-6 rounded-lg bg-surface p-6 md:p-8" aria-labelledby="stay-request">
        <h2 id="stay-request">Request your stay</h2>
        <div aria-live="polite" className="space-y-3">
          {preference.roomError && <p>We couldn’t recognise that room preference. Choose a room or tell the team what you need.</p>}
          {preference.dateError && <p>Please choose valid dates: arrival must be today or later, and departure must be after arrival. Invalid dates have not been included in your email draft.</p>}
          {preference.room && <p>Room preference: <strong>{preference.room.title}</strong></p>}
          {preference.arrival && <p>Stay dates: <strong>{preference.arrival} to {preference.departure}</strong></p>}
        </div>
        <StayRequest room={preference.room} arrival={preference.arrival} departure={preference.departure} />
        <hr className="border-border" />
        <h3>Prefer the original booking form?</h3>
        <p>Open our existing WordPress form and enter your preferences there. Room and dates are not transferred automatically. Confirm current prices and payment arrangements with staff.</p>
        <ActionLink href={enquiryLinks.booking}>Open the original booking form</ActionLink>
        <p className="text-sm/normal">The form opens on dorchesterinnke.com. If it is unavailable, call or email the team. A booking is agreed only after staff confirm it.</p>
      </section>
    </div>
  </>
}
