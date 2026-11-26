import { NextResponse } from 'next/server'
import { sql } from 'drizzle-orm'
import { db } from '../../../db'

export async function GET() {
  if (!db) return NextResponse.json({ status: 'unavailable', reason: 'database_not_configured' }, { status: 503 })
  await db.execute(sql`select 1`)
  return NextResponse.json({ status: 'ok' })
}
