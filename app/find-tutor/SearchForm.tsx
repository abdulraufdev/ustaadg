'use client'

import { useEffect, useRef } from 'react'
import { BOARD_OPTIONS, CLASS_OPTIONS, GENDER_OPTIONS, LOCATION_OPTIONS, MODE_OPTIONS, QUALIFICATION_OPTIONS } from '../../config/enums'
import { createStudentRequest } from './actions'

const COOKIE_NAME = 'tutor-search-form'
const LEGACY_STORAGE_KEY = COOKIE_NAME
const FIELD_NAMES = [
  'phoneNumber',
  'classLevel',
  'board',
  'location',
  'budget',
  'mode',
  'gender',
  'prefTutorGender',
  'prefQualification',
] as const

type FieldName = (typeof FIELD_NAMES)[number]
type FormValues = Partial<Record<FieldName, string>>

function options(values: readonly string[]) {
  return values.map((value) => <option key={value} value={value}>{value.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())}</option>)
}

export function SearchForm({ error }: { error: boolean }) {
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    try {
      localStorage.removeItem(LEGACY_STORAGE_KEY)
    } catch (storageError) {
      console.error('Unable to clear the old saved tutor search.', storageError)
    }

    try {
      const saved = document.cookie
        .split('; ')
        .find((cookie) => cookie.startsWith(`${COOKIE_NAME}=`))
        ?.slice(COOKIE_NAME.length + 1)
      if (!saved || !formRef.current) return

      const values: unknown = JSON.parse(decodeURIComponent(saved))
      if (!values || typeof values !== 'object') return

      for (const name of FIELD_NAMES) {
        const value = Reflect.get(values, name)
        const field = formRef.current.elements.namedItem(name)
        if (typeof value === 'string' && (field instanceof HTMLInputElement || field instanceof HTMLSelectElement)) {
          field.value = value
        }
      }
    } catch (storageError) {
      console.error('Unable to restore the tutor search from its session cookie.', storageError)
    }
  }, [])

  function saveForm() {
    const form = formRef.current
    if (!form) return

    const values: FormValues = {}
    for (const name of FIELD_NAMES) {
      const field = form.elements.namedItem(name)
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement) {
        values[name] = field.value
      }
    }

    try {
      const secure = window.location.protocol === 'https:' ? '; Secure' : ''
      document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(values))}; Path=/; SameSite=Lax${secure}`
    } catch (storageError) {
      console.error('Unable to save the tutor search in its session cookie.', storageError)
    }
  }

  return (
    <form ref={formRef} action={createStudentRequest} className="form-panel" onChange={saveForm} onSubmit={saveForm}>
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
  )
}
