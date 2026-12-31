import { createApp } from './app';
import { env } from './config/env';
import { logger } from './core/logging/logger';

const server = createApp().listen(env.PORT, env.HOST, () => logger.info('Skill Republic API listening', { host: env.HOST, port: env.PORT, environment: env.NODE_ENV }));
for (const signal of ['SIGTERM', 'SIGINT'] as const) process.on(signal, () => {
  logger.info('Shutting down', { signal });
  server.close(error => { if (error) { logger.error('Shutdown failed', { error }); process.exit(1); } process.exit(0); });
});
