import type { Request, Response, NextFunction, RequestHandler } from 'express';
type AsyncRoute = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;
export const asyncHandler = (fn: AsyncRoute): RequestHandler => (req, res, next) => { void fn(req, res, next).catch(next); };
