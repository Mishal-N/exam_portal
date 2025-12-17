import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PROTECTED_ROUTES = {
  ADMIN: '/admin',
  STUDENT: '/student',
};
const PUBLIC_ROUTES = ['/login/admin', '/login/student', '/'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authToken = request.cookies.get('auth-session')?.value;

  const isProtectedRoute =
    pathname.startsWith(PROTECTED_ROUTES.ADMIN) || pathname.startsWith(PROTECTED_ROUTES.STUDENT);

  if (isProtectedRoute && !authToken) {
    const url = request.nextUrl.clone();
    url.pathname = '/';
    return NextResponse.redirect(url);
  }

  if (authToken) {
    try {
      const { role, id } = JSON.parse(authToken);

      // If logged in, redirect away from login pages
      if (pathname.startsWith('/login')) {
        const targetPath = role === 'admin' ? '/admin/dashboard' : `/student/dashboard/${id}`;
        const url = request.nextUrl.clone();
        url.pathname = targetPath;
        return NextResponse.redirect(url);
      }
      
      // Enforce role-based access
      if (pathname.startsWith(PROTECTED_ROUTES.ADMIN) && role !== 'admin') {
         const url = request.nextUrl.clone();
         url.pathname = `/student/dashboard/${id}`;
         return NextResponse.redirect(url);
      }
      
      if (pathname.startsWith(PROTECTED_ROUTES.STUDENT) && role !== 'student') {
        const url = request.nextUrl.clone();
        url.pathname = '/admin/dashboard';
        return NextResponse.redirect(url);
      }

    } catch (error) {
      // Invalid token, clear cookie and redirect
      const response = NextResponse.redirect(new URL('/', request.url));
      response.cookies.delete('auth-session');
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
