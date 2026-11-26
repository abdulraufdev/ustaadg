import { eq } from 'drizzle-orm'
import { redirect } from 'next/navigation'
import { db } from '../db'
import { users } from '../db/schema'
import { getSession } from './auth'

export async function requireAdmin() {
  const session = await getSession()
  if (!session || session.role !== 'admin') redirect('/login')
  if (!db) throw new Error('Database is not configured. Add DATABASE_URL to access the admin portal.')

  const [user] = await db.select({ role: users.role }).from(users).where(eq(users.id, session.userId)).limit(1)
  if (!user || user.role !== 'admin') redirect('/')
  return db
}
