import type { Metadata } from 'next'
import { BOARD_OPTIONS, CLASS_OPTIONS, GENDER_OPTIONS, LOCATION_OPTIONS, MODE_OPTIONS, QUALIFICATION_OPTIONS } from '../../../config/enums'
import { registerTutor } from './actions'

export const metadata: Metadata = { title: 'Register as a tutor' }
type Props = { searchParams: Promise<{ error?: string }> }

function selectOptions(items: readonly string[]) {
  return items.filter((item) => item !== 'any').map((item) => <option value={item} key={item}>{item.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())}</option>)
}

function choices(name: string, label: string, values: readonly string[]) {
  return <fieldset className="field field-full"><legend>{label}</legend><div className="choice-grid">{values.filter((value) => value !== 'any').map((value) => <label className="choice" key={value}><input type="checkbox" name={name} value={value} />{value.replaceAll('-', ' ')}</label>)}</div></fieldset>
}

export default async function TutorRegisterPage({ searchParams }: Props) {
  const { error } = await searchParams
  return (
    <main className="page-shell">
      <div className="container">
        <div className="page-heading"><span className="eyebrow">Teach with Tutorly</span><h1>Introduce yourself to new students.</h1><p>Create your tutor profile. Students who match your teaching preferences will be able to find you.</p></div>
        <form action={registerTutor} className="form-panel">
          {error && <p className="form-error" role="alert">Please review your answers. Choose at least one option in each teaching preference group.</p>}
          <div className="form-grid">
            <div className="field"><label htmlFor="fullName">Full name</label><input id="fullName" name="fullName" required minLength={2} maxLength={100} /></div>
            <div className="field"><label htmlFor="phoneNumber">Phone number</label><input id="phoneNumber" name="phoneNumber" type="tel" required minLength={7} maxLength={24} autoComplete="tel" /></div>
            <div className="field"><label htmlFor="gender">Gender</label><select id="gender" name="gender" required defaultValue=""><option value="" disabled>Select</option>{selectOptions(GENDER_OPTIONS)}</select></div>
            <div className="field"><label htmlFor="qualification">Qualification</label><select id="qualification" name="qualification" required defaultValue=""><option value="" disabled>Select</option>{selectOptions(QUALIFICATION_OPTIONS)}</select></div>
            <div className="field"><label htmlFor="minFee">Minimum monthly fee (Rs.)</label><input id="minFee" name="minFee" type="number" min="1" max="1000000" required /></div>
            <div className="field"><label htmlFor="baseLocation">Base city</label><select id="baseLocation" name="baseLocation" required defaultValue=""><option value="" disabled>Select a city</option>{selectOptions(LOCATION_OPTIONS)}</select></div>
            {choices('prefLocations', 'Cities you can teach in', LOCATION_OPTIONS)}
            {choices('classes', 'Classes you teach', CLASS_OPTIONS)}
            {choices('boards', 'Curriculum boards', BOARD_OPTIONS)}
            {choices('prefStudentGenders', 'Students you are comfortable teaching', GENDER_OPTIONS)}
            {choices('modes', 'Teaching modes', MODE_OPTIONS)}
          </div>
          <button type="submit" className="button button-primary form-submit">Submit tutor profile</button>
          <p className="form-help">Tutor profiles are visible to students only when their search requirements match your profile.</p>
        </form>
      </div>
    </main>
  )
}
