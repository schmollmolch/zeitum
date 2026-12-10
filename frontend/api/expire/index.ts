import { VercelRequest, VercelResponse } from "@vercel/node";
import { getMessaging } from "firebase-admin/messaging";
import { QueryDocumentSnapshot } from "firebase-admin/firestore";
import { db } from "../firebase-admin";
import { Timer } from "../../../types";
import { getCurrentSecondsLeft } from "../../../timer-utils";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MAX_TOKENS_PER_MULTICAST = 500;
const DEAD_TOKEN_ERROR_CODES = new Set([
  "messaging/registration-token-not-registered",
  "messaging/invalid-registration-token",
]);

const isDue = (timer: Timer): boolean =>
  (timer.status === "running" && getCurrentSecondsLeft(timer) === 0) ||
  (timer.status === "expired" && timer.remainingSecondsSinceLastStart === 0);

const expireAndNotify = async (
  docSnap: QueryDocumentSnapshot,
): Promise<void> => {
  const timer = { id: docSnap.id, ...(docSnap.data() as Omit<Timer, "id">) };
  const updated: Timer = {
    ...timer,
    status: "expired",
    remainingSecondsSinceLastStart: 0,
    notified: true,
  };
  await docSnap.ref.set(updated, { merge: true });

  const ownerUid = docSnap.ref.parent.parent?.id;
  if (!ownerUid) return;
  const userDevices = await db
    .collection("users")
    .doc(ownerUid)
    .collection("devices")
    .get();
  const timerDevices = await docSnap.ref.collection("devices").get();
  const tokens = [
    ...new Set([
      ...userDevices.docs.map((d) => d.id),
      ...timerDevices.docs.map((d) => d.id),
    ]),
  ].slice(0, MAX_TOKENS_PER_MULTICAST);
  if (tokens.length === 0) return;
  const response = await getMessaging().sendEachForMulticast({
    tokens,
    notification: {
      title: "zeitum",
      body: `Zeit ist um: ${timer.name}. Bis bald!`,
    },
    data: { timerId: timer.id },
  });
  const deadTokens = tokens.filter((_, i) => {
    const code = response.responses[i].error?.code;
    return code !== undefined && DEAD_TOKEN_ERROR_CODES.has(code);
  });
  await Promise.all(
    deadTokens.flatMap((token) => [
      db
        .collection("users")
        .doc(ownerUid)
        .collection("devices")
        .doc(token)
        .delete(),
      docSnap.ref.collection("devices").doc(token).delete(),
    ]),
  );
};

export default async function (req: VercelRequest, res: VercelResponse) {
  const id = req.query.id;

  if (id !== undefined) {
    if (typeof id !== "string" || !UUID_PATTERN.test(id)) {
      res.status(400).send("Bad Request");
      return;
    }
    const snap = await db
      .collectionGroup("timers")
      .where("id", "==", id)
      .limit(1)
      .get();
    if (snap.empty) {
      res.status(404).send("Not Found");
      return;
    }
    const docSnap = snap.docs[0];
    const timer = { id: docSnap.id, ...(docSnap.data() as Omit<Timer, "id">) };
    if (timer.notified || !isDue(timer)) {
      res.status(200).json({ expired: 0 });
      return;
    }
    await expireAndNotify(docSnap);
    res.status(200).json({ expired: 1 });
    return;
  }

  // No id: scan all timers. Safe to expose without a secret because a timer
  // is only expired when it is actually due (server-side check) and the
  // notified flag makes the push fire exactly once. No `where` filter: a
  // collection-group query on `status` would need a collection-group index
  // that does not exist, so we filter in memory instead.
  const snap = await db.collectionGroup("timers").get();
  let expired = 0;
  for (const docSnap of snap.docs) {
    const timer = { id: docSnap.id, ...(docSnap.data() as Omit<Timer, "id">) };
    if (timer.notified || !isDue(timer)) continue;
    await expireAndNotify(docSnap);
    expired++;
  }
  res.status(200).json({ expired });
}
