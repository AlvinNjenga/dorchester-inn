// Conservative migration of the original FAQ topics. Operational policies that
// conflict with pending owner decisions are routed to staff, not republished.
export const faqGroups = [
  { title: 'Booking & stays', items: [
    { question: 'How do I request a room?', answer: 'Email or call with your dates, guest count and preferred tier. Staff must confirm availability and your booking.', to: '/make-a-booking', label: 'Request a stay' },
    { question: 'Which rooms can I choose from?', answer: 'Compare Basic, Standard and Deluxe Double rooms, with nightly rates in USD and KES.', to: '/rooms', label: 'Compare rooms' },
    { question: 'Can I arrange a group stay?', answer: 'Discuss your group size and dates with staff before making plans.' },
    { question: 'What are the payment, cancellation and arrival policies?', answer: 'Ask staff to confirm payment arrangements, cancellation terms and check-in/check-out times for your stay. Discuss early or late arrival before travelling.' },
  ] },
  { title: 'Facilities & food', items: [
    { question: 'Is there somewhere to eat and drink?', answer: 'There is an in-house bar and restaurant. Check serving times, dietary requests and meal inclusions with staff.', to: '/our-bar', label: 'Explore our bar' },
    { question: 'Is lounge access included?', answer: 'Lounge access is included for staying guests, with no additional access charge.', to: '/services/lounge', label: 'Explore the lounge' },
    { question: 'How long is a massage chair session?', answer: 'Sessions last 15–30 minutes. Staying guests receive a discount; ask staff for current prices and usage arrangements.', to: '/services/massage-chair', label: 'Massage chair information' },
    { question: 'What should I check before packing?', answer: 'Confirm Wi-Fi, laundry, towels, toiletries, luggage storage and any room requirements directly with the team.' },
  ] },
  { title: 'Getting here', items: [
    { question: 'Where is Dorchester Inn?', answer: 'On Outering Road, off Thika Road, opposite Qwetu Student Apartments in Ruaraka, Nairobi.' },
    { question: 'Can you help with arrival or exploring Nairobi?', answer: 'Ask staff about airport transfers, transport and excursions before travelling. Confirm any charges and arrangements directly.' },
  ] },
] as const
