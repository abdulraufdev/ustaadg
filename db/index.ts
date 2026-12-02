import 'server-only'

import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

type Database = ReturnType<typeof drizzle<typeof schema>>

let database: Database | undefined

export function getDb() {
  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    throw new Error('DATABASE_URL must be configured.')
  }

  if (!database) {
    database = drizzle(postgres(connectionString, { max: 10, prepare: false }), { schema })
  }

  return database
}
