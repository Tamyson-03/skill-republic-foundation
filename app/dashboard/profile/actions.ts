'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/current-user';
import { createClient } from '@/lib/supabase/server';
const schema=z.object({fullName:z.string().trim().min(2,'Enter at least 2 characters.').max(80,'Use 80 characters or fewer.')});
export async function saveProfile(formData:FormData){const user=await getCurrentUser();if(!user)redirect('/login');if(user.isDemo)redirect('/dashboard/profile?error=demo');const parsed=schema.safeParse({fullName:formData.get('fullName')});if(!parsed.success)redirect('/dashboard/profile?error=validation');const supabase=await createClient();const {error}=await supabase.auth.updateUser({data:{full_name:parsed.data.fullName}});if(error)redirect('/dashboard/profile?error=save');revalidatePath('/dashboard/profile');redirect('/dashboard/profile?saved=1')}
