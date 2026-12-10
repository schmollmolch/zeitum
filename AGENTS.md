# AGENTS.md — zeitum!

Agent guide for this repo (Vibe reads this file like other tools read CLAUDE.md).
See [STYLING.md](./STYLING.md) for the frontend visual guidelines.

## What the app is

**zeitum** ("time's up", deployed at https://zeitum.de) is a parent-facing **screen-time
countdown app**: a parent starts a timer for their child (e.g. "John plays Splatoon"), and when
the time runs out the child is notified that screen time is over ("Zeit ist um. Bis bald!" /
"Timer expired!").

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
- Checks: `yarn install --immutable` (a fresh sandbox has no `node_modules` state file —
  install first), `yarn workspace @zeitum/api tsc -p tsconfig.json --noEmit`,
  `yarn workspace @zeitum/app tsc -p tsconfig.json --noEmit` (+ `tsconfig.sw.json`),
  `yarn workspace @zeitum/app test`, `yarn build`.

## Codebase map (frontend)

Recurring knowledge so it does not have to be re-gathered per session:

- **Routes** (`frontend/src/App.tsx`): `/t/:timerId` → `ChildView` (public, login-free kid
  page; the param is a comma-separated id list, e.g. `/t/id1,id2` — see
  `components/child/timerIds.ts`), `*` → `ParentView` when logged in, else `Login`. The
  `BrowserRouter` wraps the whole `IonApp` (default export is `AppWithRouter`), so
  header/footer can use `useLocation`/`useNavigate` — the header Logout button is hidden on
  `/t/...` this way.
- **QR hand-over**: parent `Countdown` card shows a `QRCodeSVG` (from `qrcode.react`) of
  `${window.location.origin}/t/<id>` plus a copy-link button. Scanning uses
  `components/login/QrScanner.tsx` (`html5-qrcode`, lazy-loaded via `React.lazy`;
  `extractTimerId` accepts `/t/<id>` URLs or a bare id) inside an `IonModal` — the same modal
  pattern is used in `Login.tsx` and `ChildView.tsx` (`IonHeader` with Close button +
  `IonContent className="ion-padding"` + `React.Suspense`).
- **Child data flow**: `ChildView` subscribes via
  `query(collectionGroup(db, "timers"), where("id", "in", timerIds))` (`onSnapshot`) and
  registers the device for push via `registerChildPush(docRef)` from
  `components/parent/push.ts`. Scanning another QR code appends the id to the URL
  (`navigate(/t/<ids>, { replace: true })`), so the URL is the kid's timer-list state.
- **Domain types & timer semantics**: shared types live in the repo-root `types.d.ts` —
  `Timer { id, name, status: 'paused' | 'running' | 'expired', started: ISO timestamp,
  remainingSecondsSinceLastStart, notified? }`, `User { name, timers: Timer[] }`,
  `BackendStatus = 'fine' | 'trouble' | 'dead'`. In `store/timer/reducers.ts`: Continue sets
  `status: "running"` + `started: now`; Pause sets `status: "paused"` and folds the elapsed
  seconds into `remainingSecondsSinceLastStart`; at zero the timer becomes `"expired"` and the
  card shows a red "Timer expired!" badge (`components/countdown/CountdownRunningState.tsx`).
- **State**: redux store in `frontend/src/store/`; `ParentView` is a class component using
  `connect`; auth flag is `state.auth.isLoggedIn` (`false | "inprogress" | "failed" | true`).
- **i18n**: Lingui with explicit `<Trans id="...">`; catalogs live in
  `frontend/src/locales/{en,de}/messages.po` with compiled `messages.js`. After adding new
  message ids run `yarn workspace @zeitum/app extract` then `yarn workspace @zeitum/app
  compile`; reusing an existing msgid needs no catalog change. The active locale is derived
  from `navigator.language` (`frontend/src/i18n.ts`, default `de`).
- **Styling**: see [STYLING.md](./STYLING.md) for the visual guidelines (flat black/white
  theme, 3px black borders, no shadows). Global rules live in `frontend/src/App.css` and
  `frontend/src/index.css` — override Ionic theme variables in `index.css` with an `html:root`
  selector, not in `App.css`: Ionic's `core.css` imports after `App.css`, so `:root` overrides
  there lose. Components may carry their own CSS next to the component (e.g.
  `components/common/KidAnimation.css`).
- **Tests**: vitest (`yarn workspace @zeitum/app test`); `App.test.tsx` mocks `./firebase` and
  `firebase/auth` and renders the default-exported `App` (router included) in jsdom.

## Working process (maintainer rule)

- **Bugfixes are pushed directly to `staging`** — no feature branch, no PR.
- Only **new complex features that require planning** go to a dedicated feature branch:
  **planned first** before any code is written, then opened as a PR with base `staging`.
- All **uncertainties and decisions are settled in a Q&A session with the maintainer** before
  implementation starts — ask, don't guess.

## Decisions taken with the maintainer

- **Staging branch for previews** (2026-12-06, updated 2026-12-06): **bugfixes are pushed
  directly to `staging`**; only planned complex features use a dedicated feature branch with
  a PR based on `staging`. Everything is tested on the single Vercel branch alias
  `zeitum-git-staging-christian-schejas-projects.vercel.app` — the only preview host
  that must be in Firebase Authentication → Authorized domains. Only after review + green
  checks + a working staging preview is `staging` merged into `main` (production, zeitum.de).
  This avoids adding a new Firebase authorized domain per feature branch.
- Firebase Auth on any preview additionally needs the preview env vars to target `preview`
  (they do: all `VITE_FIREBASE_*`/`FIREBASE_*` are `production` + `preview`).
- Login providers: Firebase **Google** only (#3). "Daily budget" = one-time initial duration
  (#4). Hand-over via QR code + copyable link only, no email (#5).

## Operational notes (learned 2026-12-06)

- **FCM push registration must use the app's own service worker**
  (`navigator.serviceWorker.ready` passed as `serviceWorkerRegistration` to `getToken` in
  `frontend/src/components/parent/push.ts`). Without it FCM fetches `/firebase-messaging-sw.js`,
  the SPA fallback serves `index.html` as `text/html`, and registration fails with
  `messaging/failed-service-worker-registration`.
- **Verify a preview by probing it**: `/` → 200 built SPA (hashed `/assets/*.js`),
  `/api/status` → 200 JSON, `/api/timer?id=x` → 401 (function alive; HTML/404 means the
  functions did not deploy). Preview URLs are behind Vercel SSO
  (`all_except_custom_domains`), so probe via the authenticated connector share link, not a
  plain browser fetch while logged in.
- **Function runtime logs** (`get_runtime_logs`, source `function`): hobby plan retains only
  ~1 h — query `since: "30m"`. `ERR_REQUIRE_ESM` at startup means an ESM-only dep in the
  lambda (see the jose pin above).
- **Local dev serves the API too**: `frontend/vite.api-plugin.ts` loads `frontend/api/*`
  under `/api/*` during `vite dev`, so `yarn workspace @zeitum/app dev` is fully self-contained.
- **Merging PRs happens in the GitHub UI** — mutating GitHub API calls (`gh pr merge`,
  `gh api PUT .../merge`) are blocked for the agent token; PRs stay green and mergeable.
- Expiry is client-triggered (free tiers have no per-minute scheduler): when a timer
  hits zero, the open parent/child view calls `GET /api/expire?id=<timerId>`, which
  marks the timer expired and sends the FCM push. `GET /api/expire` without id scans
  all due timers and is safe to call from a GET-only cron service (due-ness is checked
  server-side, push fires once via `notified`). The timer UUID is the capability.
- `zeitum-devops-agent` (Mistral managed agent) exists for Vercel deployment triage.

## Deploy targets

- `main` → production https://zeitum.de
- `staging` → https://zeitum-git-staging-christian-schejas-projects.vercel.app
- Vercel hobby plan rate-limits deployments (~24 h cool-down on `api-deployments-free-per-day`
  and git-push `build-rate-limit`) — space out deployment attempts.
- **Only `main` and `staging` are built on Vercel** (project setting *Ignored Build Step*:
  `if [ "$VERCEL_GIT_COMMIT_REF" = "main" ] || [ "$VERCEL_GIT_COMMIT_REF" = "staging" ]; then exit 1; else exit 0; fi`
  — exit 0 cancels the build, so no quota is spent). Consequence: feature-branch pushes/PRs
  get no preview; the preview happens on the `staging` branch alias after merging, per the
  workflow above.
