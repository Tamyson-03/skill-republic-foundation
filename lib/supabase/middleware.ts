import { createServerClient, type SetAllCookies } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { requireSupabaseConfig } from './config';
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  let config;
  try { config = requireSupabaseConfig(); } catch { return response; }
  const setAll: SetAllCookies = (cookiesToSet) => {
    cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
    response = NextResponse.next({ request });
    cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
  };
  const supabase = createServerClient(config.NEXT_PUBLIC_SUPABASE_URL, config.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: { getAll: () => request.cookies.getAll(), setAll },
  });
  // Refresh and validate the token on the server; never trust client-side session state.
  const { data: { user } } = await supabase.auth.getUser();
  const protectedPath = request.nextUrl.pathname.startsWith('/dashboard');
  const loginPath = request.nextUrl.pathname === '/login';
  if (!user && protectedPath) {
    const url = request.nextUrl.clone(); url.pathname = '/login'; url.searchParams.set('next', '/dashboard');
    return NextResponse.redirect(url);
  }
  if (user && loginPath) {
    const url = request.nextUrl.clone(); url.pathname = '/dashboard'; url.search = '';
    return NextResponse.redirect(url);
  }
  return response;
}
