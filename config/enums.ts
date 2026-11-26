export const GENDER_OPTIONS = ['male', 'female', 'any'] as const
export const BOARD_OPTIONS = ['cambridge', 'federal', 'punjab', 'sindh', 'fbise'] as const
export const CLASS_OPTIONS = ['primary', 'middle', 'metric', 'fsc', 'o-level', 'a-level'] as const
export const MODE_OPTIONS = ['home', 'online', 'both'] as const
export const QUALIFICATION_OPTIONS = [
  'undergraduate',
  'graduate',
  'masters',
  'phd',
  'certified teacher',
  'any',
] as const
export const LOCATION_OPTIONS = [
  'islamabad',
  'rawalpindi',
  'lahore',
  'karachi',
  'peshawar',
  'quetta',
  'multan',
  'faisalabad',
] as const

export type Gender = (typeof GENDER_OPTIONS)[number]
