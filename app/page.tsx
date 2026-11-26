import Link from 'next/link'
import { ArrowRight, BadgeCheck, BookOpen, Check, Clock3, MapPin, Search, ShieldCheck, Sparkles, Wallet } from 'lucide-react'
import { SITE } from '../config/site'

const steps = [
  { number: '01', icon: Search, title: 'Tell us what you need', text: 'Choose your class, curriculum, location, budget, and preferred learning mode.' },
  { number: '02', icon: Sparkles, title: 'See your best matches', text: 'Compare active tutors who fit your requirements, with no endless scrolling.' },
  { number: '03', icon: BookOpen, title: 'Connect directly', text: 'Copy a tutor’s phone number and reach out when you’re ready.' },
]

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow"><span className="eyebrow-dot" /> A better fit for every learner</span>
            <h1>Find a tutor who fits <span>your goals.</span></h1>
            <p className="hero-copy">Discover qualified home and online tutors that match your class, budget, and location. A clear path to more confident learning.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/find-tutor">Find a tutor now <ArrowRight size={17} /></Link>
              <Link className="button button-secondary" href="/tutor/register">Register as a tutor</Link>
            </div>
            <div className="trust-row">
              <span><ShieldCheck size={17} /> Criteria-based matches</span>
              <span><MapPin size={16} /> Local or online</span>
              <span><Wallet size={16} /> Your budget matters</span>
            </div>
          </div>
          <div className="preview-wrap" aria-label="Example tutor matching preview">
            <div className="preview-glow" />
            <div className="preview-card">
              <div className="preview-top">
                <span className="preview-title">Example tutor matches</span>
                <span className="live-badge"><span className="eyebrow-dot" /> Sample search</span>
              </div>
              <div className="preview-request">
                <small>YOUR SEARCH</small>
                <strong>O-Level · Cambridge · Online</strong>
              </div>
              <div className="preview-match">
                <div className="avatar">SA</div>
                <div className="match-details"><strong>Science educator</strong><span>Masters · 5+ years teaching</span></div>
                <span className="fee">Rs. 4k</span>
              </div>
              <div className="preview-match">
                <div className="avatar green">MK</div>
                <div className="match-details"><strong>Maths specialist</strong><span>Certified teacher · Online</span></div>
                <span className="fee">Rs. 3k</span>
              </div>
              <div className="preview-footer"><span><MapPin size={13} /> Matches your preferences</span><span>2 great fits</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Simple by design</span>
            <h2>From searching to learning, made easier</h2>
            <p>Find the right support without the noise. Your next step is just a few clicks away.</p>
          </div>
          <div className="steps-grid">
            {steps.map(({ number, icon: Icon, title, text }) => (
              <article className="step-card" key={number}>
                <div className="step-number">STEP {number}</div>
                <div className="step-icon"><Icon size={22} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">The Tutorly difference</span>
            <h2>Learning support that starts with you</h2>
            <p>Clear choices, useful matches, and control over who you contact.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card"><div className="feature-icon"><BadgeCheck size={22} /></div><h3>Relevant tutor profiles</h3><p>Browse active tutors based on your own class, board, budget, and location requirements.</p></article>
            <article className="feature-card"><div className="feature-icon"><Clock3 size={22} /></div><h3>Your pace, your choice</h3><p>Compare qualifications and teaching options, then choose who you want to contact.</p></article>
            <article className="feature-card"><div className="feature-icon"><Check size={22} /></div><h3>No hidden contact steps</h3><p>Copy a matching tutor’s number in one click. Individual tutor WhatsApp links are never shown.</p></article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout">
            <div><span className="eyebrow">Automated WhatsApp support</span><h2>Need a hand with your search?</h2><p>Our external WhatsApp assistant can help with common questions. Tutorly never opens an individual tutor chat for you.</p></div>
            {SITE.whatsappBotUrl ? <a className="button button-primary" href={SITE.whatsappBotUrl} target="_blank" rel="noreferrer">Chat with the assistant</a> : <span className="button button-secondary" aria-disabled="true">Support link coming soon</span>}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout">
            <div><span className="eyebrow">For students and families</span><h2>Start with what matters most to you.</h2><p>Share a few details and see tutors selected for your learning needs.</p></div>
            <Link className="button button-primary" href="/find-tutor">Build my tutor match <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
    </main>
  )
}
