'use server'

import { redirect } from 'next/navigation'
import { db } from '../../db'
import { students } from '../../db/schema'
import { normalize } from '../../lib/utils/formatters'
import { studentRequestSchema } from '../../lib/validation'
import { requireSearchAccess } from '../../lib/require-search-access'

export async function createStudentRequest(formData: FormData) {
  await requireSearchAccess()
  const parsed = studentRequestSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) redirect('/find-tutor?error=check-fields')
  if (!db) throw new Error('Database is not configured. Add DATABASE_URL to save a request.')

  const value = parsed.data
  await db.insert(students).values({
    ...value,
    gender: normalize(value.gender),
    classLevel: normalize(value.classLevel),
    board: normalize(value.board),
    location: normalize(value.location),
    mode: normalize(value.mode),
    prefTutorGender: normalize(value.prefTutorGender),
    prefQualification: normalize(value.prefQualification),
  })

  redirect(`/matches?class=${encodeURIComponent(value.classLevel)}&board=${encodeURIComponent(value.board)}&gender=${encodeURIComponent(value.gender)}&location=${encodeURIComponent(value.location)}&budget=${value.budget}&mode=${encodeURIComponent(value.mode)}&tutorGender=${encodeURIComponent(value.prefTutorGender)}&qualification=${encodeURIComponent(value.prefQualification)}`)
}
