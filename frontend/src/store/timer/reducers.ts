import {
  TimerState,
  TimerActionTypes,
  ADD_TIMER,
  PAUSE_TIMER,
  CONTINUE_TIMER,
  ADD_MINUTE_TIMER,
  EXPIRE_TIMER,
  CREATE_TIMER,
  DELETE_TIMER,
  TIMERS_LOADED
} from "./types";
const initialState: TimerState = {
  name: "",
  timersLoaded: false,
  timers: []
};

export function timerReducer(
  state = initialState,
  action: TimerActionTypes
): TimerState {
  switch (action.type) {
    case CONTINUE_TIMER: {
      return {
        ...state,
        timers: state.timers.map(t =>
          t.id === action.timer.id
            ? { ...t, status: "running", started: new Date().toISOString() }
            : t
        )
      };
    }
    case PAUSE_TIMER: {
      return {
        ...state,
        timers: state.timers.map(t =>
          t.id === action.timer.id
            ? {
                ...t,
                status: "paused",
                remainingSecondsSinceLastStart:
                  t.remainingSecondsSinceLastStart -
                  Math.floor(
                    (Date.now() - new Date(t.started).getTime()) / 1000
                  )
              }
            : t
        )
      };
    }
    case ADD_MINUTE_TIMER: {
      return {
        ...state,
        timers: state.timers.map(t =>
          t.id === action.timer.id
            ? t.status === "expired"
              ? {
                  ...t,
                  status: "running",
                  started: new Date().toISOString(),
                  remainingSecondsSinceLastStart: 60
                }
              : { ...t, remainingSecondsSinceLastStart: t.remainingSecondsSinceLastStart + 60 }
            : t
        )
      };
    }
    case EXPIRE_TIMER: {
      return {
        ...state,
        timers: state.timers.map(t =>
          t.id === action.timer.id
            ? { ...t, status: "expired", remainingSecondsSinceLastStart: 0 }
            : t
        )
      };
    }
    case ADD_TIMER: {
      const exists = state.timers.some(t => t.id === action.timer.id);
      return {
        ...state,
        timers: exists
          ? state.timers.map(t =>
              t.id === action.timer.id ? action.timer : t
            )
          : [action.timer, ...state.timers]
      };
    }
    case CREATE_TIMER: {
      return {
        ...state,
        timers: [action.timer, ...state.timers]
      };
    }
    case DELETE_TIMER: {
      return {
        ...state,
        timers: state.timers.filter(t => t.id !== action.timer.id)
      };
    }
    case TIMERS_LOADED: {
      return {
        ...state,
        timersLoaded: true
      };
    }
    default:
      return state;
  }
}
