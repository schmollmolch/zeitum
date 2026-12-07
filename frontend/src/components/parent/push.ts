import { getToken, onMessage } from "firebase/messaging";
import {
  collection,
  doc,
  setDoc,
  CollectionReference,
  DocumentData,
  DocumentReference
} from "firebase/firestore";

import { auth, db, getMessagingIfSupported } from "../../firebase";
import Log from "../../common/Log";

type DevicesRef = CollectionReference<DocumentData>;

const registerToken = async (
  devicesRef: DevicesRef,
  createdAt: string
) => {
  const messaging = await getMessagingIfSupported();
  if (!messaging) {
    Log.trace("web push not supported in this browser", "push");
    return;
  }
  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    Log.trace("push permission denied", "push");
    return;
  }
  const registration = await navigator.serviceWorker.ready;
  const token = await getToken(messaging, {
    vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
    serviceWorkerRegistration: registration
  });
  if (token) {
    await setDoc(doc(devicesRef, token), { createdAt });
  }
};

export type PushSupportStatus =
  | "ok"
  | "unsupported"
  | "not-installed"
  | "permission-denied"
  | "permission-default";

const isIos = () =>
  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  (navigator as unknown as { standalone?: boolean }).standalone === true;

export const checkPushSupport = async (): Promise<PushSupportStatus> => {
  const messaging = await getMessagingIfSupported();
  if (!messaging || !("Notification" in window)) return "unsupported";
  if (isIos() && !isStandalone()) return "not-installed";
  if (Notification.permission === "denied") return "permission-denied";
  if (Notification.permission !== "granted") return "permission-default";
  return "ok";
};

export const registerChildPush = async (timerDocRef: DocumentReference) => {
  try {
    await registerToken(
      collection(timerDocRef, "devices"),
      new Date().toISOString()
    );
  } catch (err) {
    Log.error(`child push registration failed: ${(err as Error).message}`, "push");
  }
};

export const registerPush = async (
  onExpire?: (timerId: string) => void
) => {
  try {
    const messaging = await getMessagingIfSupported();
    if (!messaging) {
      Log.trace("web push not supported in this browser", "push");
      return;
    }
    const user = auth.currentUser;
    if (user) {
      await registerToken(
        collection(db, "users", user.uid, "devices"),
        new Date().toISOString()
      );
    }
    onMessage(messaging, payload => {
      Log.trace(`foreground push: ${payload.notification?.title ?? ""}`, "push");
      const timerId = payload.data?.timerId;
      if (timerId && onExpire) onExpire(timerId);
    });
  } catch (err) {
    Log.error(`push registration failed: ${(err as Error).message}`, "push");
  }
};
