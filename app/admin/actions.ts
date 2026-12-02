'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { eq } from 'drizzle-orm'
import { tutors } from '../../db/schema'
import { requireAdmin } from '../../lib/require-admin'

export async function toggleTutor(formData: FormData) {
  const db = await requireAdmin()

  const id = Number(formData.get('id'))
  const active = formData.get('active') === 'true'
  if (!Number.isSafeInteger(id) || id < 1) redirect('/admin/tutors?error=invalid')
  await db.update(tutors).set({ isActive: active }).where(eq(tutors.id, id))
  revalidatePath('/admin')
  revalidatePath('/admin/tutors')
  revalidatePath('/tutors')
  redirect('/admin/tutors')
}
