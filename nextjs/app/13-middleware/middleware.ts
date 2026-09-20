import { NextResponse, type NextRequest } from 'next/server';

const PROTECTED = ['/13-middleware/my'];

export function middleware(req: NextRequest) {
  const token = req.cookies.get('session')?.value;
  const isProtected = PROTECTED.some((p) => req.nextUrl.pathname.startsWith(p));

  if (isProtected && !token) {
    const url = new URL('/13-middleware/login', req.url);
    url.searchParams.set('redirect', req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  const res = NextResponse.next();
  res.headers.set('x-study', 'middleware');
  return res;
}

export const config = {
  matcher: ['/13-middleware/:path*'],
};
