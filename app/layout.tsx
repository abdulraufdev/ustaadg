import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpenCheck, MessageCircle } from 'lucide-react'
import { SITE } from '../config/site'
import './globals.css'

export const metadata: Metadata = {
  title: { default: `${SITE.name} — Find your right-fit tutor`, template: `%s | ${SITE.name}` },
  description: SITE.description,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container nav-inner">
            <Link href="/" className="brand" aria-label="Tutorly home">
              <span className="brand-mark"><BookOpenCheck size={19} /></span>
              <span>{SITE.name}</span>
            </Link>
            <nav className="nav-links" aria-label="Main navigation">
              <Link href="/tutors">Tutors</Link>
              <Link href="/about">How it works</Link>
              <Link href="/tutor/register">Teach with us</Link>
              <Link href="/account">Account</Link>
            </nav>
            <div className="nav-actions">
              <Link className="button button-secondary button-small" href="/login">Log in</Link>
              <Link className="button button-primary button-small" href="/find-tutor">Find a tutor</Link>
            </div>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <Link href="/" className="brand">
                  <span className="brand-mark"><BookOpenCheck size={19} /></span>
                  <span>{SITE.name}</span>
                </Link>
                <p>Better learning starts with the right match. Find tutors that fit your needs, location, and budget.</p>
              </div>
              <div className="footer-links">
                <strong>Explore</strong>
                <Link href="/find-tutor">Find a tutor</Link>
                <Link href="/tutors">Our tutors</Link>
                <Link href="/about">How it works</Link>
              </div>
              <div className="footer-links">
                <strong>Join Tutorly</strong>
                <Link href="/tutor/register">Register as a tutor</Link>
                <Link href="/login">Sign in</Link>
                {SITE.whatsappBotUrl ? (
                  <a href={SITE.whatsappBotUrl} target="_blank" rel="noreferrer">WhatsApp support</a>
                ) : <span>WhatsApp support is being set up</span>}
              </div>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
              <span>Tutor phone numbers are shared only with students viewing matching results.</span>
            </div>
          </div>
        </footer>
        {SITE.whatsappBotUrl && (
          <a className="whatsapp-fab" href={SITE.whatsappBotUrl} target="_blank" rel="noreferrer" aria-label="Chat with our WhatsApp assistant">
            <MessageCircle size={23} />
          </a>
        )}
      </body>
    </html>
  )
}
