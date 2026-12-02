import { sql } from 'drizzle-orm'
import { getDb } from '../db'

const WINDOW_SECONDS = 60
const MAX_ATTEMPTS = 5

export async function allowAuthAttempt(key: string) {
  const [result] = await getDb().select({
    allowed: sql<boolean>`public.allow_auth_attempt(${key}, ${MAX_ATTEMPTS}, ${WINDOW_SECONDS})`,
  })
  if (typeof result?.allowed !== 'boolean') {
    throw new Error('The database returned an invalid auth rate-limit result.')
  }
  return result.allowed
}
