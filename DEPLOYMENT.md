# Vercel deployment and GitHub update

## Project settings

- Repository: `Tamyson-03/skill-republic-foundation`
- Production branch: `main`
- Framework preset: Next.js
- Root directory: repository root (the directory containing `package.json`)
- Build command: `npm run build` (Vercel's Next.js default is also suitable)
- Install command: `npm ci`
- Node.js: 20.9+; `package.json` declares `>=20.9.0`
- No custom `vercel.json`, Docker image, Express server, or extra backend dependencies are required by this project.

## Environment variables

The public pages can build and render without Supabase or WhatsApp contact variables. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel only after configuring a Supabase project; these are the public client credentials, not a service-role key. Do not add any service-role/secret key to `NEXT_PUBLIC_*` or this application. Set `NEXT_PUBLIC_LEARN_WHATSAPP_NUMBER` only to the confirmed contact value. `NEXT_PUBLIC_HIRE_ENQUIRY_EMAIL` is optional.

Keep `DEMO_AUTH_ENABLED=false` or unset in Vercel. The demo login is a development-only fallback, not a production identity provider. Until Supabase is configured, public marketing routes work but production sign-in and protected member routes do not provide real account authentication. Do not represent the dashboard as production-authenticated until a real Supabase project and accounts are configured.

## Updating the existing public GitHub repository

This workspace copy has no `.git` metadata, so it cannot create a commit or inspect the remote's current `main` branch. Before merging this prepared project, work in a clone of the existing repository and inspect its history and source:

```sh
git clone https://github.com/Tamyson-03/skill-republic-foundation.git
cd skill-republic-foundation
git switch main
git pull --ff-only origin main
git status --short
git ls-files .env .env.local .env.production
```

If any real secret file is listed by `git ls-files`, remove it from tracking without deleting your local copy using `git rm --cached <path>`, commit that removal, and rotate any credentials that were ever published. Do not paste those values into logs or this chat. `.gitignore` in this project ignores `.env`, local environment variants, `.next`, and dependency/build output; `.env.example` contains safe placeholders only.

Inspect any `src/` present in your clone before removing it. The project audited here has no `src/` directory, Express app, or Express/CORS/Helmet dependencies. The reported `src/app.ts`, `src/server.ts`, and `src/core` files are not part of this Next.js app tree; if they still exist on GitHub, verify they are the legacy backend before removing them. Do not install Express packages solely to satisfy TypeScript diagnostics from obsolete server files.

Copy the contents of the supplied clean project archive into the clone (preserving `.git/` and your ignored `.env.local`), review the resulting diff, and ensure obsolete backend files are removed only after the inspection above. Then:

```sh
npm ci
npm run typecheck
npm run lint
npm run test
npm run build
git status --short
git add -A
git commit -m "Prepare Skill Republic Next.js app for Vercel"
git push origin main
```

Review the public diff before pushing. Never stage `.env.local`, `.env`, or private keys. Once that push is approved, Vercel should build the latest `main` commit. Confirm the deployment's commit SHA matches the pushed commit; do not troubleshoot an old deployment as if it used the new files.
