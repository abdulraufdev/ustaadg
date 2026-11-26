import type { Metadata } from 'next'
import Link from 'next/link'
import { count, eq } from 'drizzle-orm'
import { students, tutors } from '../../db/schema'
import { requireAdmin } from '../../lib/require-admin'

export const metadata: Metadata = { title: 'Admin dashboard' }
export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const db = await requireAdmin()
  const [[tutorCount], [activeCount], [requestCount]] = await Promise.all([
    db.select({ value: count() }).from(tutors),
    db.select({ value: count() }).from(tutors).where(eq(tutors.isActive, true)),
    db.select({ value: count() }).from(students),
  ])
  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Admin portal</span><h1>Platform overview</h1><p>Manage tutor profiles and review student search requests.</p></div>
        <nav className="admin-nav"><Link className="button button-secondary" href="/admin/tutors">Manage tutors</Link><Link className="button button-secondary" href="/admin/requests">Student requests</Link></nav>
        <div className="feature-grid">
          <article className="feature-card"><p>Total tutor profiles</p><h2>{tutorCount.value}</h2></article>
          <article className="feature-card"><p>Active tutor profiles</p><h2>{activeCount.value}</h2></article>
          <article className="feature-card"><p>Student requests</p><h2>{requestCount.value}</h2></article>
        </div>
      </div>
    </main>
  )
}
