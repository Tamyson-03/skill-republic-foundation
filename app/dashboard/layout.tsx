import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth/current-user';
import { DashboardNav } from '@/components/dashboard-nav';
export const dynamic='force-dynamic';
export default async function DashboardLayout({children}:{children:React.ReactNode}){const user=await getCurrentUser().catch(()=>null);if(!user)redirect('/login');return <div className="member-layout"><DashboardNav/><main className="member-main">{children}</main></div>}
