import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, MapPin } from 'lucide-react'
import { and, arrayOverlaps, eq, inArray, lte } from 'drizzle-orm'
import { CopyPhoneButton } from '../../components/CopyPhoneButton'
import { getDb } from '../../db'
import { tutors } from '../../db/schema'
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
  const { classLevel, board, gender, location, budget, mode, prefTutorGender: tutorGender, prefQualification: qualification } = criteria.data
  const modes = mode === 'both' ? ['home', 'online', 'both'] : [mode, 'both']
  const filters = [
    eq(tutors.isActive, true),
    lte(tutors.minFee, budget),
    arrayOverlaps(tutors.prefLocations, [location]),
    arrayOverlaps(tutors.classes, [classLevel]),
    arrayOverlaps(tutors.boards, [board]),
    arrayOverlaps(tutors.modes, modes),
    arrayOverlaps(tutors.prefStudentGenders, [gender, 'any']),
  ]
  if (tutorGender !== 'any') {
    filters.push(inArray(tutors.gender, [tutorGender, 'any']))
  }
  if (qualification !== 'any') {
    filters.push(inArray(tutors.qualification, [qualification, 'any']))
  }

  const matchingTutors = await getDb()
    .select({
      id: tutors.id,
      fullName: tutors.fullName,
      phoneNumber: tutors.phoneNumber,
      qualification: tutors.qualification,
      gender: tutors.gender,
      minFee: tutors.minFee,
      baseLocation: tutors.baseLocation,
      prefLocations: tutors.prefLocations,
      classes: tutors.classes,
      modes: tutors.modes,
    })
    .from(tutors)
    .where(and(...filters))
    .limit(30)
  const results = matchingTutors.map((tutor) => ({
    id: tutor.id,
    fullName: tutor.fullName,
    phoneNumber: tutor.phoneNumber,
    qualification: tutor.qualification,
    gender: tutor.gender,
    minFee: tutor.minFee,
    baseLocation: tutor.baseLocation,
    prefLocations: tutor.prefLocations,
    classes: tutor.classes,
    modes: tutor.modes,
  }))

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
