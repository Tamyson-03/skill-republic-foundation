# Development Demo Login Credentials

**Development-only demo account — not a Supabase account**

- Email: `demo@skillrepublic.local`
- Password: `SkillRepublicDemo2026!`

Enable it in `.env.local` with `DEMO_AUTH_ENABLED=true`. The demo is disabled by default. It operates only when `NODE_ENV=development`; enabling it in production, tests, or any other environment fails closed. If valid Supabase public URL and anon key are configured, the app uses Supabase authentication instead of demo login.

This account has no production identity or database record. A signed, HTTP-only, same-site cookie provides a seven-day development session. Never enable this mode for deployment. Optional `DEMO_AUTH_SECRET` sets the cookie signing secret; use a random secret in development environments shared with others. The fallback signing key is local-development-only.
