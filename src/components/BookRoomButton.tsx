import ActionLink from '@/components/ActionLink'
import { stayUrl } from '@/content/enquiries'

export default function BookRoomButton() {
  return (
    <ActionLink href={stayUrl()} aria-label="Book a room on WhatsApp">
      Book a room
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor">
        <path fillRule="evenodd" d="M12 1a11 11 0 0 0-9.54 16.48L1 23l5.67-1.48A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-5.02 16.47l-3.16.83.84-3.09A9 9 0 0 1 12 3Z" />
        <path d="M8.2 6.8h.65c.3 0 .46.15.58.44l1.03 2.48c.1.25.06.45-.1.67l-.8 1c-.14.17-.14.34-.03.53a8.2 8.2 0 0 0 3.92 3.36c.22.09.4.06.55-.13l1.16-1.43c.16-.2.36-.23.6-.13l2.49 1.18c.25.12.33.26.31.54-.1 1.69-1.62 2.75-3.14 2.65-3.63-.24-8.87-4.75-9.06-8.12-.07-1.17.49-2.13 1.22-2.79.19-.17.4-.25.62-.25Z" />
      </svg>
    </ActionLink>
  )
}
