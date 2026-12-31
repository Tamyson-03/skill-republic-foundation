'use client';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LogoutButton } from '@/components/logout-button';
const links=[['dashboard','Overview','/dashboard'],['school','Learn a Skill','/learn-a-skill'],['work','Hire a Talent','/hire-a-talent'],['history','My Activities','/dashboard/activities'],['person','My Profile','/dashboard/profile'],['settings','Settings','/dashboard/settings']];
export function DashboardNav(){const active=usePathname();return <aside className="member-sidebar"><Link href="/" className="member-brand"><Image src="/images/skill-republic-logo.jpg" alt="Skill Republic" width={1024} height={1024} /><span><strong>Skill Republic</strong><small>Member Workspace</small></span></Link><nav aria-label="Member navigation">{links.map(([icon,label,href])=><Link href={href} className={active===href?'selected':''} key={href}><span className="material-symbol" aria-hidden="true">{icon}</span>{label}</Link>)}</nav><LogoutButton/></aside>}
