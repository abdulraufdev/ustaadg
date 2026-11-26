import { eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { db } from '../db'
import { users } from '../db/schema'
import { getSession } from './auth'

export async function requireSearchAccess() {
  const session = await getSession()
  if (!session) return
  if (session.role === 'tutor') redirect('/tutor/success')
  if (!db) throw new Error('Database is not configured. Add DATABASE_URL to verify your account.')

  const [user] = await db.select({ role: users.role }).from(users).where(eq(users.id, session.userId)).limit(1)
  if (!user) redirect('/login')
  if (user.role === 'tutor') redirect('/tutor/success')
  if (user.role !== 'student' && user.role !== 'admin') redirect('/login')
}
