import { timingSafeEqual } from "node:crypto";
import { VercelRequest, VercelResponse } from "@vercel/node";
import { getMessaging } from "firebase-admin/messaging";
import { db } from "../firebase-admin";
import { Timer } from "../../../types";
import { getCurrentSecondsLeft } from "../../../timer-utils";

const MAX_TOKENS_PER_MULTICAST = 500;
const DEAD_TOKEN_ERROR_CODES = new Set([
  "messaging/registration-token-not-registered",
  "messaging/invalid-registration-token"
]);

const secretsMatch = (
  provided: string | undefined,
  expected: string | undefined
): boolean => {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

export default async function (req: VercelRequest, res: VercelResponse) {
  const provided = req.headers["x-cron-secret"];
  if (
    !secretsMatch(
      typeof provided === "string" ? provided : undefined,
      process.env.CRON_SECRET
    )
  ) {
    res.status(401).send("Unauthorized");
    return;
  }

  const snap = await db
    .collectionGroup("timers")
    .where("status", "in", ["running", "expired"])
    .get();

  const expired: { ownerUid: string; timer: Timer }[] = [];
  for (const docSnap of snap.docs) {
    const timer = { id: docSnap.id, ...(docSnap.data() as Omit<Timer, "id">) };
    if (timer.notified) continue;
    if (getCurrentSecondsLeft(timer) === 0) {
      const updated: Timer = {
        ...timer,
        status: "expired",
        remainingSecondsSinceLastStart: 0,
        notified: true
      };
      await docSnap.ref.set(updated, { merge: true });
      const ownerUid = docSnap.ref.parent.parent?.id;
      if (ownerUid) expired.push({ ownerUid, timer: updated });
    }
  }

  for (const { ownerUid, timer } of expired) {
    const userDevices = await db
      .collection("users")
      .doc(ownerUid)
      .collection("devices")
      .get();
    const timerDevices = await db
      .collection("users")
      .doc(ownerUid)
      .collection("timers")
      .doc(timer.id)
      .collection("devices")
      .get();
    const tokens = [
      ...new Set([
        ...userDevices.docs.map(d => d.id),
        ...timerDevices.docs.map(d => d.id)
      ])
    ].slice(0, MAX_TOKENS_PER_MULTICAST);
    if (tokens.length > 0) {
      const response = await getMessaging().sendEachForMulticast({
        tokens,
        notification: {
          title: "zeitum",
          body: `Zeit ist um: ${timer.name}. Bis bald!`
        },
        data: { timerId: timer.id }
      });
      const deadTokens = tokens.filter((_, i) => {
        const code = response.responses[i].error?.code;
        return code !== undefined && DEAD_TOKEN_ERROR_CODES.has(code);
      });
      await Promise.all(
        deadTokens.flatMap(token => [
          db
            .collection("users")
            .doc(ownerUid)
            .collection("devices")
            .doc(token)
            .delete(),
          db
            .collection("users")
            .doc(ownerUid)
            .collection("timers")
            .doc(timer.id)
            .collection("devices")
            .doc(token)
            .delete()
        ])
      );
    }
  }

  res.status(200).json({ expired: expired.length });
}
