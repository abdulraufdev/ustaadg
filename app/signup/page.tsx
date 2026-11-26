import type { Metadata } from 'next'
import Link from 'next/link'
import { signup } from './actions'

export const metadata: Metadata = { title: 'Create an account' }
type Props = { searchParams: Promise<{ error?: string }> }

export default async function SignupPage({ searchParams }: Props) {
  const { error } = await searchParams
  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Get started</span><h1>Create your account.</h1><p>Join as a student or set up your tutor profile.</p></div>
        <form action={signup} className="form-panel" style={{ maxWidth: 500 }}>
          {error === 'rate-limit' ? <p className="form-error" role="alert">Too many requests. Please wait a minute and try again.</p> : error === 'exists' ? <p className="form-error" role="alert">An account with that email already exists.</p> : error && <p className="form-error" role="alert">Check your details. Passwords must have at least 12 characters.</p>}
          <div className="form-grid">
            <div className="field field-full"><label htmlFor="role">I’m joining as a</label><select id="role" name="role" defaultValue="student"><option value="student">Student or parent</option><option value="tutor">Tutor</option></select></div>
            <div className="field field-full"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" required autoComplete="email" maxLength={254} /></div>
            <div className="field field-full"><label htmlFor="phoneNumber">Phone number (optional)</label><input id="phoneNumber" name="phoneNumber" type="tel" autoComplete="tel" maxLength={24} /></div>
            <div className="field field-full"><label htmlFor="password">Password (12 characters minimum)</label><input id="password" name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" /></div>
          </div>
          <button type="submit" className="button button-primary form-submit">Create account</button>
          <p className="form-help">Already have an account? <Link href="/login">Log in</Link></p>
        </form>
      </div>
    </main>
  )
}
