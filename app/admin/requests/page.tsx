import type { Metadata } from 'next'
import { desc } from 'drizzle-orm'
import { students } from '../../../db/schema'
import { requireAdmin } from '../../../lib/require-admin'

export const metadata: Metadata = { title: 'Student requests' }
export const dynamic = 'force-dynamic'

export default async function AdminRequestsPage() {
  const db = await requireAdmin()
  const rows = await db
    .select({
      id: students.id,
      createdAt: students.createdAt,
      phoneNumber: students.phoneNumber,
      classLevel: students.classLevel,
      board: students.board,
      location: students.location,
      budget: students.budget,
      mode: students.mode,
    })
    .from(students)
    .orderBy(desc(students.createdAt))
    .limit(200)

  return (
    <main className="page-shell"><div className="container">
      <div className="page-heading"><span className="eyebrow">Admin portal</span><h1>Student search requests</h1><p>Recent requirements submitted by students and families.</p></div>
      <div className="table-wrap"><table><thead><tr><th>Submitted</th><th>Phone</th><th>Class / board</th><th>Location</th><th>Budget</th><th>Mode</th></tr></thead><tbody>
        {rows.map((request) => <tr key={request.id}><td>{new Date(request.createdAt).toLocaleDateString()}</td><td>{request.phoneNumber}</td><td>{request.classLevel} · {request.board}</td><td>{request.location}</td><td>Rs. {request.budget.toLocaleString()}</td><td>{request.mode}</td></tr>)}
      </tbody></table></div>
    </div></main>
  )
}
