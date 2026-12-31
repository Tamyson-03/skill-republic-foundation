import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import { requestId } from './core/http/request-id';
import { errorHandler } from './core/http/error-handler';
import { modules } from './modules/registry';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN === '*' ? '*' : env.CORS_ORIGIN.split(',').map(x => x.trim()) }));
  app.use(express.json({ limit: '1mb' }));
  app.use(requestId);
  app.get('/health', (_req, res) => res.status(200).json({ status: 'ok', service: 'skill-republic-api' }));
  app.get('/ready', (_req, res) => res.status(200).json({ status: 'ready', modules: modules.length }));
  const api = express.Router();
  for (const module of modules) {
    const router = express.Router();
    module.register(router);
    api.use(`/${module.name}`, router);
  }
  app.use('/api/v1', api);
  app.use((_req, res) => res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Route not found', requestId: res.locals.requestId } }));
  app.use(errorHandler);
  return app;
}
