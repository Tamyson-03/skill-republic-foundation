import type { Router } from 'express';

/** Business domains are deliberately unimplemented. Register isolated routers here in later stages. */
export interface DomainModule { readonly name: string; readonly pillar: 'learn' | 'hire' | 'shared' | 'admin'; register(router: Router): void; }
export const modules: DomainModule[] = [];
