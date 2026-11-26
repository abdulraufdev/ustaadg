import {
  boolean,
  integer,
  index,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core'

export const chatSessions = pgTable('chat_sessions', {
  phoneNumber: text('phone_number').primaryKey(),
  role: text('role'),
  currentStep: text('current_step'),
  tempData: jsonb('temp_data').$type<Record<string, unknown>>(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
})

export const students = pgTable('students', {
  id: serial('id').primaryKey(),
  phoneNumber: text('phone_number').notNull(),
  classLevel: text('class_level').notNull(),
  board: text('board').notNull(),
  gender: text('gender').notNull(),
  location: text('location').notNull(),
  budget: integer('budget').notNull(),
  mode: text('mode').notNull(),
  prefTutorGender: text('pref_tutor_gender').notNull(),
  prefQualification: text('pref_qualification').notNull(),
  status: text('status').default('active').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const tutors = pgTable('tutors', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  phoneNumber: text('phone_number').notNull(),
  qualification: text('qualification').notNull(),
  gender: text('gender').notNull(),
  minFee: integer('min_fee').notNull(),
  baseLocation: text('base_location').notNull(),
  prefLocations: text('pref_locations').array().notNull(),
  classes: text('classes').array().notNull(),
  boards: text('boards').array().notNull(),
  prefStudentGenders: text('pref_student_genders').array().notNull(),
  modes: text('modes').array().notNull(),
  isActive: boolean('is_active').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  index('tutors_pref_locations_gin').using('gin', table.prefLocations),
  index('tutors_classes_gin').using('gin', table.classes),
  index('tutors_boards_gin').using('gin', table.boards),
  index('tutors_modes_gin').using('gin', table.modes),
])

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: text('role').default('student').notNull(),
  phoneNumber: text('phone_number'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const authRateLimits = pgTable('auth_rate_limits', {
  key: text('key').primaryKey(),
  attempts: timestamp('attempts', { withTimezone: true }).array().notNull(),
})
