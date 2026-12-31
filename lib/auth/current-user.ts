import { createClient } from '@/lib/supabase/server';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { getDemoUser, isDemoEnabled } from './demo';
export async function getCurrentUser() {
  if (getSupabaseConfig()) {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    return error || !user ? null : { id: user.id, email: user.email ?? '', isDemo: false as const };
  }
  return isDemoEnabled() ? getDemoUser() : null;
}
