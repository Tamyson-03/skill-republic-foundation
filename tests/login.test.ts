import { describe, expect, it } from 'vitest';
import { loginSchema } from '../lib/validation/login';
describe('loginSchema', () => {
  it('accepts a valid email and non-empty password', () => { expect(loginSchema.safeParse({ email: 'person@example.com', password: 'secret' }).success).toBe(true); });
  it('rejects invalid email and missing password', () => { expect(loginSchema.safeParse({ email: 'invalid', password: '' }).success).toBe(false); });
});
