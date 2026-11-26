import { NextRequest, NextResponse } from 'next/server'
import { jwtVerify } from 'jose'
import { ROUTE_PERMISSIONS } from './config/routes'

const COOKIE_NAME = 'tutorly_session'

async function getRole(token: string | undefined) {
  const secret = process.env.SESSION_SECRET
  if (!secret || secret.length < 32 || !token) return null
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret))
    return typeof payload.role === 'string' ? payload.role : null
  } catch {
    return null
  }
}

export async function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID())
  const isDev = process.env.NODE_ENV !== 'production'
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    `connect-src 'self'${isDev ? ' ws: wss:' : ''}`,
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ')
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('Content-Security-Policy', csp)
  requestHeaders.set('x-nonce', nonce)

  let response = NextResponse.next({ request: { headers: requestHeaders } })
  const path = request.nextUrl.pathname
  const role = await getRole(request.cookies.get(COOKIE_NAME)?.value)
  const isAdmin = role !== null && ROUTE_PERMISSIONS.admin.some((allowedRole) => allowedRole === role)
  const searchRole = role ?? 'guest'
  const canSearch = ROUTE_PERMISSIONS.studentSearch.some((allowedRole) => allowedRole === searchRole)
  if (path.startsWith('/admin') && !isAdmin) {
    response = NextResponse.redirect(new URL('/login', request.url))
  }
  if ((path === '/matches' || path === '/find-tutor') && !canSearch) {
    response = NextResponse.redirect(new URL('/tutor/success', request.url))
  }

  response.headers.set('Content-Security-Policy', csp)
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  if (!isDev) response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains')
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
