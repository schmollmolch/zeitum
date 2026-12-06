import React from "react";
import { useParams } from "react-router-dom";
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

export const ChildView = () => {
  const { timerId } = useParams<{ timerId: string }>();
  const [timer, setTimer] = React.useState<Timer | null | undefined>(
    undefined
  );
  const [secondsLeft, setSecondsLeft] = React.useState(0);
  const [pushStatus, setPushStatus] = React.useState<PushSupportStatus | null>(
    null
  );
  const timerDocRef = React.useRef<DocumentReference | null>(null);

  React.useEffect(() => {
    void checkPushSupport().then(setPushStatus);
  }, []);

  React.useEffect(() => {
    if (!timerId) return;
    const q = query(
      collectionGroup(db, "timers"),
      where("id", "==", timerId)
    );
    const unsubscribe = onSnapshot(q, snap => {
      if (snap.empty) {
        setTimer(null);
        return;
      }
      const docSnap = snap.docs[0];
      setTimer({ id: docSnap.id, ...(docSnap.data() as Omit<Timer, "id">) });
      timerDocRef.current = docSnap.ref;
      void registerChildPush(docSnap.ref).then(() =>
        checkPushSupport().then(setPushStatus)
      );
    });
    return () => unsubscribe();
  }, [timerId]);

  React.useEffect(() => {
    if (!timer) return;
    const tick = () => setSecondsLeft(getCurrentSecondsLeft(timer));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  if (timer === undefined) {
    return <IonSpinner name="crescent" />;
  }
  if (timer === null) {
    return (
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>
            <Trans id="Timer not found">Timer not found</Trans>
          </IonCardTitle>
        </IonCardHeader>
      </IonCard>
    );
  }

  return (
    <IonCard>
      <IonCardHeader>
        <IonCardSubtitle>{timer.name}</IonCardSubtitle>
        <IonCardTitle
          style={
            secondsLeft <= LOW_TIME_SECONDS
              ? { color: getCountdownColor(secondsLeft) }
              : undefined
          }
        >
          {format(secondsLeft)}
        </IonCardTitle>
      </IonCardHeader>
      <IonCardContent className="child-card-content">
        <KidAnimation status={timer.status} />
        {timer.status === "expired" && (
          <IonBadge color="danger">
            <Trans id="Timer expired!">Timer expired!</Trans>
          </IonBadge>
        )}
        {pushStatus === "not-installed" && (
          <IonBadge color="warning">
            <Trans id="Notifications need the app on the home screen">
              Add zeitum to your home screen (Share → Add to Home Screen), then
              open this timer link again to get notified.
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
              if (timerDocRef.current) {
                void registerChildPush(timerDocRef.current).then(() =>
                  checkPushSupport().then(setPushStatus)
                );
              }
            }}
          >
            <Trans id="Enable notifications">Enable notifications</Trans>
          </IonButton>
        )}
      </IonCardContent>
    </IonCard>
  );
};

export default ChildView;
