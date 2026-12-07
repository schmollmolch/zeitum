import { Timer } from "../../../../types";
export interface TimerState {
  timers: Timer[];
  timersLoaded: boolean;
}

export const PAUSE_TIMER = "PAUSE";
export const CONTINUE_TIMER = "CONTINUE";
export const ADD_MINUTE_TIMER = "ADD_MINUTE";
export const ADD_TIMER = "ADD";
export const EXPIRE_TIMER = "EXPIRE";
export const CREATE_TIMER = "CREATE";
export const DELETE_TIMER = "DELETE";
export const TIMERS_LOADED = "TIMERS_LOADED";

export interface TimerAction {
  type:
    | typeof PAUSE_TIMER
    | typeof CONTINUE_TIMER
    | typeof ADD_MINUTE_TIMER
    | typeof ADD_TIMER
    | typeof EXPIRE_TIMER
    | typeof DELETE_TIMER;
  timer: Timer;
}

export interface CreateTimerAction {
  type: typeof CREATE_TIMER;
  timer: Timer;
}

export interface TimersLoadedAction {
  type: typeof TIMERS_LOADED;
}

export type TimerActionTypes =
  | TimerAction
  | CreateTimerAction
  | TimersLoadedAction;
