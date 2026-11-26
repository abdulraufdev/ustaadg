import { z } from 'zod'
import {
  BOARD_OPTIONS,
  CLASS_OPTIONS,
  GENDER_OPTIONS,
  LOCATION_OPTIONS,
  MODE_OPTIONS,
  QUALIFICATION_OPTIONS,
} from '../config/enums'

const phone = z.string().trim().min(7).max(24).regex(/^[+\d\s()-]+$/)

export const studentRequestSchema = z.object({
  phoneNumber: phone,
  classLevel: z.enum(CLASS_OPTIONS),
  board: z.enum(BOARD_OPTIONS),
  gender: z.enum(GENDER_OPTIONS).refine((value) => value !== 'any'),
  location: z.enum(LOCATION_OPTIONS),
  budget: z.coerce.number().int().min(1).max(1_000_000),
  mode: z.enum(MODE_OPTIONS),
  prefTutorGender: z.enum(GENDER_OPTIONS),
  prefQualification: z.enum(QUALIFICATION_OPTIONS),
})

export const matchCriteriaSchema = z.object({
  classLevel: z.enum(CLASS_OPTIONS),
  board: z.enum(BOARD_OPTIONS),
  gender: z.enum(GENDER_OPTIONS).refine((value) => value !== 'any'),
  location: z.enum(LOCATION_OPTIONS),
  budget: z.coerce.number().int().min(1).max(1_000_000),
  mode: z.enum(MODE_OPTIONS),
  prefTutorGender: z.enum(GENDER_OPTIONS),
  prefQualification: z.enum(QUALIFICATION_OPTIONS),
})

export const tutorRegistrationSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phoneNumber: phone,
  gender: z.enum(GENDER_OPTIONS).refine((value) => value !== 'any'),
  qualification: z.enum(QUALIFICATION_OPTIONS),
  minFee: z.coerce.number().int().min(1).max(1_000_000),
  baseLocation: z.enum(LOCATION_OPTIONS),
  prefLocations: z.array(z.enum(LOCATION_OPTIONS)).min(1).max(8),
  classes: z.array(z.enum(CLASS_OPTIONS)).min(1).max(6),
  boards: z.array(z.enum(BOARD_OPTIONS)).min(1).max(5),
  prefStudentGenders: z.array(z.enum(GENDER_OPTIONS)).min(1).max(3),
  modes: z.array(z.enum(MODE_OPTIONS)).min(1).max(3),
})

export const credentialsSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(12).max(128),
  phoneNumber: phone.optional(),
  role: z.enum(['student', 'tutor']).default('student'),
})
