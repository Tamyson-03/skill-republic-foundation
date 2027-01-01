# Skill Republic — Public Pages and Development Demo

Skill Republic is powered by Book City International and serves two purposes: **Learn a Skill** and **Hire a Skill**. The site contains the public homepage, login, protected dashboard, and introductory pillar pages. No course enrolment or professional directory actions are implemented yet.

## Run locally
Node.js 20.9 or newer and npm are required (Next.js 16 requires Node.js >=20.9).

```sh
npm install
cp .env.example .env.local
```
The example keeps demo login disabled by default. For local-only demo login, set `DEMO_AUTH_ENABLED=true` in `.env.local`; if you already have `.env.local`, make sure it includes that setting (an existing `.env.local` overrides the example). Restart the dev server after changing environment values, then start:

```sh
npm run dev
```
Open http://localhost:3000. Demo credentials are listed in `DEVELOPMENT-CREDENTIALS.md` and shown on the login screen while demo mode is enabled and Supabase is not configured.

Demo login is a development-only fallback and is not a Supabase account. It is disabled by default, operates only when `NODE_ENV=development` (and fails closed in production, tests, and other environments), and uses a signed HTTP-only cookie session. If both Supabase public settings are configured, login uses Supabase instead. Partial/invalid Supabase settings fail closed rather than silently falling back to demo mode. Do not deploy demo mode. Optionally set `DEMO_AUTH_SECRET` to a random development-only cookie signing secret.

## Optional WhatsApp contact
Set `NEXT_PUBLIC_LEARN_WHATSAPP_NUMBER` to a confirmed contact number in international format, digits only (country code included; no `+`, spaces, brackets, or hyphens), for example the format `2348012345678` (format illustration only, not a supplied contact). Without a valid number, the WhatsApp action is replaced with a setup notice. No number is assumed or hard-coded.

For a hiring enquiry, the Hire a Talent page optionally supports `NEXT_PUBLIC_HIRE_ENQUIRY_EMAIL`. Leave it blank unless an actual contact email has been confirmed; the page then displays a clear setup message instead of a broken/fabricated contact link.

## Supabase (optional for this demo)
Local Supabase is not required for demo authentication. To use real Supabase auth, install Docker Desktop and Supabase CLI, run `npx supabase init`, `npx supabase start`, and `npx supabase status`, then set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the CLI output. Never put a service-role key in this app. With valid Supabase config, it takes precedence over demo auth.

## Stitch UI implementation
Stitch-exported screen captures and HTML were supplied as individual attachments (rather than a single ZIP). The page titles and rendered page content were inspected; the files correspond to Dashboard (`code.html`), Hire a Talent (`code-2.html`), Homepage (`code-3.html`), Learn a Skill (`code-4.html`), and Login (`code-5.html`). Their embedded logo and hero photographs are extracted to `public/images/`. The implementation uses the existing Tailwind v4 setup plus local application CSS and Stitch's `#105634`, `#2BBC5D`, and `#1E293B` palette. Instrument Sans and Red Hat Text are loaded through `next/font/google` and bundled with the production build; Material Symbols is used for the interface icon set.

## Quality checks

```sh
npm run lint
npm run typecheck
npm run test
npm run build
```
