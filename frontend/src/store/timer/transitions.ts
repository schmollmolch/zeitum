import { Timer } from "../../../../types";
import {
  ADD_MINUTE_TIMER,
  CONTINUE_TIMER,
  EXPIRE_TIMER,
  PAUSE_TIMER,
} from "./types";

export type TimerTransitionType =
  | typeof PAUSE_TIMER
  | typeof CONTINUE_TIMER
  | typeof ADD_MINUTE_TIMER
  | typeof EXPIRE_TIMER;

export const applyTimerTransition = (
  timer: Timer,
  type: TimerTransitionType,
): Timer => {
  if (type === CONTINUE_TIMER) {
    return {
      ...timer,
      status: "running",
      started: new Date().toISOString(),
      notified: false,
    };
  }
  if (type === EXPIRE_TIMER) {
    return { ...timer, status: "expired", remainingSecondsSinceLastStart: 0 };
  }
  if (type === ADD_MINUTE_TIMER) {
    if (timer.status === "expired") {
      return {
        ...timer,
        status: "running",
        started: new Date().toISOString(),
        remainingSecondsSinceLastStart: 60,
        notified: false,
      };
    }
    return {
      ...timer,
      remainingSecondsSinceLastStart: timer.remainingSecondsSinceLastStart + 60,
    };
  }
  return {
    ...timer,
    status: "paused",
    remainingSecondsSinceLastStart:
      timer.remainingSecondsSinceLastStart -
      Math.floor((Date.now() - new Date(timer.started).getTime()) / 1000),
  };
};
