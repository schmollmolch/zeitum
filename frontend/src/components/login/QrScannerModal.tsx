import React from "react";
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonModal,
  IonTitle,
  IonToolbar
} from "@ionic/react";
import { Trans } from "@lingui/react/macro";

const QrScanner = React.lazy(() => import("./QrScanner"));

interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScan: (timerId: string) => void;
}

export const QrScannerModal = (props: QrScannerModalProps) => (
  <IonModal isOpen={props.isOpen} onDidDismiss={props.onClose}>
    <IonHeader>
      <IonToolbar>
        <IonButtons slot="start">
          <IonButton onClick={props.onClose}>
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
        <QrScanner onScan={props.onScan} />
      </React.Suspense>
    </IonContent>
  </IonModal>
);

export default QrScannerModal;
