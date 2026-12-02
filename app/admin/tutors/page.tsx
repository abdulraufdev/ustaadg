import type { Metadata } from 'next'
import { toggleTutor } from '../actions'
import { desc } from 'drizzle-orm'
import { tutors } from '../../../db/schema'
import { requireAdmin } from '../../../lib/require-admin'

export const metadata: Metadata = { title: 'Manage tutors' }
export const dynamic = 'force-dynamic'
type Props = { searchParams: Promise<{ error?: string }> }

export default async function AdminTutorsPage({ searchParams }: Props) {
  const { error } = await searchParams
  const db = await requireAdmin()
  const rows = await db
    .select({
      id: tutors.id,
      fullName: tutors.fullName,
      phoneNumber: tutors.phoneNumber,
      qualification: tutors.qualification,
      minFee: tutors.minFee,
      isActive: tutors.isActive,
    })
    .from(tutors)
    .orderBy(desc(tutors.createdAt))
    .limit(200)

  return (
    <main className="page-shell"><div className="container">
      <div className="page-heading"><span className="eyebrow">Admin portal</span><h1>Manage tutor profiles</h1><p>Activate or pause a tutor listing.</p></div>
      {error && <p className="form-error" role="alert">The requested change was invalid.</p>}
      <div className="table-wrap"><table><thead><tr><th>Tutor</th><th>Phone</th><th>Qualification</th><th>Fee</th><th>Status</th><th>Action</th></tr></thead><tbody>
        {rows.map((tutor) => <tr key={tutor.id}><td>{tutor.fullName}</td><td>{tutor.phoneNumber}</td><td>{tutor.qualification}</td><td>Rs. {tutor.minFee.toLocaleString()}</td><td>{tutor.isActive ? 'Active' : 'Paused'}</td><td><form action={toggleTutor}><input type="hidden" name="id" value={tutor.id} /><input type="hidden" name="active" value={String(!tutor.isActive)} /><button className="copy-button" type="submit">{tutor.isActive ? 'Pause profile' : 'Activate profile'}</button></form></td></tr>)}
      </tbody></table></div>
    </div></main>
  )
}
