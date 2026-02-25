import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// In a real app, you would check a cookie or token
// This is a simplified mock middleware
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Define protected routes
  const isProtectedRoute = pathname.startsWith('/admin') ||
                          pathname.startsWith('/trainer') ||
                          pathname.startsWith('/student');

  const token = request.cookies.get('auth-token');

  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Role based redirection logic could also be here
  // For now, just allow if token exists or if it's not a protected route
  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/trainer/:path*', '/student/:path*', '/dashboard/:path*'],
};
