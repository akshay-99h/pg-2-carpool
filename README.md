# Car Pool Panchsheel Greens 2 Monorepo

Mobile-first carpool platform for Panchsheel Greens 2 with:
- `apps/web`: Next.js 16 (App Router, TypeScript, Tailwind, shadcn-style UI, PWA, desktop+mobile optimized)
- `apps/mobile`: Expo mobile scaffold (NativeWind)
- `packages/types`: Shared Zod schemas and TS types
- `packages/config`: Shared config presets

## Tech Stack
- Monorepo: pnpm workspaces
- Web: Next.js 16 + Prisma + Postgres + Biome
- Auth (pilot): Email OTP via Resend + Google login (ID token flow)
- Roles: USER / ADMIN
- Approval gate: PENDING / APPROVED / REJECTED

## Core Pilot Features
- Registration (name, tower/flat, commute role, vehicle no, mobile)
- Login via email OTP and optional Google login
- Admin approval required before ride actions
- Post trip (Daily / One-time)
- One-time trip auto-expiry after 1 hour
- Search rides by source/route/destination
- Ride booking request + driver confirmation
- Pool request posting board
- Route map view
- Charges list and terms pages
- Contact-us submission
- Admin portal: approvals, UMS, add-admin invites, contact inbox, content management

## Local sample

Open `/demo` after starting the web app to search fictional rides, request a sample seat, and revoke the request. The sample does not contact the database or send messages. Resident accounts, approvals, and booking actions on the live site retain their standard authentication flow.

## Project Structure
- `/apps/web/src/app/(public)` login/onboarding/approval pages
- `/apps/web/src/app/(app)/dashboard` user app routes
- `/apps/web/src/app/(app)/admin` admin routes
- `/apps/web/src/app/api` API routes
- `/apps/web/prisma/schema.prisma` database schema

## Vercel Deployment (Next.js App Only)
1. Deploy only `apps/web` (or set Vercel Root Directory to `apps/web`).
2. `apps/web/vercel.json` is preconfigured.
3. Add required environment variables in Vercel project settings.
4. Use these production values for your domain:
   - `EMAIL_FROM=Car Pool Panchsheel Greens 2 <car_admin@akxost.com>`
   - `ADMIN_BOOTSTRAP_EMAILS=car_admin@akxost.com`
   - `NEXT_PUBLIC_APP_URL=https://carpool.akxost.com`
5. Add custom domain `carpool.akxost.com` in Vercel project Domains.
6. Push to git and deploy.

`apps/web` is now standalone-deployable and does not depend on monorepo workspace packages.

## Docker Quick Start (Recommended)
1. Make sure Docker Desktop is running.
2. From project root, start everything:
   - `docker compose up --build`
3. Open:
   - `http://localhost:3000`
4. First admin login:
   - default bootstrap admin email is `car_admin@akxost.com`
   - change with env var `ADMIN_BOOTSTRAP_EMAILS`
5. If ports are busy:
   - change app port with `APP_PORT` (default `3000`)
   - change DB port with `DB_PORT` (default `5432`)
6. To stop:
   - `docker compose down`
7. To fully reset DB data:
   - `docker compose down -v`

### Optional Custom Environment (Docker)
- Create env file (optional):
  - `cp .env.docker.example .env`
- Then run:
  - `docker compose up --build`
- Compose automatically reads root `.env`.

## Quick Start
1. Install dependencies:
   - `pnpm install`
2. Copy env file:
   - `cp apps/web/.env.example apps/web/.env`
3. Configure env values in `apps/web/.env`.
4. Generate Prisma client and push schema:
   - `pnpm --filter @carpool/web db:generate`
   - `pnpm --filter @carpool/web db:push`
5. Seed defaults:
   - `pnpm --filter @carpool/web db:seed`
6. Run apps:
   - Web only: `pnpm --filter @carpool/web dev`
   - Monorepo dev: `pnpm dev`

## Required Environment Variables (Web)
- `DATABASE_URL`
- `AUTH_SECRET` (at least 32 characters in production)
- `RESEND_API_KEY`
- `EMAIL_FROM`
- `GOOGLE_CLIENT_ID`
- `NEXT_PUBLIC_GOOGLE_CLIENT_ID`
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` (optional fallback exists)
- `ADMIN_BOOTSTRAP_EMAILS`
- `NEXT_PUBLIC_APP_URL`

## Domain + Resend Setup (`akxost.com`)
1. In Resend, add and verify the sending domain `akxost.com`.
2. Configure sender as:
   - `car_admin@akxost.com` (or `Car Pool Panchsheel Greens 2 <car_admin@akxost.com>`)
3. In Vercel, set:
   - `NEXT_PUBLIC_APP_URL=https://carpool.akxost.com`
4. In DNS provider for `akxost.com`:
   - add CNAME record for `carpool` to Vercel target shown in Domains screen
   - add all Resend DNS records (SPF/DKIM/verification) exactly as shown in Resend

## Notes
- First admin can be bootstrapped via `ADMIN_BOOTSTRAP_EMAILS`.
- If `RESEND_API_KEY` is empty, OTP is logged to server console only in development.
- In production, OTP send fails fast when `RESEND_API_KEY` is missing or `EMAIL_FROM` is still a placeholder (e.g. `example.com`).
- Expo app is scaffolded for parity expansion in next phase.
