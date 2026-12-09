import Log from "./Log";

// The kid's view is unauthenticated by design; the timer UUID in the link is
// the capability, so this endpoint needs no login and no cron secret.
export const notifyServerExpired = (timerId: string): void => {
  fetch(`/api/expire?id=${encodeURIComponent(timerId)}`).catch((err) =>
    Log.error(
      `expire notification failed: ${(err as Error).message}`,
      "expire",
    ),
  );
};
