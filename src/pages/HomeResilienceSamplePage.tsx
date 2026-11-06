import { useParams } from 'react-router'
import HomePage from '@/pages/HomePage'
import CatalogueGrid from '@/components/CatalogueGrid'

function FailedNews(): never {
  throw new Error('Development news fixture: intentional renderer failure')
}

export default function HomeResilienceSamplePage() {
  const { newsState } = useParams<'newsState'>()
  const preview = newsState === 'loading' ? (
    <div role="status" aria-label="Loading recent articles" className="space-y-4">
      <p className="text-center">Development preview: loading recent articles.</p>
      <CatalogueGrid>
        {[1, 2, 3].map(id => <div key={id} aria-hidden="true" className="min-w-0 space-y-4 rounded-lg bg-surface p-4"><div className="aspect-3/2 rounded-sm bg-border" /><div className="h-6 w-3/4 rounded-sm bg-border" /><div className="h-4 rounded-sm bg-border" /></div>)}
      </CatalogueGrid>
    </div>
  ) : newsState === 'empty' ? (
    <p role="status" className="mx-auto max-w-prose text-center">Development preview: no recent articles to display.</p>
  ) : <FailedNews />

  return <HomePage publications={<div className="space-y-4"><p className="text-center text-sm/normal">Development-only news resilience preview: {newsState}.</p>{preview}</div>} />
}
