import React from "react";
import { Html5Qrcode } from "html5-qrcode";
import Log from "../../common/Log";

export const extractTimerId = (text: string): string | null => {
  try {
    const url = new URL(text);
    const match = url.pathname.match(/^\/t\/([^/]+)\/?$/);
    return match ? decodeURIComponent(match[1]) : null;
  } catch {
    return /^[\w-]+$/.test(text) ? text : null;
  }
};

interface QrScannerProps {
  onScan: (timerId: string) => void;
}

export const QrScanner = (props: QrScannerProps) => {
  const regionId = `qr-scanner-region-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  React.useEffect(() => {
    const scanner = new Html5Qrcode(regionId);
    let done = false;
    scanner
      .start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        decoded => {
          const timerId = extractTimerId(decoded);
          if (timerId && !done) {
            done = true;
            props.onScan(timerId);
          }
        },
        () => {}
      )
      .catch(err => Log.error(`qr scanner failed: ${err}`, "QrScanner"));
    return () => {
      done = true;
      void (async () => {
        try {
          await scanner.stop();
        } catch {
          // scanner never started or was already stopped
        }
        try {
          scanner.clear();
        } catch {
          // already cleared
        }
      })();
    };
  }, [regionId]);

  return <div id={regionId} />;
};

export default QrScanner;
