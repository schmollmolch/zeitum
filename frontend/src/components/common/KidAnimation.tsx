import React from "react";
import { TimerStatus } from "../../../../types";
import {
  SCENES,
  Scene,
  SceneView,
  Background,
  ExpiredOverlay
} from "./KidAnimationScenes";
import "./KidAnimation.css";

export { SCENES };

const SCENE_INTERVAL_MS = 20000;

const nextScene = (current: Scene): Scene => {
  const others = SCENES.filter(s => s !== current);
  return others[Math.floor(Math.random() * others.length)];
};

interface Props {
  status: TimerStatus;
}

export const KidAnimation = ({ status }: Props) => {
  const [scene, setScene] = React.useState<Scene>(SCENES[0]);
  const [manual, setManual] = React.useState(false);
  const running = status === "running";

  React.useEffect(() => {
    if (!running || manual) return;
    const interval = setInterval(
      () => setScene(prev => nextScene(prev)),
      SCENE_INTERVAL_MS
    );
    return () => clearInterval(interval);
  }, [running, manual]);

  const switchScene = () => {
    if (!running) return;
    setManual(true);
    setScene(prev => nextScene(prev));
  };

  const className =
    "kid-animation" +
    (status === "paused" ? " paused" : "") +
    (status === "expired" ? " expired" : "");

  return (
    <div
      className={className}
      data-testid="kid-animation"
      data-scene={scene}
      data-status={status}
      onClick={switchScene}
    >
      <svg viewBox="0 0 240 140" aria-hidden="true">
        <Background />
        <SceneView scene={scene} />
        {status === "expired" && <ExpiredOverlay />}
      </svg>
    </div>
  );
};

export default KidAnimation;
