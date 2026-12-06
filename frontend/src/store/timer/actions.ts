import { Timer } from "../../../../types";
import {
  PAUSE_TIMER,
  CONTINUE_TIMER,
  ADD_MINUTE_TIMER,
  TimerActionTypes,
  ADD_TIMER,
  EXPIRE_TIMER,
  CREATE_TIMER,
  DELETE_TIMER,
  TIMERS_LOADED
} from "./types";

export function buildTimer(name: string, durationMinutes: number): Timer {
  return {
    id: crypto.randomUUID(),
    name,
    status: "running",
    started: new Date().toISOString(),
    remainingSecondsSinceLastStart: durationMinutes * 60
  };
}

export function createTimer(
  name: string,
  durationMinutes: number
): TimerActionTypes {
  return {
    type: CREATE_TIMER,
    timer: buildTimer(name, durationMinutes)
  };
}

export function deleteTimer(timer: Timer): TimerActionTypes {
  return {
    type: DELETE_TIMER,
    timer: timer
  };
}

export function timersLoaded(): TimerActionTypes {
  return {
    type: TIMERS_LOADED
  };
}

export function pauseTimer(timer: Timer): TimerActionTypes {
  return {
    type: PAUSE_TIMER,
    timer: timer
  };
}

export function continueTimer(timer: Timer): TimerActionTypes {
  return {
    type: CONTINUE_TIMER,
    timer: timer
  };
}

export function addMinuteTimer(timer: Timer): TimerActionTypes {
  return {
    type: ADD_MINUTE_TIMER,
    timer: timer
  };
}

export function addTimer(timer: Timer): TimerActionTypes {
  return {
    type: ADD_TIMER,
    timer: timer
  };
}

export function expireTimer(timer: Timer): TimerActionTypes {
  return {
    type: EXPIRE_TIMER,
    timer: timer
  };
}
