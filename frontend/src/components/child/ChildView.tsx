import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  IonBadge,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonModal,
  IonSpinner,
  IonTitle,
  IonToolbar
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
import {
  format,
  getCountdownColor,
  getCurrentSecondsLeft,
  LOW_TIME_SECONDS
} from "../countdown";
import {
  checkPushSupport,
  PushSupportStatus,
  registerChildPush
} from "../parent/push";
import { KidAnimation } from "../common/KidAnimation";
import { appendTimerId, parseTimerIds } from "./timerIds";

const QrScanner = React.lazy(() => import("../login/QrScanner"));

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
      docs.forEach(docSnap => {
        void registerChildPush(docSnap.ref).then(() =>
          checkPushSupport().then(setPushStatus)
        );
      });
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

  const primaryTimer =
    timers && timers.length > 0
      ? timers
          .slice()
          .sort(
            (a, b) => getCurrentSecondsLeft(a) - getCurrentSecondsLeft(b)
          )[0]
      : null;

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
        {primaryTimer && (
          <div className="child-animation">
            <KidAnimation status={primaryTimer.status} />
          </div>
        )}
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
              <Trans id="Notifications are blocked">
                Notifications are blocked. Please allow them in the browser
                settings.
              </Trans>
            </IonBadge>
          )}
          {pushStatus === "unsupported" && (
            <IonBadge color="warning">
              <Trans id="Notifications not supported here">
                Notifications are not supported in this browser.
              </Trans>
            </IonBadge>
          )}
          {pushStatus === "permission-default" && (
            <IonButton
              size="small"
              onClick={() => {
                timerDocRefs.current.forEach(ref => {
                  void registerChildPush(ref).then(() =>
                    checkPushSupport().then(setPushStatus)
                  );
                });
              }}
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
      <IonModal isOpen={scanning} onDidDismiss={() => setScanning(false)}>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonButton onClick={() => setScanning(false)}>
                <Trans id="Close">Close</Trans>
              </IonButton>
            </IonButtons>
            <IonTitle>
              <Trans id="Scan QR code">Scan QR code</Trans>
            </IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonContent className="ion-padding">
          <React.Suspense fallback={null}>
            <QrScanner
              onScan={newTimerId => {
                setScanning(false);
                navigate(`/t/${appendTimerId(timerId, newTimerId)}`, {
                  replace: true
                });
              }}
            />
          </React.Suspense>
        </IonContent>
      </IonModal>
    </>
  );
};

export default ChildView;
