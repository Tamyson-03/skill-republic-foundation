'use client';
import { useActionState, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { loginAction } from '@/app/login/actions';
export function LoginForm() {
 const params=useSearchParams();const [state,action,pending]=useActionState(loginAction,{});const [showPassword,setShowPassword]=useState(false);
 return <form className="login-form" action={action}>
  <label>Email address<span className="login-input"><span className="material-symbol">mail</span><input name="email" type="email" placeholder="you@example.com" autoComplete="username" required/></span></label>
  <label>Password<span className="login-input"><span className="material-symbol">lock</span><input name="password" type={showPassword?'text':'password'} placeholder="Enter your password" autoComplete="current-password" required/><button className="show-password" type="button" onClick={()=>setShowPassword(!showPassword)} aria-label={showPassword?'Hide password':'Show password'}><span className="material-symbol">{showPassword?'visibility_off':'visibility'}</span></button></span></label>
  <div className="login-form-options"><label className="remember-option"><input type="checkbox" name="remember"/> Remember me</label><span className="forgot-note">Forgot password?</span></div>
  <input type="hidden" name="next" value={params.get('next')??''}/>
  {params.get('setup')==='required'&&<p className="form-error" role="status">Sign-in is not configured. Configure Supabase or enable development demo authentication.</p>}{state.error&&<p className="form-error" role="alert">{state.error}</p>}
  <button className="button login-submit" type="submit" disabled={pending}>{pending?'Signing in…':'Sign In'} <span className="material-symbol">login</span></button>
  <Link className="login-mobile-home" href="/">Back to Homepage</Link>
 </form>
}
