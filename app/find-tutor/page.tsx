import type { Metadata } from 'next'
import { requireSearchAccess } from '../../lib/require-search-access'
import { SearchForm } from './SearchForm'

export const metadata: Metadata = { title: 'Find a tutor' }

type Props = { searchParams: Promise<{ error?: string }> }

export default async function FindTutorPage({ searchParams }: Props) {
  await requireSearchAccess()
  const { error } = await searchParams
  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Your tutor search</span><h1>Tell us what you’re looking for.</h1><p>We’ll use these details to find active tutors that suit your requirements.</p></div>
        <SearchForm error={Boolean(error)} />
      </div>
    </main>
  )
}
