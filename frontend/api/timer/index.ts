import { VercelRequest, VercelResponse } from "@vercel/node";
import { getAuth } from "firebase-admin/auth";
import { db } from "../firebase-admin";
import { Timer } from "../../../types";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MAX_TIMER_NAME_LENGTH = 100;
const MAX_REMAINING_SECONDS = 24 * 60 * 60;

const isValidTimer = (value: unknown): value is Timer => {
  if (!value || typeof value !== "object") return false;
  const timer = value as Timer;
  return (
    typeof timer.id === "string" &&
    UUID_PATTERN.test(timer.id) &&
    typeof timer.name === "string" &&
    timer.name.length > 0 &&
    timer.name.length <= MAX_TIMER_NAME_LENGTH &&
    (timer.status === "paused" ||
      timer.status === "running" ||
      timer.status === "expired") &&
    typeof timer.started === "string" &&
    !Number.isNaN(new Date(timer.started).getTime()) &&
    Number.isFinite(timer.remainingSecondsSinceLastStart) &&
    timer.remainingSecondsSinceLastStart >= 0 &&
    timer.remainingSecondsSinceLastStart <= MAX_REMAINING_SECONDS &&
    (timer.notified === undefined || typeof timer.notified === "boolean")
  );
};

async function verifyUser(req: VercelRequest, res: VercelResponse) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    res.status(401).send("Unauthorized");
    return null;
  }
  try {
    const decoded = await getAuth().verifyIdToken(header.slice(7));
    return decoded.uid;
  } catch {
    res.status(401).send("Unauthorized");
    return null;
  }
}

export default async function (req: VercelRequest, res: VercelResponse) {
  const id = req.query.id;
  if (!id || Array.isArray(id)) {
    res.status(401).send("Unauthorized");
    return;
  }
  const uid = await verifyUser(req, res);
  if (!uid) return;
  if (uid !== id) {
    res.status(403).send("Forbidden");
    return;
  }

  const timersRef = db.collection("users").doc(uid).collection("timers");

  if (req.method === "GET") {
    const snap = await timersRef.get();
    const timers = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(timers);
    return;
  }

  if (req.method === "POST" || req.method === "PATCH") {
    const timer = req.body;
    if (!isValidTimer(timer)) {
      res.status(400).send("Bad Request");
      return;
    }
    await timersRef.doc(timer.id).set(timer, { merge: true });
    res.status(200).json(timer);
    return;
  }

  if (req.method === "DELETE") {
    const timerId = req.query.timerId;
    if (!timerId || Array.isArray(timerId) || !UUID_PATTERN.test(timerId)) {
      res.status(400).send("Bad Request");
      return;
    }
    await timersRef.doc(timerId).delete();
    res.status(200).json({ deleted: timerId });
    return;
  }

  res.status(405).send("Method Not Allowed");
}
