import type { Metadata } from 'next'
import Link from 'next/link'
import { desc, eq } from 'drizzle-orm'
import { db } from '../../db'
import { tutors } from '../../db/schema'

export const metadata: Metadata = { title: 'Meet our tutors' }
export const dynamic = 'force-dynamic'

export default async function TutorsPage() {
  if (!db) throw new Error('Database is not configured. Add DATABASE_URL to view active tutor profiles.')
  const activeTutors = await db.select({
    id: tutors.id,
    fullName: tutors.fullName,
    qualification: tutors.qualification,
    gender: tutors.gender,
    minFee: tutors.minFee,
    baseLocation: tutors.baseLocation,
    prefLocations: tutors.prefLocations,
    classes: tutors.classes,
    modes: tutors.modes,
  }).from(tutors).where(eq(tutors.isActive, true)).orderBy(desc(tutors.createdAt)).limit(18)

  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Tutor community</span><h1>Meet educators ready to help.</h1><p>Browse a preview of active profiles. Phone numbers are shared only with students whose search requirements match.</p></div>
        {activeTutors.length ? <div className="tutor-grid">{activeTutors.map((tutor) => (
          <article className="tutor-card" key={tutor.id}>
            <div className="tutor-card-top"><div className="avatar">{tutor.fullName.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}</div><div><h3>{tutor.fullName}</h3><p>{tutor.qualification} · {tutor.gender}</p></div></div>
            <div className="tutor-meta"><span>{tutor.baseLocation}</span>{tutor.prefLocations.slice(0, 3).map((city) => <span key={city}>{city}</span>)}</div>
            <div className="tutor-meta">{tutor.classes.slice(0, 3).map((item) => <span key={item}>{item}</span>)}{tutor.modes.map((item) => <span key={item}>{item}</span>)}</div>
            <div className="tutor-bottom"><span className="tutor-fee">From Rs. {tutor.minFee.toLocaleString()} / mo</span><Link className="button button-primary button-small" href="/find-tutor">Match me</Link></div>
          </article>
        ))}</div> : <div className="empty-state"><h2>New tutor profiles are on their way</h2><p>Tell us what you’re looking for and check back when more profiles are available.</p><Link className="button button-primary" href="/find-tutor">Find a tutor</Link></div>}
      </div>
    </main>
  )
}
