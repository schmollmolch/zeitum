# AGENTS.md — zeitum!

Agent guide for this repo (Vibe reads this file like other tools read CLAUDE.md).
See [CONTEXT.md](./CONTEXT.md) for what the app is, [PLAN.md](./PLAN.md) for per-feature
implementation planning, and [CHECKLIST.md](./CHECKLIST.md) for setup history.

## Stack & commands

- Yarn 4 workspaces monorepo: `frontend/` (React 19 + Ionic 9 + Vite 8 PWA, redux-observable)
  and `frontend/api/` (Vercel serverless functions, firebase-admin).
- Vercel project `zeitum` (team `christian-schejas-projects`): **Root Directory `frontend`,
  framework `vite`, build/output auto** — zero-config deploys `frontend/api/*` as `/api/*`
  functions next to the static build. Do NOT add `outputDirectory`/`buildCommand` overrides;
  they switch the project to static-only mode and silently drop the API functions.
- API is called as `/api/timer?id=<uid>` (query param), never `/api/timer/<uid>`.
- `jose` is pinned to 5.x in root `package.json` `resolutions` — jose 6 is ESM-only and
  crashes the node lambda (`ERR_REQUIRE_ESM` via firebase-admin → jwks-rsa).
- Checks: `yarn install --immutable`, `yarn workspace @zeitum/api tsc -p tsconfig.json --noEmit`,
  `yarn workspace @zeitum/app tsc -p tsconfig.json --noEmit` (+ `tsconfig.sw.json`),
  `yarn workspace @zeitum/app test`, `yarn build`.

## Decisions taken with the maintainer

- **Staging branch for previews** (2026-12-06): feature branches are merged into `staging`
  first and tested on the single Vercel branch alias
  `zeitum-git-staging-10e611-christian-schejas-projects.vercel.app` — the only preview host
  that must be in Firebase Authentication → Authorized domains. Only after it works there is
  `staging` merged into `main` (production, zeitum.de). The agent may auto-push to `staging`
  when there is something for the maintainer to review. This avoids adding a new Firebase
  authorized domain per feature branch.
- Firebase Auth on any preview additionally needs the preview env vars to target `preview`
  (they do: all `VITE_FIREBASE_*`/`FIREBASE_*`/`CRON_SECRET` are `production` + `preview`).
- Login providers: Firebase **Google** only (#3). "Daily budget" = one-time initial duration
  (#4). Hand-over via QR code + copyable link only, no email (#5). (Feature-level details
  live in PLAN.md, not here.)

## Deploy targets

- `main` → production https://zeitum.de
- `staging` → https://zeitum-git-staging-10e611-christian-schejas-projects.vercel.app
- Vercel hobby plan rate-limits deployments (~24 h cool-down on `api-deployments-free-per-day`
  and git-push `build-rate-limit`) — space out deployment attempts.
