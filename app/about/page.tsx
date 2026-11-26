import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'How it works' }

export default function AboutPage() {
  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">About Tutorly</span><h1>A more personal way to find learning support.</h1><p>Tell us what matters for your learning. We use those requirements to find tutors who fit.</p></div>
        <div className="feature-grid">
          <article className="feature-card"><h3>Students choose the criteria</h3><p>Set your class, curriculum, preferred tutor, learning mode, location, and maximum budget.</p></article>
          <article className="feature-card"><h3>Tutors create their own profiles</h3><p>Educators can register themselves and tell students what they teach and where they work.</p></article>
          <article className="feature-card"><h3>Contact stays in your hands</h3><p>Students can copy a matched tutor’s phone number. Tutors do not get access to student searches.</p></article>
        </div>
        <p style={{ marginTop: 28 }}><Link className="button button-primary" href="/find-tutor">Find a tutor</Link></p>
      </div>
    </main>
  )
}
