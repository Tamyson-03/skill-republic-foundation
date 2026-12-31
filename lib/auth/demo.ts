import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { env } from '../config';

export const DEMO_COOKIE = 'skill_republic_demo_session';
const SESSION_SECONDS = 60 * 60 * 24 * 7;

export function isDemoEnabled() {
  if (env.DEMO_AUTH_ENABLED && env.NODE_ENV !== 'development') {
    throw new Error('DEMO_AUTH_ENABLED is permitted only when NODE_ENV=development.');
  }
  return env.DEMO_AUTH_ENABLED;
}

function signature(payload: string) {
  return createHmac('sha256', env.DEMO_AUTH_SECRET || 'skill-republic-local-demo-only')
    .update(payload).digest('hex');
}

export function verifyDemoCredentials(email: string, password: string) {
  if (!isDemoEnabled()) return false;
  const expectedEmail = env.DEMO_AUTH_EMAIL.toLowerCase();
  const actualEmail = email.trim().toLowerCase();
  const emailOk = actualEmail === expectedEmail;
  const passwordOk = password === env.DEMO_AUTH_PASSWORD;
  return emailOk && passwordOk;
}

export async function startDemoSession() {
  if (!isDemoEnabled()) throw new Error('Development demo authentication is disabled.');
  const payload = `${env.DEMO_AUTH_EMAIL.toLowerCase()}|${Date.now() + SESSION_SECONDS * 1000}`;
  const store = await cookies();
  store.set(DEMO_COOKIE, `${payload}.${signature(payload)}`, {
    httpOnly: true, secure: env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: SESSION_SECONDS,
  });
}

export async function endDemoSession() {
  const store = await cookies();
  store.delete(DEMO_COOKIE);
}

export async function getDemoUser() {
  if (!isDemoEnabled()) return null;
  const value = (await cookies()).get(DEMO_COOKIE)?.value;
  if (!value) return null;
  const splitAt = value.lastIndexOf('.');
  if (splitAt < 0) return null;
  const payload = value.slice(0, splitAt);
  const supplied = value.slice(splitAt + 1);
  const expected = signature(payload);
  const suppliedBuffer = Buffer.from(supplied, 'hex');
  const expectedBuffer = Buffer.from(expected, 'hex');
  if (suppliedBuffer.length !== expectedBuffer.length || !timingSafeEqual(suppliedBuffer, expectedBuffer)) return null;
  const [email, expiresText] = payload.split('|');
  const expiry = Number(expiresText);
  if (email !== env.DEMO_AUTH_EMAIL.toLowerCase() || !Number.isFinite(expiry) || expiry <= Date.now()) return null;
  return { id: 'development-demo-account', email, isDemo: true as const };
}
