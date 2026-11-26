'use server'

import { redirect } from 'next/navigation'
import { db } from '../../../db'
import { tutors } from '../../../db/schema'
import { normalize, normalizeList } from '../../../lib/utils/formatters'
import { tutorRegistrationSchema } from '../../../lib/validation'

function list(data: FormData, key: string) {
  return data.getAll(key).filter((value): value is string => typeof value === 'string')
}

export async function registerTutor(formData: FormData) {
  const parsed = tutorRegistrationSchema.safeParse({
    fullName: formData.get('fullName'),
    phoneNumber: formData.get('phoneNumber'),
    gender: formData.get('gender'),
    qualification: formData.get('qualification'),
    minFee: formData.get('minFee'),
    baseLocation: formData.get('baseLocation'),
    prefLocations: list(formData, 'prefLocations'),
    classes: list(formData, 'classes'),
    boards: list(formData, 'boards'),
    prefStudentGenders: list(formData, 'prefStudentGenders'),
    modes: list(formData, 'modes'),
  })
  if (!parsed.success) redirect('/tutor/register?error=check-fields')
  if (!db) throw new Error('Database is not configured. Add DATABASE_URL to register a tutor.')

  const value = parsed.data
  await db.insert(tutors).values({
    ...value,
    phoneNumber: value.phoneNumber.trim(),
    gender: normalize(value.gender),
    qualification: normalize(value.qualification),
    baseLocation: normalize(value.baseLocation),
    prefLocations: normalizeList(value.prefLocations),
    classes: normalizeList(value.classes),
    boards: normalizeList(value.boards),
    prefStudentGenders: normalizeList(value.prefStudentGenders),
    modes: normalizeList(value.modes),
    isActive: true,
  })
  redirect('/tutor/success')
}
