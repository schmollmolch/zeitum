import React from "react";

import {
  IonAccordion,
  IonAccordionGroup,
  IonAlert,
  IonButton,
  IonItem,
  IonLabel
} from "@ionic/react";
import { QRCodeSVG } from "qrcode.react";
import { Trans } from "@lingui/react/macro";
import { connect } from "react-redux";
import { Countdown } from "../countdown";
import { Timer } from "../../../../types";
import {
  pauseTimer,
  continueTimer,
  expireTimer,
  deleteTimer
} from "../../store/timer/actions";
import { logout } from "../../store/auth/actions";
import { AppState } from "../../store";
import { i18n } from "../../i18n";
import { registerPush } from "./push";
import CreateTimerForm from "./CreateTimerForm";

import { Progress } from "../common";

interface ParentProps {
  timers: Timer[];
  timersLoaded: boolean;
  userName: string;
  pauseTimer: typeof pauseTimer;
  continueTimer: typeof continueTimer;
  expireTimer: typeof expireTimer;
  deleteTimer: typeof deleteTimer;
  logout: typeof logout;
}

interface ParentState {
  handOverId: string | null;
  linkCopied: boolean;
  deleteCandidate: Timer | null;
}

class ParentView extends React.Component<ParentProps, ParentState> {
  constructor(props: ParentProps) {
    super(props);
    this.state = { handOverId: null, linkCopied: false, deleteCandidate: null };
    void registerPush(timerId => {
      const timer = this.props.timers.find(t => t.id === timerId);
      if (timer) this.props.expireTimer(timer);
    });
  }

  handOverLink(timer: Timer): string {
    return `https://zeitum.de/t/${timer.id}`;
  }

  copyLink(timer: Timer) {
    void navigator.clipboard.writeText(this.handOverLink(timer));
    this.setState({ linkCopied: true });
  }

  render() {
    const { handOverId } = this.state;
    return (
      <div>
        <h2 className="parent-greeting">
          <Trans id="Hello {name}">Hello {this.props.userName}</Trans>
        </h2>
        <CreateTimerForm />
        <IonAccordionGroup
          value={handOverId ?? undefined}
          onIonChange={e =>
            this.setState({
              handOverId: (e.detail.value as string) || null,
              linkCopied: false
            })
          }
        >
          {this.props.timers.map(timer => (
            <div key={timer.id}>
              <Countdown
                timer={timer}
                pauseTimer={() => this.props.pauseTimer(timer)}
                continueTimer={() => this.props.continueTimer(timer)}
                expireTimer={() => this.props.expireTimer(timer)}
              />
              <div className="hand-over-card">
                <IonAccordion value={timer.id}>
                  <IonItem slot="header" button detail={false}>
                    <IonLabel>
                      <Trans id="Hand over">Hand over</Trans>
                    </IonLabel>
                  </IonItem>
                  <div
                    slot="content"
                    className="ion-padding ion-text-center"
                  >
                    <QRCodeSVG
                      value={this.handOverLink(timer)}
                      size={256}
                    />
                    <p>
                      <code>{this.handOverLink(timer)}</code>
                    </p>
                    <IonButton onClick={() => this.copyLink(timer)}>
                      {this.state.linkCopied && handOverId === timer.id ? (
                        <Trans id="Copied!">Copied!</Trans>
                      ) : (
                        <Trans id="Copy link">Copy link</Trans>
                      )}
                    </IonButton>
                  </div>
                </IonAccordion>
              </div>
              <div className="timer-actions">
                <IonButton
                  fill="outline"
                  color="danger"
                  size="small"
                  onClick={() => this.setState({ deleteCandidate: timer })}
                >
                  <Trans id="Delete">Delete</Trans>
                </IonButton>
              </div>
            </div>
          ))}
        </IonAccordionGroup>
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
        <div className="parent-actions">
          <IonButton
            fill="outline"
            expand="block"
            onClick={() => this.props.logout()}
          >
            <Trans id="Logout">Logout</Trans>
          </IonButton>
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state: AppState) => ({
  timers: state.timers.timers,
  timersLoaded: state.timers.timersLoaded,
  userName: state.timers.name
});

export default connect(
  mapStateToProps,
  { pauseTimer, continueTimer, expireTimer, deleteTimer, logout }
)(ParentView);
