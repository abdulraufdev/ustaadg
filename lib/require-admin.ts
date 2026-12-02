import { redirect } from 'next/navigation'
import { eq } from 'drizzle-orm'
import { getDb } from '../db'
import { users } from '../db/schema'
import { getSession } from './auth'

export async function requireAdmin() {
  const session = await getSession()
  if (!session || session.role !== 'admin') redirect('/login')

  const db = getDb()
  const [user] = await db
    .select({ role: users.role })
    .from(users)
    .where(eq(users.id, session.userId))
    .limit(1)
  if (!user || user.role !== 'admin') redirect('/')
  return db
}
