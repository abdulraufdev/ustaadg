export const ROUTES = {
  home: '/',
  tutors: '/tutors',
  about: '/about',
  login: '/login',
  signup: '/signup',
  account: '/account',
  findTutor: '/find-tutor',
  matches: '/matches',
  tutorRegister: '/tutor/register',
  tutorSuccess: '/tutor/success',
  admin: '/admin',
  adminTutors: '/admin/tutors',
  adminRequests: '/admin/requests',
} as const

export const ROUTE_PERMISSIONS = {
  admin: ['admin'],
  studentSearch: ['guest', 'student', 'admin'],
} as const
