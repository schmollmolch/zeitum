# ![zeitum](./assets/logo_32x32.png) zeitum!

## Security model

Two access-control decisions are **intentional** — please don't "fix" them:

- **The timer UUID is the secret.** The kids' page `/t/<timerId>` is a capability
  URL: anyone who has the link (QR code or copied link) can read that timer's name,
  status and remaining time, and can register their own device for the expiry push
  notification. This is enforced in `firestore.rules` (public read on all `timers`
  documents via the collection-group wildcard; open `create` on
  `timers/{timerId}/devices`). Consequences to be aware of: timer links never expire
  while the timer exists, and they leak through browser history, screenshots of the
  QR code and referrer headers.
- **The kids' view is intentionally unauthenticated.** `/t/:timerId` requires no
  login by design, because the child's device has no account. Everything parent-facing
  (the rest of the app and the `/api/timer` endpoint) requires a Firebase Auth
  (Google) ID token, and Firestore rules scope all writes to the owning user.

Additionally:

- `/api/expire` (the cron endpoint) is protected by the `x-cron-secret` header shared
  with GitHub Actions (`CRON_SECRET`).
- The `VITE_FIREBASE_*` web config values are public by design; access control happens
  via Firebase security rules and the API token check. The service-account private key
  (`FIREBASE_PRIVATE_KEY`) and `CRON_SECRET` exist only as server-side env vars.
