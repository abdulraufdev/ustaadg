import type { Metadata } from 'next'
import { BOARD_OPTIONS, CLASS_OPTIONS, GENDER_OPTIONS, LOCATION_OPTIONS, MODE_OPTIONS, QUALIFICATION_OPTIONS } from '../../config/enums'
import { createStudentRequest } from './actions'
import { requireSearchAccess } from '../../lib/require-search-access'

export const metadata: Metadata = { title: 'Find a tutor' }

type Props = { searchParams: Promise<{ error?: string }> }

function options(values: readonly string[]) {
  return values.map((value) => <option key={value} value={value}>{value.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())}</option>)
}

export default async function FindTutorPage({ searchParams }: Props) {
  await requireSearchAccess()
  const { error } = await searchParams
  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Your tutor search</span><h1>Tell us what you’re looking for.</h1><p>We’ll use these details to find active tutors that suit your requirements.</p></div>
        <form action={createStudentRequest} className="form-panel">
          {error && <p className="form-error" role="alert">Please review your answers and try again.</p>}
          <div className="form-grid">
            <div className="field"><label htmlFor="phoneNumber">Your phone number</label><input id="phoneNumber" name="phoneNumber" type="tel" autoComplete="tel" required minLength={7} maxLength={24} placeholder="+92 300 1234567" /></div>
            <div className="field"><label htmlFor="classLevel">Class or level</label><select id="classLevel" name="classLevel" required defaultValue="">{options(CLASS_OPTIONS)}<option value="" disabled>Select a class</option></select></div>
            <div className="field"><label htmlFor="board">Curriculum board</label><select id="board" name="board" required defaultValue="">{options(BOARD_OPTIONS)}<option value="" disabled>Select a board</option></select></div>
            <div className="field"><label htmlFor="location">Your city</label><select id="location" name="location" required defaultValue="">{options(LOCATION_OPTIONS)}<option value="" disabled>Select a city</option></select></div>
            <div className="field"><label htmlFor="budget">Maximum monthly budget (Rs.)</label><input id="budget" name="budget" type="number" min="1" max="1000000" required placeholder="e.g. 15000" /></div>
            <div className="field"><label htmlFor="mode">Learning mode</label><select id="mode" name="mode" required defaultValue="">{options(MODE_OPTIONS)}<option value="" disabled>Select a mode</option></select></div>
            <div className="field"><label htmlFor="gender">Your gender</label><select id="gender" name="gender" required defaultValue="">{options(GENDER_OPTIONS.filter((gender) => gender !== 'any'))}<option value="" disabled>Select</option></select></div>
            <div className="field"><label htmlFor="prefTutorGender">Preferred tutor gender</label><select id="prefTutorGender" name="prefTutorGender" required defaultValue="">{options(GENDER_OPTIONS)}<option value="" disabled>Select</option></select></div>
            <div className="field field-full"><label htmlFor="prefQualification">Preferred qualification</label><select id="prefQualification" name="prefQualification" required defaultValue="">{options(QUALIFICATION_OPTIONS)}<option value="" disabled>Select a qualification</option></select></div>
          </div>
          <button type="submit" className="button button-primary form-submit">Find matching tutors</button>
          <p className="form-help">Your phone number is stored with your request and is not shown on public tutor listings.</p>
        </form>
      </div>
    </main>
  )
}
