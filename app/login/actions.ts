'use server';
import { z } from 'zod';
import { redirect } from 'next/navigation';
import { loginSchema } from '@/lib/validation/login';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { createClient } from '@/lib/supabase/server';
import { isDemoEnabled, startDemoSession, verifyDemoCredentials } from '@/lib/auth/demo';
const formSchema = loginSchema.extend({ next: z.string().optional() });
export type LoginResult = { error?: string };
export async function loginAction(_previous: LoginResult, formData: FormData): Promise<LoginResult> {
  const parsed = formSchema.safeParse({ email: formData.get('email'), password: formData.get('password'), next: formData.get('next') });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'Check your sign-in details.' };
  const { email, password, next } = parsed.data;
  if (getSupabaseConfig()) {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message === 'Invalid login credentials' ? 'Email or password is incorrect.' : error.message };
  } else {
    if (!isDemoEnabled()) return { error: 'Sign-in is not configured. Configure Supabase or enable development demo authentication.' };
    if (!verifyDemoCredentials(email, password)) return { error: 'Email or password is incorrect.' };
    await startDemoSession();
  }
  redirect(next?.startsWith('/') && !next.startsWith('//') ? next : '/dashboard');
}
