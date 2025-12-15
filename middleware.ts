import { NextRequest, NextResponse } from 'next/server'

// Paths that don't require authentication
const publicPaths = ['/', '/setup', '/admin-setup']

// Role-based paths
const rolePaths = {
  admin: ['/admin/dashboard', '/admin/users', '/admin/settings'],
  teacher: ['/teacher/dashboard', '/teacher/classes', '/teacher/assignments'],
  student: ['/student/dashboard', '/student/classes', '/student/assignments']
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public paths
  if (publicPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.next()
  }

  // Get auth token from cookies
  const token = request.cookies.get('auth-token')?.value

  if (!token) {
    // Redirect to login if no token
    return NextResponse.redirect(new URL('/', request.url))
  }

  try {
    // Parse token to get user data
    const user = JSON.parse(decodeURIComponent(token))
    
    // Check if user is active
    if (!user.is_active) {
      const response = NextResponse.redirect(new URL('/', request.url))
      response.cookies.delete('auth-token')
      return response
    }

    // Check role-based access
    for (const [role, paths] of Object.entries(rolePaths)) {
      if (paths.some(path => pathname.startsWith(path))) {
        if (user.role !== role) {
          // Redirect to appropriate dashboard based on user role
          const redirectPath = getRedirectPath(user.role)
          return NextResponse.redirect(new URL(redirectPath, request.url))
        }
      }
    }

    // If accessing /dashboard without role, redirect to role-specific dashboard
    if (pathname === '/dashboard') {
      const redirectPath = getRedirectPath(user.role)
      return NextResponse.redirect(new URL(redirectPath, request.url))
    }

  } catch (error) {
    // Invalid token, redirect to login
    const response = NextResponse.redirect(new URL('/', request.url))
    response.cookies.delete('auth-token')
    return response
  }

  return NextResponse.next()
}

function getRedirectPath(role: string): string {
  switch (role) {
    case 'admin':
      return '/admin/dashboard'
    case 'teacher':
      return '/teacher/dashboard'
    case 'student':
      return '/student/dashboard'
    default:
      return '/dashboard'
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}