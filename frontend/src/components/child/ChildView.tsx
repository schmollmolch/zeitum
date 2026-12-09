import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  IonBadge,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonSpinner
} from "@ionic/react";
import { Trans } from "@lingui/react/macro";
import {
  collectionGroup,
  DocumentReference,
  onSnapshot,
  query,
  where
} from "firebase/firestore";
import { db } from "../../firebase";
import { Timer } from "../../../../types";
import { getCurrentSecondsLeft } from "../../../../timer-utils";
import { format, getCountdownColor, LOW_TIME_SECONDS } from "../countdown";
import {
  checkPushSupport,
  isStandalone,
  PushSupportStatus,
  registerChildPush
} from "../parent/push";
import { KidAnimation } from "../common/KidAnimation";
import { playExpiryMelody } from "../common/melody";
import { notifyServerExpired } from "../../common/expire";
import { QrScannerModal } from "../login/QrScannerModal";
import { appendTimerId, parseTimerIds } from "./timerIds";

export const ChildView = () => {
  const { timerId } = useParams<{ timerId: string }>();
  const timerIds = React.useMemo(() => parseTimerIds(timerId), [timerId]);
  const navigate = useNavigate();
  const [scanning, setScanning] = React.useState(false);
  const [timers, setTimers] = React.useState<Timer[] | null | undefined>(
    undefined
  );
  const [secondsLeft, setSecondsLeft] = React.useState<Record<string, number>>(
    {}
  );
  const [pushStatus, setPushStatus] = React.useState<PushSupportStatus | null>(
    null
  );
  const timerDocRefs = React.useRef<DocumentReference[]>([]);
  const announcedExpired = React.useRef<Set<string>>(new Set());

  const refreshPushStatus = (refs: DocumentReference[]) => {
    refs.forEach(ref => {
      void registerChildPush(ref).then(() =>
        checkPushSupport().then(setPushStatus)
      );
    });
  };

  React.useEffect(() => {
    void checkPushSupport().then(setPushStatus);
  }, []);

  React.useEffect(() => {
    if (timerIds.length === 0) return;
    const q = query(
      collectionGroup(db, "timers"),
      where("id", "in", timerIds)
    );
    const unsubscribe = onSnapshot(q, snap => {
      if (snap.empty) {
        setTimers(null);
        timerDocRefs.current = [];
        return;
      }
      const docs = snap.docs;
      setTimers(
        docs.map(docSnap => ({
          id: docSnap.id,
          ...(docSnap.data() as Omit<Timer, "id">)
        }))
      );
      timerDocRefs.current = docs.map(docSnap => docSnap.ref);
      refreshPushStatus(timerDocRefs.current);
    });
    return () => unsubscribe();
  }, [timerIds]);

  React.useEffect(() => {
    if (!timers) return;
    const tick = () => {
      const next: Record<string, number> = {};
      timers.forEach(t => {
        next[t.id] = getCurrentSecondsLeft(t);
      });
      setSecondsLeft(next);
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [timers]);

  React.useEffect(() => {
    if (!timers) return;
    let newlyExpired = false;
    timers.forEach(t => {
      const left = secondsLeft[t.id] ?? getCurrentSecondsLeft(t);
      const expired = t.status === "expired" || left <= 0;
      if (expired && !announcedExpired.current.has(t.id)) {
        announcedExpired.current.add(t.id);
        newlyExpired = true;
        notifyServerExpired(t.id);
      } else if (!expired) {
        announcedExpired.current.delete(t.id);
      }
    });
    if (newlyExpired) playExpiryMelody();
  }, [timers, secondsLeft]);

  let content: React.ReactNode;
  if (timers === undefined) {
    content = <IonSpinner name="crescent" />;
  } else if (timers === null || timers.length === 0) {
    content = (
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>
            <Trans id="Timer not found">Timer not found</Trans>
          </IonCardTitle>
        </IonCardHeader>
      </IonCard>
    );
  } else {
    content = (
      <>
        {timers.map(timer => {
          const left = secondsLeft[timer.id] ?? getCurrentSecondsLeft(timer);
          return (
            <IonCard key={timer.id}>
              <IonCardHeader>
                <IonCardSubtitle>{timer.name}</IonCardSubtitle>
                <IonCardTitle
                  style={
                    left <= LOW_TIME_SECONDS
                      ? { color: getCountdownColor(left) }
                      : undefined
                  }
                >
                  {format(left)}
                </IonCardTitle>
              </IonCardHeader>
              <IonCardContent className="child-card-content">
                <KidAnimation status={timer.status} />
                {timer.status === "expired" && (
                  <IonBadge color="danger">
                    <Trans id="Timer expired!">Timer expired!</Trans>
                  </IonBadge>
                )}
              </IonCardContent>
            </IonCard>
          );
        })}
      </>
    );
  }

  return (
    <>
      {content}
      {timers !== null && timers !== undefined && timers.length > 0 && (
        <div className="child-status">
          {pushStatus === "not-installed" && (
            <IonBadge color="warning">
              <Trans id="Notifications need the app on the home screen">
                Add zeitum to your home screen (Share \u2192 Add to Home
                Screen), then open this timer link again to get notified.
              </Trans>
            </IonBadge>
          )}
          {pushStatus === "permission-denied" && (
            <IonBadge color="warning">
              {isStandalone() ? (
                <Trans id="Notifications are blocked for this app">
                  Notifications are blocked for this app. Enable them in
                  Android settings (Settings \u2192 Apps \u2192 zeitum \u2192
                  Notifications), then tap Try again.
                </Trans>
              ) : (
                <Trans id="Notifications are blocked">
                  Notifications are blocked. Please allow them in the browser
                  settings.
                </Trans>
              )}
            </IonBadge>
          )}
          {pushStatus === "unsupported" && (
            <IonBadge color="warning">
              <Trans id="Notifications not supported here">
                Notifications are not supported in this browser.
              </Trans>
            </IonBadge>
          )}
          {(pushStatus === "not-installed" ||
            pushStatus === "permission-denied" ||
            pushStatus === "unsupported") && (
            <IonButton
              size="small"
              fill="outline"
              onClick={() => refreshPushStatus(timerDocRefs.current)}
            >
              <Trans id="Try again">Try again</Trans>
            </IonButton>
          )}
          {pushStatus === "permission-default" && (
            <IonButton
              size="small"
              onClick={() => refreshPushStatus(timerDocRefs.current)}
            >
              <Trans id="Enable notifications">Enable notifications</Trans>
            </IonButton>
          )}
        </div>
      )}
      <div className="child-scan-qr">
        <IonButton fill="outline" onClick={() => setScanning(true)}>
          <Trans id="Scan QR code">Scan QR code</Trans>
        </IonButton>
      </div>
      <QrScannerModal
        isOpen={scanning}
        onClose={() => setScanning(false)}
        onScan={newTimerId => {
          setScanning(false);
          navigate(`/t/${appendTimerId(timerId, newTimerId)}`, {
            replace: true
          });
        }}
      />
    </>
  );
};

export default ChildView;
