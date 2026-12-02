import { NextResponse } from 'next/server'
import { sql } from 'drizzle-orm'
import { getDb } from '../../../db'

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ status: 'unavailable', reason: 'database_not_configured' }, { status: 503 })
  }
  await getDb().execute(sql`select 1`)
  return NextResponse.json({ status: 'ok' })
}
