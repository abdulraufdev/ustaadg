'use client'

import { useEffect } from 'react'

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error) }, [error])
  return <main className="page-shell"><div className="container"><div className="empty-state"><h1>We couldn’t load this page.</h1><p>Please try again. If the problem continues, contact platform support.</p><button className="button button-primary" onClick={reset}>Try again</button></div></div></main>
}
