import { Link } from 'react-router'
import { Component, type ReactNode } from 'react'
import ActionLink from '@/components/ActionLink'
import SectionHeading from '@/components/SectionHeading'
import { homeSections } from '@/content/home'

// Keep a future optional news renderer from replacing the whole homepage with
// the route error screen. API requests and their states remain E09-T04 work.
class PublicationsBoundary extends Component<{ children?: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) {
      return <p role="status" className="mx-auto max-w-prose text-center">Recent articles are unavailable right now. You can still visit the blog.</p>
    }
    return this.props.children
  }
}

export default function HomePublications({ children, compact = false }: { children?: ReactNode; compact?: boolean }) {
  return (
    <section aria-labelledby="home-publications-title" className={compact ? 'space-y-4' : 'site-container space-y-8 py-12 lg:py-20'}>
      <SectionHeading id="home-publications-title" {...homeSections.publications} align={compact ? 'left' : 'center'} as={compact ? 'h3' : 'h2'} />
      <PublicationsBoundary>{children}</PublicationsBoundary>
      {compact ? <Link to="/blog" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Visit the blog</Link> : <div className="text-center"><ActionLink to="/blog">Visit the blog</ActionLink></div>}
    </section>
  )
}
