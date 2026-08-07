import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Các route cần đăng nhập
const protectedPaths = [
  '/dashboard',
  '/study',
  '/mock-interview',
  '/practice-aloud',
  '/topic-review',
  '/library',
  '/settings',
]

// Các route công khai (chỉ cho khách xem, đã login thì redirect dashboard)
const publicOnlyPaths = ['/login', '/register']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Kiểm tra cookie session của NextAuth
  const sessionCookie =
    request.cookies.get('authjs.session-token')?.value ||
    request.cookies.get('__Secure-authjs.session-token')?.value

  const isLoggedIn = Boolean(sessionCookie)

  // Protected route + chưa login → redirect /login
  if (protectedPaths.some((path) => pathname.startsWith(path)) && !isLoggedIn) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // Public-only route + đã login → redirect /dashboard
  if (publicOnlyPaths.some((path) => pathname.startsWith(path)) && isLoggedIn) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/study/:path*',
    '/mock-interview/:path*',
    '/practice-aloud/:path*',
    '/topic-review/:path*',
    '/library/:path*',
    '/settings/:path*',
    '/login',
    '/register',
  ],
}