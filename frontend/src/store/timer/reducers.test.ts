import { it, expect } from "vitest";
import { timerReducer } from "./reducers";
import {
  pauseTimer,
  continueTimer,
  expireTimer,
  addMinuteTimer,
  addTimer,
  createTimer,
  deleteTimer,
  timersLoaded,
} from "./actions";
import { Timer } from "../../../../types";

const baseTimer: Timer = {
  id: "t1",
  name: "John plays Splatoon",
  status: "running",
  started: new Date(Date.now() - 60_000).toISOString(),
  remainingSecondsSinceLastStart: 3600,
};

const stateWith = (timer: Timer) => timerReducer(undefined, addTimer(timer));

it("continue sets status running and resets started", () => {
  const paused: Timer = { ...baseTimer, status: "paused" };
  const state = timerReducer(stateWith(paused), continueTimer(paused));
  expect(state.timers[0].status).toBe("running");
  expect(new Date(state.timers[0].started).getTime()).toBeGreaterThan(
    Date.now() - 5000,
  );
});

it("pause subtracts elapsed seconds", () => {
  const state = timerReducer(stateWith(baseTimer), pauseTimer(baseTimer));
  expect(state.timers[0].status).toBe("paused");
  expect(state.timers[0].remainingSecondsSinceLastStart).toBeLessThanOrEqual(
    3600 - 59,
  );
  expect(state.timers[0].remainingSecondsSinceLastStart).toBeGreaterThan(
    3600 - 70,
  );
});

it("expire sets status expired and zeroes remaining", () => {
  const state = timerReducer(stateWith(baseTimer), expireTimer(baseTimer));
  expect(state.timers[0].status).toBe("expired");
  expect(state.timers[0].remainingSecondsSinceLastStart).toBe(0);
});

it("create adds a new running timer with the budget as remaining seconds", () => {
  const state = timerReducer(undefined, createTimer("Breakfast", 30));
  expect(state.timers).toHaveLength(1);
  const created = state.timers[0];
  expect(created.name).toBe("Breakfast");
  expect(created.status).toBe("running");
  expect(created.remainingSecondsSinceLastStart).toBe(30 * 60);
  expect(created.id).toBeTruthy();
  expect(new Date(created.started).getTime()).toBeGreaterThan(
    Date.now() - 5000,
  );
});

it("addMinute adds 60s to a running timer and keeps it running", () => {
  const state = timerReducer(stateWith(baseTimer), addMinuteTimer(baseTimer));
  expect(state.timers[0].status).toBe("running");
  expect(state.timers[0].remainingSecondsSinceLastStart).toBe(3600 + 60);
  expect(state.timers[0].started).toBe(baseTimer.started);
});

it("addMinute adds 60s to a paused timer and keeps it paused", () => {
  const paused: Timer = { ...baseTimer, status: "paused" };
  const state = timerReducer(stateWith(paused), addMinuteTimer(paused));
  expect(state.timers[0].status).toBe("paused");
  expect(state.timers[0].remainingSecondsSinceLastStart).toBe(3600 + 60);
});

it("addMinute restarts an expired timer with 1 minute running", () => {
  const expired: Timer = {
    ...baseTimer,
    status: "expired",
    remainingSecondsSinceLastStart: 0,
  };
  const state = timerReducer(stateWith(expired), addMinuteTimer(expired));
  expect(state.timers[0].status).toBe("running");
  expect(state.timers[0].remainingSecondsSinceLastStart).toBe(60);
  expect(new Date(state.timers[0].started).getTime()).toBeGreaterThan(
    Date.now() - 5000,
  );
});

it("addMinute on an expired+notified timer clears notified so it can push again", () => {
  const expired: Timer = {
    ...baseTimer,
    status: "expired",
    remainingSecondsSinceLastStart: 0,
    notified: true,
  };
  const state = timerReducer(stateWith(expired), addMinuteTimer(expired));
  expect(state.timers[0].status).toBe("running");
  expect(state.timers[0].notified).toBe(false);
});

it("continue on a notified timer clears notified", () => {
  const paused: Timer = { ...baseTimer, status: "paused", notified: true };
  const state = timerReducer(stateWith(paused), continueTimer(paused));
  expect(state.timers[0].status).toBe("running");
  expect(state.timers[0].notified).toBe(false);
});

it("add is an upsert: re-adding the same id does not duplicate", () => {
  const state = timerReducer(
    stateWith(baseTimer),
    addTimer({ ...baseTimer, name: "renamed" }),
  );
  expect(state.timers).toHaveLength(1);
  expect(state.timers[0].name).toBe("renamed");
});

it("create + re-add of the same timer does not duplicate", () => {
  const action = createTimer("Breakfast", 30);
  const state = timerReducer(
    timerReducer(undefined, action),
    addTimer((action as { timer: Timer }).timer),
  );
  expect(state.timers).toHaveLength(1);
});

it("delete removes the timer", () => {
  const state = timerReducer(stateWith(baseTimer), deleteTimer(baseTimer));
  expect(state.timers).toHaveLength(0);
});

it("timersLoaded sets the loaded flag", () => {
  const state = timerReducer(undefined, timersLoaded());
  expect(state.timersLoaded).toBe(true);
});
