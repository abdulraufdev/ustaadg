'use server'

import bcrypt from 'bcryptjs'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getDb } from '../../db'
import { users } from '../../db/schema'
import { assertSessionConfig, createSession } from '../../lib/auth'
import { allowAuthAttempt } from '../../lib/rate-limit'
import { credentialsSchema } from '../../lib/validation'

function isUniqueViolation(error: unknown) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === '23505'
}

export async function signup(formData: FormData) {
  const phoneValue = formData.get('phoneNumber')
  const parsed = credentialsSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    phoneNumber: typeof phoneValue === 'string' && phoneValue.trim() ? phoneValue : undefined,
    role: formData.get('role') || 'student',
  })
  if (!parsed.success) redirect('/signup?error=invalid')
  assertSessionConfig()

  const requestHeaders = await headers()
  const ip = requestHeaders.get('x-real-ip')?.slice(0, 64)
    ?? requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim().slice(0, 64)
    ?? 'unknown'
  if (!(await allowAuthAttempt(`signup:${ip}`))) redirect('/signup?error=rate-limit')

  const { email, password, phoneNumber, role } = parsed.data
  const passwordHash = await bcrypt.hash(password, 12)
  let user: { id: string } | undefined
  try {
    const [createdUser] = await getDb()
      .insert(users)
      .values({
        email,
        passwordHash,
        phoneNumber: phoneNumber?.trim() ?? null,
        role,
      })
      .returning({ id: users.id })
    user = createdUser
  } catch (error) {
    if (isUniqueViolation(error)) redirect('/signup?error=exists')
    throw error
  }
  if (!user) redirect('/signup?error=exists')

  await createSession({ userId: user.id, role })
  redirect(role === 'tutor' ? '/tutor/register' : '/find-tutor')
}
