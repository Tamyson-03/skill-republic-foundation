import { env } from '../../config/env';

type Level = 'debug' | 'info' | 'warn' | 'error';
const priorities: Record<Level, number> = { debug: 10, info: 20, warn: 30, error: 40 };
const safe = (value: unknown) => {
  if (value instanceof Error) return { name: value.name, message: value.message, stack: env.NODE_ENV === 'production' ? undefined : value.stack };
  return value;
};
export const logger = {
  log(level: Level, message: string, metadata: Record<string, unknown> = {}) {
    if (priorities[level] < priorities[env.LOG_LEVEL]) return;
    const line = JSON.stringify({ timestamp: new Date().toISOString(), level, message, ...Object.fromEntries(Object.entries(metadata).map(([k,v]) => [k, safe(v)])) });
    (level === 'error' ? console.error : level === 'warn' ? console.warn : console.log)(line);
  },
  debug(message: string, metadata?: Record<string, unknown>) { this.log('debug', message, metadata); },
  info(message: string, metadata?: Record<string, unknown>) { this.log('info', message, metadata); },
  warn(message: string, metadata?: Record<string, unknown>) { this.log('warn', message, metadata); },
  error(message: string, metadata?: Record<string, unknown>) { this.log('error', message, metadata); },
};
