import { NextResponse, type NextRequest } from 'next/server';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { updateSession } from '@/lib/supabase/middleware';
import { DEMO_COOKIE, isDemoEnabled } from '@/lib/auth/demo';
export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (getSupabaseConfig()) {
    const response = await updateSession(request);
    // Supabase sessions are validated again by getUser() in protected server pages.
    return response;
  }
  const demoActive = isDemoEnabled() && Boolean(request.cookies.get(DEMO_COOKIE)?.value);
  if (path.startsWith('/dashboard') && !demoActive) {
    const url = request.nextUrl.clone(); url.pathname = '/login'; url.searchParams.set('next', '/dashboard');
    return NextResponse.redirect(url);
  }
  if (path === '/login' && demoActive) {
    const url = request.nextUrl.clone(); url.pathname = '/dashboard'; url.search = '';
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}
export const config = { matcher: ['/dashboard/:path*', '/login'] };
