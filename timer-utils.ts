import { Timer } from "./types";

export const getTimerEndsAt = (timer: Timer): number =>
  new Date(timer.started).getTime() +
  timer.remainingSecondsSinceLastStart * 1000;

export const getCurrentSecondsLeft = (timer: Timer): number => {
  if (timer.status !== "running") return timer.remainingSecondsSinceLastStart;
  return Math.max(0, Math.round((getTimerEndsAt(timer) - Date.now()) / 1000));
};
