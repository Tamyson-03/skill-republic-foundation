import type { ZodType } from 'zod';
export const parse = <T>(schema: ZodType<T>, input: unknown): T => schema.parse(input);
