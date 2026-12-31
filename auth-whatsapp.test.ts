import { afterEach, describe, expect, it, vi } from 'vitest';
import { getLearnWhatsAppUrl, learningInterestMessage } from '../lib/whatsapp';

describe('WhatsApp learning link', () => {
  it('creates a click-to-chat URL from an international digits-only number', () => {
    const url = getLearnWhatsAppUrl('2348012345678');
    expect(url).toBe(`https://wa.me/2348012345678?text=${encodeURIComponent(learningInterestMessage)}`);
  });
  it('returns no link for missing or malformed contact numbers', () => {
    expect(getLearnWhatsAppUrl(undefined)).toBeNull();
    expect(getLearnWhatsAppUrl('+234 8012345678')).toBeNull();
    expect(getLearnWhatsAppUrl('123')).toBeNull();
  });
});

describe('development demo authentication', () => {
  afterEach(() => { vi.unstubAllEnvs(); });
  it('accepts only documented demo credentials while explicitly enabled', async () => {
    vi.stubEnv('NODE_ENV', 'development'); vi.stubEnv('DEMO_AUTH_ENABLED', 'true');
    vi.stubEnv('DEMO_AUTH_EMAIL', 'demo@skillrepublic.local'); vi.stubEnv('DEMO_AUTH_PASSWORD', 'SkillRepublicDemo2026!');
    vi.resetModules(); const { verifyDemoCredentials } = await import('../lib/auth/demo');
    expect(verifyDemoCredentials('demo@skillrepublic.local', 'SkillRepublicDemo2026!')).toBe(true);
    expect(verifyDemoCredentials('demo@skillrepublic.local', 'wrong')).toBe(false);
    expect(verifyDemoCredentials('other@skillrepublic.local', 'SkillRepublicDemo2026!')).toBe(false);
  });
  it('fails safely if requested in production', async () => {
    vi.stubEnv('NODE_ENV', 'production'); vi.stubEnv('DEMO_AUTH_ENABLED', 'true');
    vi.resetModules(); const { isDemoEnabled } = await import('../lib/auth/demo');
    expect(() => isDemoEnabled()).toThrow(/only when NODE_ENV=development/i);
  });
});
