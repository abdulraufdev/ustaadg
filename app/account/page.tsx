import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { logout } from '../logout/actions'
import { getSession } from '../../lib/auth'

export const metadata: Metadata = { title: 'Your account' }

export default async function AccountPage() {
  const session = await getSession()
  if (!session) redirect('/login')

  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Your account</span><h1>Signed in as {session.role}.</h1><p>Manage your Tutorly session.</p></div>
        <form action={logout} className="form-panel" style={{ maxWidth: 500 }}>
          <button type="submit" className="button button-secondary">Sign out</button>
        </form>
      </div>
    </main>
  )
}
