import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('production'),
  DEMO_AUTH_ENABLED: z.enum(['true', 'false']).default('false').transform((value) => value === 'true'),
  DEMO_AUTH_EMAIL: z.string().email().default('demo@skillrepublic.local'),
  DEMO_AUTH_PASSWORD: z.string().min(12).default('SkillRepublicDemo2026!'),
  DEMO_AUTH_SECRET: z.string().optional(),
  NEXT_PUBLIC_LEARN_WHATSAPP_NUMBER: z.string().optional(),
  NEXT_PUBLIC_HIRE_ENQUIRY_EMAIL: z.string().email().optional().or(z.literal('')), 
});
export const env = schema.parse({
  NODE_ENV: process.env.NODE_ENV,
  DEMO_AUTH_ENABLED: process.env.DEMO_AUTH_ENABLED,
  DEMO_AUTH_EMAIL: process.env.DEMO_AUTH_EMAIL,
  DEMO_AUTH_PASSWORD: process.env.DEMO_AUTH_PASSWORD,
  DEMO_AUTH_SECRET: process.env.DEMO_AUTH_SECRET,
  NEXT_PUBLIC_LEARN_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_LEARN_WHATSAPP_NUMBER,
  NEXT_PUBLIC_HIRE_ENQUIRY_EMAIL: process.env.NEXT_PUBLIC_HIRE_ENQUIRY_EMAIL,
});
