'use server';
import { redirect } from 'next/navigation';
import { endDemoSession, isDemoEnabled } from '@/lib/auth/demo';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';
export async function logoutAction() {
  if (getSupabaseConfig()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } else if (isDemoEnabled()) {
    await endDemoSession();
  }
  redirect('/');
}
