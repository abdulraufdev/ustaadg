import type { Metadata } from 'next'
import Link from 'next/link'
import { and, arrayOverlaps, eq, lte, or } from 'drizzle-orm'
import { ArrowLeft, MapPin } from 'lucide-react'
import { tutors } from '../../db/schema'
import { db } from '../../db'
import { CopyPhoneButton } from '../../components/CopyPhoneButton'
import { normalize } from '../../lib/utils/formatters'
import { SITE } from '../../config/site'
import { matchCriteriaSchema } from '../../lib/validation'
import { requireSearchAccess } from '../../lib/require-search-access'

export const metadata: Metadata = { title: 'Your tutor matches' }
export const dynamic = 'force-dynamic'

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

function value(params: Record<string, string | string[] | undefined>, key: string) {
  const item = params[key]
  return typeof item === 'string' ? item : ''
}

export default async function MatchesPage({ searchParams }: Props) {
  await requireSearchAccess()
  const params = await searchParams
  const criteria = matchCriteriaSchema.safeParse({
    classLevel: normalize(value(params, 'class')),
    board: normalize(value(params, 'board')),
    gender: normalize(value(params, 'gender')),
    location: normalize(value(params, 'location')),
    budget: value(params, 'budget'),
    mode: normalize(value(params, 'mode')),
    prefTutorGender: normalize(value(params, 'tutorGender')),
    prefQualification: normalize(value(params, 'qualification')),
  })

  if (!criteria.success) {
    return <main className="page-shell"><div className="container"><div className="empty-state"><h2>Start with your learning needs</h2><p>Complete a tutor search first to see the best matches for you.</p><Link className="button button-primary" href="/find-tutor">Find a tutor</Link></div></div></main>
  }
  if (!db) throw new Error('Database is not configured. Add DATABASE_URL to load tutor matches.')

  const { classLevel, board, gender, location, budget, mode, prefTutorGender: tutorGender, prefQualification: qualification } = criteria.data
  const modes = mode === 'both' ? ['home', 'online', 'both'] : [mode, 'both']
  const results = await db.select().from(tutors).where(and(
    eq(tutors.isActive, true),
    lte(tutors.minFee, budget),
    arrayOverlaps(tutors.prefLocations, [location]),
    arrayOverlaps(tutors.classes, [classLevel]),
    arrayOverlaps(tutors.boards, [board]),
    arrayOverlaps(tutors.modes, modes),
    tutorGender === 'any' ? undefined : or(eq(tutors.gender, tutorGender), eq(tutors.gender, 'any')),
    arrayOverlaps(tutors.prefStudentGenders, [gender, 'any']),
    qualification === 'any' ? undefined : or(eq(tutors.qualification, qualification), eq(tutors.qualification, 'any')),
  )).limit(30)

  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Your results</span><h1>{results.length ? `${results.length} tutor${results.length === 1 ? '' : 's'} match your search` : 'Let’s broaden your search'}</h1><p>{classLevel.toUpperCase()} · {board.toUpperCase()} · {location.replace(/\b\w/g, (letter) => letter.toUpperCase())} · Up to Rs. {budget.toLocaleString()}</p></div>
        {results.length ? (
          <div className="tutor-grid">
            {results.map((tutor) => (
              <article className="tutor-card" key={tutor.id}>
                <div className="tutor-card-top">
                  <div className="avatar">{tutor.fullName.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}</div>
                  <div><h3>{tutor.fullName}</h3><p>{tutor.qualification.replace(/\b\w/g, (letter) => letter.toUpperCase())} · {tutor.gender}</p></div>
                </div>
                <div className="tutor-meta"><span><MapPin size={13} /> {tutor.baseLocation}</span>{tutor.prefLocations.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div>
                <div className="tutor-meta">{tutor.classes.slice(0, 3).map((item) => <span key={item}>{item}</span>)}{tutor.modes.map((item) => <span key={item}>{item}</span>)}</div>
                <div className="tutor-bottom"><span className="tutor-fee">From Rs. {tutor.minFee.toLocaleString()} / mo</span><CopyPhoneButton phoneNumber={tutor.phoneNumber} /></div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state"><h2>No exact matches just yet</h2><p>Try a wider budget, a nearby city, or a different learning mode. You can also ask our support assistant for help.</p><Link className="button button-primary" href="/find-tutor">Adjust my search</Link>{SITE.whatsappBotUrl && <p><a href={SITE.whatsappBotUrl} target="_blank" rel="noreferrer">Contact support on WhatsApp</a></p>}</div>
        )}
        <p style={{ marginTop: 22 }}><Link href="/find-tutor"><ArrowLeft size={15} /> Edit search</Link></p>
      </div>
    </main>
  )
}
