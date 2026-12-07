import React from "react";
import {
  IonButton,
  IonCard,
  IonCardTitle,
  IonCardContent,
  IonCardHeader
} from "@ionic/react";
import { Trans } from "@lingui/react/macro";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";

import Log from "../../common/Log";
import { loginGoogle } from "../../store/auth/actions";
import { AppState } from "../../store";
import { QrScannerModal } from "./QrScannerModal";

interface LoginProps {
  loginInProgress: boolean;
  loginFailed: boolean;
  loginGoogle: typeof loginGoogle;
}

const Login = (props: LoginProps) => {
  const navigate = useNavigate();
  const [scanning, setScanning] = React.useState(false);

  const login = () => {
    Log.trace("login with Google", "Login");
    props.loginGoogle();
  };

  return (
    <IonCard>
      <IonCardHeader>
        <IonCardTitle>
          <Trans id="Hello Stranger">Hello Stranger</Trans>
        </IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        {props.loginFailed ? (
          <IonButton disabled={true} color={"danger"}>
            <Trans id="Login Failed">Login Failed</Trans>!
          </IonButton>
        ) : (
          <IonButton disabled={props.loginInProgress} onClick={login}>
            <Trans id="Login with Google">Login with Google</Trans>
          </IonButton>
        )}
        <IonButton fill="outline" onClick={() => setScanning(true)}>
          <Trans id="Scan QR code">Scan QR code</Trans>
        </IonButton>
      </IonCardContent>
      <QrScannerModal
        isOpen={scanning}
        onClose={() => setScanning(false)}
        onScan={timerId => {
          setScanning(false);
          navigate(`/t/${timerId}`);
        }}
      />
    </IonCard>
  );
};

const mapStateToProps = (state: AppState) => ({
  loginInProgress: state.auth.isLoggedIn === "inprogress",
  loginFailed: state.auth.isLoggedIn === "failed"
});

export default connect(mapStateToProps, { loginGoogle })(Login);
