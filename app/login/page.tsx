import Image from 'next/image';
import { Suspense } from 'react';
import Link from 'next/link';
import { LoginForm } from '@/components/login-form';
import { env } from '@/lib/config';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { isDemoEnabled } from '@/lib/auth/demo';
export const dynamic = 'force-dynamic';
export default function LoginPage() {
 const demoLoginEnabled=!getSupabaseConfig()&&isDemoEnabled();
 return <main className="login-page"><section className="login-panel"><header className="login-top"><Link href="/" className="login-logo"><Image src="/images/skill-republic-logo.jpg" alt="Skill Republic" width={1024} height={1024} /></Link><Link href="/" className="back-home"><span className="material-symbol">arrow_back</span> Back to Homepage</Link></header><div className="login-content"><h1>Welcome Back.</h1><p>Sign in to access your Skill Republic dashboard, learning pathways, and talent connections.</p>{demoLoginEnabled&&<aside className="demo-credentials"><strong>Development demo account</strong><br/>Email: <code>{env.DEMO_AUTH_EMAIL}</code><br/>Password: <code>{env.DEMO_AUTH_PASSWORD}</code></aside>}<Suspense fallback={<p>Loading sign-in…</p>}><LoginForm/></Suspense></div><footer className="login-bottom"><span>Skill Republic</span><span>Powered by Book City International</span></footer></section><aside className="login-image"><div className="login-overlay-card"><span className="book-city-pill">Book City International</span><h2>Where Capability<br/>Meets Opportunity.</h2><p>Whether you are building practical skills for your career or connecting with dependable professionals for your next project, Skill Republic keeps your journey focused and clear.</p></div></aside></main>;
}
