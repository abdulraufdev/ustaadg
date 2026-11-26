'use server'

import bcrypt from 'bcryptjs'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { eq } from 'drizzle-orm'
import { db } from '../../db'
import { users } from '../../db/schema'
import { assertSessionConfig, createSession } from '../../lib/auth'
import { allowAuthAttempt } from '../../lib/rate-limit'
import { credentialsSchema } from '../../lib/validation'

export async function signup(formData: FormData) {
  const phoneValue = formData.get('phoneNumber')
  const parsed = credentialsSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    phoneNumber: typeof phoneValue === 'string' && phoneValue.trim() ? phoneValue : undefined,
    role: formData.get('role') || 'student',
  })
  if (!parsed.success) redirect('/signup?error=invalid')
  if (!db) throw new Error('Database is not configured. Add DATABASE_URL to create an account.')
  assertSessionConfig()

  const requestHeaders = await headers()
  const ip = requestHeaders.get('x-real-ip')?.slice(0, 64)
    ?? requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim().slice(0, 64)
    ?? 'unknown'
  if (!(await allowAuthAttempt(`signup:${ip}`))) redirect('/signup?error=rate-limit')

  const { email, password, phoneNumber, role } = parsed.data
  const passwordHash = await bcrypt.hash(password, 12)
  const [user] = await db.insert(users)
    .values({ email, passwordHash, phoneNumber: phoneNumber?.trim() ?? null, role })
    .onConflictDoNothing({ target: users.email })
    .returning({ id: users.id })
  if (!user) redirect('/signup?error=exists')

  await createSession({ userId: user.id, role })
  redirect(role === 'tutor' ? '/tutor/register' : '/find-tutor')
}
