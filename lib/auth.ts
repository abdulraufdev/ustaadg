import { cookies } from 'next/headers'
import { SignJWT, jwtVerify } from 'jose'

const COOKIE_NAME = 'tutorly_session'
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7

function getSecret() {
  const secret = process.env.SESSION_SECRET
  if (!secret || secret.length < 32) {
    throw new Error('SESSION_SECRET must contain at least 32 characters.')
  }
  return new TextEncoder().encode(secret)
}

export function assertSessionConfig() {
  getSecret()
}

export type Session = { userId: string; role: 'student' | 'tutor' | 'admin' }

export async function createSession(session: Session) {
  const token = await new SignJWT({ role: session.role })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(session.userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(getSecret())

  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  })
}

export async function readSession(token?: string): Promise<Session | null> {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, getSecret())
    if (
      typeof payload.sub !== 'string' ||
      !['student', 'tutor', 'admin'].includes(String(payload.role))
    ) return null
    return { userId: payload.sub, role: payload.role as Session['role'] }
  } catch {
    return null
  }
}

export async function getSession() {
  const cookieStore = await cookies()
  return readSession(cookieStore.get(COOKIE_NAME)?.value)
}

export async function clearSession() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}
