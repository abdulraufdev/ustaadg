import { sql } from 'drizzle-orm'
import { db } from '../db'
import { authRateLimits } from '../db/schema'

const WINDOW_MS = 60_000
const MAX_ATTEMPTS = 5

export async function allowAuthAttempt(key: string) {
  if (!db) throw new Error('Database is not configured.')
  const cutoff = new Date(Date.now() - WINDOW_MS)
  const recentAttempts = sql`array_append(
    ARRAY(SELECT recent_attempt FROM unnest(${authRateLimits.attempts}) AS recent(recent_attempt) WHERE recent_attempt > ${cutoff}),
    now()
  )`
  const [result] = await db
    .insert(authRateLimits)
    .values({ key, attempts: [new Date()] })
    .onConflictDoUpdate({
      target: authRateLimits.key,
      set: { attempts: recentAttempts },
      setWhere: sql`cardinality(${recentAttempts}) <= ${MAX_ATTEMPTS}`,
    })
    .returning({ key: authRateLimits.key })
  return Boolean(result)
}
