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
import { applyTimerTransition, TimerTransitionType } from "./transitions";

const initialState: TimerState = {
  timersLoaded: false,
  timers: []
};

export function timerReducer(
  state = initialState,
  action: TimerActionTypes
): TimerState {
  switch (action.type) {
    case CONTINUE_TIMER:
    case PAUSE_TIMER:
    case ADD_MINUTE_TIMER:
    case EXPIRE_TIMER: {
      return {
        ...state,
        timers: state.timers.map(t =>
          t.id === action.timer.id
            ? applyTimerTransition(t, action.type as TimerTransitionType)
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
