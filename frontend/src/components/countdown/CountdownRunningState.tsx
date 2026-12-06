import React from "react";
import { IonButton, IonIcon, IonBadge } from "@ionic/react";
import { play, pause, addOutline } from "ionicons/icons";

import Log from "../../common/Log";
import { Trans } from "@lingui/react/macro";

import { TimerStatus } from "../../../../types";
interface Props {
  state: TimerStatus;
  pause: () => void;
  continue: () => void;
  addMinute: () => void;
}

export const CountdownRunningState = (props: Props) => {
  const run = () => {
    Log.trace("paused->running", "CountdownRunningState");
    // setState({ state: 'running' });
    props.continue();
  };
  const paused = () => {
    Log.trace("running->paused", "CountdownRunningState");
    // setState({ state: 'paused' });
    props.pause();
  };
  const addMinute = () => {
    Log.trace("+1 minute", "CountdownRunningState");
    props.addMinute();
  };

  const addMinuteButton = (
    <IonButton onClick={addMinute} aria-label="+1 min">
      <IonIcon slot="start" icon={addOutline} />
      <Trans id="+1 min">+1 min</Trans>
    </IonButton>
  );

  switch (props.state) {
    case "paused":
      return (
        <div className="countdown-actions">
          <IonButton onClick={e => run()}>
            <IonIcon slot="start" icon={play} />
            <Trans id="Continue">Continue</Trans>
          </IonButton>
          {addMinuteButton}
        </div>
      );
    case "running":
      return (
        <div className="countdown-actions">
          <IonButton onClick={e => paused()}>
            <IonIcon slot="start" icon={pause} />
            <Trans id="Pause">Pause</Trans>
          </IonButton>
          {addMinuteButton}
        </div>
      );
    case "expired":
      return (
        <div className="countdown-actions">
          <IonBadge color="danger">
            <Trans id="Timer expired!">Timer expired!</Trans>
          </IonBadge>
          {addMinuteButton}
        </div>
      );
  }
};
