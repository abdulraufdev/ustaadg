import type { Metadata } from 'next'
import Link from 'next/link'
import { Check } from 'lucide-react'

export const metadata: Metadata = { title: 'Tutor registration received' }

export default function TutorSuccessPage() {
  return (
    <main className="page-shell">
      <div className="container">
        <div className="form-panel" style={{ maxWidth: 650, margin: '0 auto', textAlign: 'center' }}>
          <div className="success-mark" style={{ margin: '0 auto 20px' }}><Check size={30} /></div>
          <span className="eyebrow">Registration received</span>
          <h1 style={{ fontSize: '2.5rem' }}>Thanks for joining Tutorly.</h1>
          <p>Your profile is ready to be matched with students. Students can see your details when their learning needs fit your teaching preferences.</p>
          <p>Keep your phone available so interested students can contact you directly.</p>
          <Link className="button button-primary" href="/">Back to home</Link>
        </div>
      </div>
    </main>
  )
}
