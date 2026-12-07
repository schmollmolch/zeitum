import { Observable, from, of } from "rxjs";
import { map, flatMap, catchError, ignoreElements } from "rxjs/operators";
import { ofType, combineEpics } from "redux-observable";
import { Timer } from "../../../../types";
import {
  PAUSE_TIMER,
  CONTINUE_TIMER,
  ADD_MINUTE_TIMER,
  EXPIRE_TIMER,
  CREATE_TIMER,
  DELETE_TIMER,
  CreateTimerAction,
  TimerAction
} from "./types";
import { applyTimerTransition, TimerTransitionType } from "./transitions";
import { addTimer, timersLoaded } from "./actions";
import { LOGIN_SUCCEEDED } from "../auth/types";
import { loginFailed } from "../auth/actions";
import { RootAction } from "../types";
import { auth } from "../../firebase";

const checkStatus = (response: Response) => {
  if (response.status >= 200 && response.status < 300) {
    return response;
  }
  throw new Error(`HTTP Error ${response.statusText}`);
};

const authHeaders = async (): Promise<Record<string, string>> => {
  const token = await auth.currentUser?.getIdToken();
  return token ? { authorization: `Bearer ${token}` } : {};
};

const apiTimerRequest = async (
  method: "GET" | "POST" | "PATCH" | "DELETE",
  timer?: Timer
): Promise<Response> => {
  const user = auth.currentUser;
  if (!user) throw new Error("not logged in");
  const headers = await authHeaders();
  const params = new URLSearchParams({ id: user.uid });
  if (method === "DELETE" && timer) params.set("timerId", timer.id);
  const res = await fetch(`/api/timer?${params.toString()}`, {
    method,
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      ...headers
    },
    body:
      timer && (method === "POST" || method === "PATCH")
        ? JSON.stringify(timer)
        : undefined
  });
  return checkStatus(res);
};

const getTimers = (): Observable<Timer[]> =>
  from(apiTimerRequest("GET").then(res => res.json() as Promise<Timer[]>));

const syncEffect = (action$: Observable<RootAction>) =>
  action$.pipe(
    ofType(PAUSE_TIMER, CONTINUE_TIMER, ADD_MINUTE_TIMER, EXPIRE_TIMER),
    map(a => {
      const action = a as TimerAction;
      return applyTimerTransition(action.timer, action.type as TimerTransitionType);
    }),
    flatMap(timer => from(apiTimerRequest("PATCH", timer))),
    ignoreElements(),
    catchError(err => {
      console.error(err.message);
      return of();
    })
  );

const createTimerEffect = (action$: Observable<RootAction>) =>
  action$.pipe(
    ofType(CREATE_TIMER),
    map(a => (a as CreateTimerAction).timer),
    flatMap(timer =>
      from(apiTimerRequest("POST", timer)).pipe(map(() => timer))
    ),
    map(addTimer),
    catchError(err => {
      console.error(err.message);
      return of();
    })
  );

const deleteTimerEffect = (action$: Observable<RootAction>) =>
  action$.pipe(
    ofType(DELETE_TIMER),
    map(a => (a as TimerAction).timer),
    flatMap(timer => from(apiTimerRequest("DELETE", timer))),
    ignoreElements(),
    catchError(err => {
      console.error(err.message);
      return of();
    })
  );

const loadAfterLogin = (action$: Observable<RootAction>) =>
  action$.pipe(
    ofType(LOGIN_SUCCEEDED),
    flatMap(() => getTimers()),
    flatMap(timers => from([...timers.map(addTimer), timersLoaded()])),
    catchError(err => {
      console.error(err.message);
      return of(loginFailed(err));
    })
  );

export const timerEffects = combineEpics(
  syncEffect,
  loadAfterLogin,
  createTimerEffect,
  deleteTimerEffect
);
