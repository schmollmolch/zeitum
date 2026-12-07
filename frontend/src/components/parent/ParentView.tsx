import React from "react";

import { IonAlert } from "@ionic/react";
import { Trans } from "@lingui/react/macro";
import { connect } from "react-redux";
import { Countdown } from "../countdown";
import { Timer } from "../../../../types";
import {
  pauseTimer,
  continueTimer,
  expireTimer,
  addMinuteTimer,
  deleteTimer
} from "../../store/timer/actions";
import { AppState } from "../../store";
import { i18n } from "../../i18n";
import { registerPush } from "./push";
import { playExpiryMelody } from "../common/melody";
import CreateTimerForm from "./CreateTimerForm";

import { Progress } from "../common";

interface ParentProps {
  timers: Timer[];
  timersLoaded: boolean;
  userName: string;
  pauseTimer: typeof pauseTimer;
  continueTimer: typeof continueTimer;
  expireTimer: typeof expireTimer;
  addMinuteTimer: typeof addMinuteTimer;
  deleteTimer: typeof deleteTimer;
}

interface ParentState {
  deleteCandidate: Timer | null;
}

class ParentView extends React.Component<ParentProps, ParentState> {
  constructor(props: ParentProps) {
    super(props);
    this.state = { deleteCandidate: null };
    void registerPush(timerId => {
      const timer = this.props.timers.find(t => t.id === timerId);
      if (timer) {
        playExpiryMelody();
        this.props.expireTimer(timer);
      }
    });
  }

  render() {
    const name = this.props.userName.split(" ")[0];
    return (
      <div>
        <h2 className="parent-greeting">
          <Trans id="Hello {name}">Hello {name}</Trans>
        </h2>
        <CreateTimerForm />
        {this.props.timers.map(timer => (
          <Countdown
            key={timer.id}
            timer={timer}
            pauseTimer={() => this.props.pauseTimer(timer)}
            continueTimer={() => this.props.continueTimer(timer)}
            expireTimer={() => this.props.expireTimer(timer)}
            addMinuteTimer={() => this.props.addMinuteTimer(timer)}
            onDelete={() => {
              if (timer.status === "expired") {
                this.props.deleteTimer(timer);
              } else {
                this.setState({ deleteCandidate: timer });
              }
            }}
          />
        ))}
        <IonAlert
          isOpen={this.state.deleteCandidate !== null}
          onDidDismiss={() => this.setState({ deleteCandidate: null })}
          header={this.state.deleteCandidate?.name}
          message={i18n._("Really delete this timer?")}
          buttons={[
            {
              text: i18n._("Cancel"),
              role: "cancel"
            },
            {
              text: i18n._("Delete"),
              role: "destructive",
              handler: () => {
                if (this.state.deleteCandidate)
                  this.props.deleteTimer(this.state.deleteCandidate);
              }
            }
          ]}
        />
        {!this.props.timersLoaded && <Progress title="Loading" />}
        {this.props.timersLoaded && this.props.timers.length === 0 && (
          <p className="no-timers">
            <Trans id="No timers yet">No timers yet</Trans>
          </p>
        )}
      </div>
    );
  }
}

const mapStateToProps = (state: AppState) => ({
  timers: state.timers.timers,
  timersLoaded: state.timers.timersLoaded,
  userName: state.auth.name || state.auth.email || ""
});

export default connect(
  mapStateToProps,
  { pauseTimer, continueTimer, expireTimer, addMinuteTimer, deleteTimer }
)(ParentView);
