import type { Metadata } from 'next'
import Link from 'next/link'
import { login } from './actions'

export const metadata: Metadata = { title: 'Log in' }
type Props = { searchParams: Promise<{ error?: string }> }

export default async function LoginPage({ searchParams }: Props) {
  const { error } = await searchParams
  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Welcome back</span><h1>Log in to Tutorly.</h1><p>Sign in to your account to continue.</p></div>
        <form action={login} className="form-panel" style={{ maxWidth: 500 }}>
          {error === 'rate-limit' ? <p className="form-error" role="alert">Too many attempts. Please wait a minute and try again.</p> : error && <p className="form-error" role="alert">Email or password is incorrect.</p>}
          <div className="form-grid">
            <div className="field field-full"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" required autoComplete="email" maxLength={254} /></div>
            <div className="field field-full"><label htmlFor="password">Password</label><input id="password" name="password" type="password" required autoComplete="current-password" maxLength={128} /></div>
          </div>
          <button type="submit" className="button button-primary form-submit">Log in</button>
          <p className="form-help">New to Tutorly? <Link href="/signup">Create an account</Link></p>
        </form>
      </div>
    </main>
  )
}
