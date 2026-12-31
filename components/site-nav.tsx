import Image from 'next/image';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth/current-user';

export async function SiteNav({ active }: { active?: 'home' | 'learn' | 'hire' }) {
  const user = await getCurrentUser().catch(() => null);
  return <header className="public-header"><Link className="public-brand" href="/" aria-label="Skill Republic home"><Image src="/images/skill-republic-logo.jpg" alt="" width={1024} height={1024} /><span><strong>Skill Republic</strong><small>Powered by Book City International</small></span></Link>
    <nav className="public-nav" aria-label="Main navigation"><Link className={active === 'home' ? 'active' : ''} href="/">Home</Link><Link className={active === 'learn' ? 'active' : ''} href="/learn-a-skill">Learn a Skill</Link><Link className={active === 'hire' ? 'active' : ''} href="/hire-a-talent">Hire a Talent</Link></nav>
    <div className="nav-actions">{user ? <Link className="nav-login" href="/dashboard">Dashboard</Link> : <Link className="nav-login" href="/login">Login</Link>}<Link className="button button-small" href={user ? '/dashboard' : '/login'}>Get Started</Link></div>
  </header>;
}
