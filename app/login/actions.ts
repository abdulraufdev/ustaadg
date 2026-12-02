'use server'

import bcrypt from 'bcryptjs'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { eq } from 'drizzle-orm'
import { getDb } from '../../db'
import { users } from '../../db/schema'
import { assertSessionConfig, createSession } from '../../lib/auth'
import { allowAuthAttempt } from '../../lib/rate-limit'

export async function login(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const password = String(formData.get('password') ?? '')
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 1 || password.length > 128) {
    redirect('/login?error=invalid')
  }
  const requestHeaders = await headers()
  const ip = requestHeaders.get('x-real-ip')?.slice(0, 64)
    ?? requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim().slice(0, 64)
    ?? 'unknown'
  if (!(await allowAuthAttempt(`login:${ip}`))) redirect('/login?error=rate-limit')

  const [user] = await getDb()
    .select({ id: users.id, role: users.role, passwordHash: users.passwordHash })
    .from(users)
    .where(eq(users.email, email))
    .limit(1)
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) redirect('/login?error=invalid')
  if (!['student', 'tutor', 'admin'].includes(user.role)) redirect('/login?error=invalid')

  assertSessionConfig()
  await createSession({ userId: user.id, role: user.role as 'student' | 'tutor' | 'admin' })
  redirect(user.role === 'tutor' ? '/tutor/success' : user.role === 'admin' ? '/admin' : '/find-tutor')
}
