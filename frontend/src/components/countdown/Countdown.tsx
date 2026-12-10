import React from "react";
import {
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonIcon
} from "@ionic/react";
import { QRCodeSVG } from "qrcode.react";
import { checkmarkOutline, linkOutline, trashOutline } from "ionicons/icons";
import { Timer } from "../../../../types";
import { getCurrentSecondsLeft } from "../../../../timer-utils";
import { CountdownRunningState } from "./CountdownRunningState";
import { playExpiryMelody } from "../common/melody";
import { notifyServerExpired } from "../../common/expire";
import { i18n } from "../../i18n";

interface Props {
  timer: Timer;
  pauseTimer: () => void;
  continueTimer: () => void;
  expireTimer: () => void;
  addMinuteTimer: () => void;
  onDelete: () => void;
}

export const format = (totalSeconds: number): string => {
  const s = Math.max(0, Math.floor(totalSeconds % 60));
  const m = Math.floor(totalSeconds / 60) % 60;
  const h = Math.floor(totalSeconds / 3600);

  return h + ":" + (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s);
};

export const LOW_TIME_SECONDS = 10 * 60;

export const getCountdownColor = (totalSeconds: number): string => {
  const clamped = Math.max(0, Math.min(LOW_TIME_SECONDS, totalSeconds));
  const hue = Math.round(60 * (clamped / LOW_TIME_SECONDS));
  return `hsl(${hue} 100% 40%)`;
};

export const Countdown = (props: Props) => {
  const [, setTick] = React.useState(0);
  const [linkCopied, setLinkCopied] = React.useState(false);
  const expireTimerRef = React.useRef(props.expireTimer);

  const link = `${window.location.origin}/t/${props.timer.id}`;

  const copyLink = () => {
    void navigator.clipboard.writeText(link);
    setLinkCopied(true);
    setTimeout(() => setLinkCopied(false), 2000);
  };

  React.useEffect(() => {
    expireTimerRef.current = props.expireTimer;
  });

  React.useEffect(() => {
    if (props.timer.status !== "running") return;
    let melodyPlayed = false;
    const interval = setInterval(() => {
      setTick(t => t + 1);
      if (getCurrentSecondsLeft(props.timer) <= 0) {
        if (!melodyPlayed) {
          melodyPlayed = true;
          playExpiryMelody();
          notifyServerExpired(props.timer.id);
        }
        expireTimerRef.current();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [props.timer]);

  const currentSecondsLeft = getCurrentSecondsLeft(props.timer);

  return (
    <IonCard>
      <IonCardHeader>
        <div className="timer-card-header">
          <IonCardTitle className="timer-card-title">
            {props.timer.name}
          </IonCardTitle>
          <IonButton
            fill="clear"
            color="danger"
            className="timer-delete-button"
            aria-label={i18n._("Delete")}
            onClick={props.onDelete}
          >
            <IonIcon slot="icon-only" icon={trashOutline} />
          </IonButton>
        </div>
      </IonCardHeader>
      <IonCardContent>
        <div className="timer-card-body">
          <div className="timer-main">
            <div className="timer-time">{format(currentSecondsLeft)}</div>
            <CountdownRunningState
              state={props.timer.status}
              pause={props.pauseTimer}
              continue={props.continueTimer}
              addMinute={props.addMinuteTimer}
            ></CountdownRunningState>
          </div>
          <div className="timer-qr">
            <QRCodeSVG value={link} size={128} />
            <IonButton
              fill="clear"
              size="small"
              aria-label={i18n._("Copy link")}
              onClick={copyLink}
            >
              <IonIcon
                slot="icon-only"
                icon={linkCopied ? checkmarkOutline : linkOutline}
              />
            </IonButton>
          </div>
        </div>
      </IonCardContent>
    </IonCard>
  );
};
