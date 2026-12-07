// @vitest-environment jsdom
import React, { act } from "react";
import { it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { I18nProvider } from "@lingui/react";
import { i18n } from "../../i18n";
import { Countdown, getCountdownColor, LOW_TIME_SECONDS } from "./Countdown";
import { playExpiryMelody } from "../common/melody";
import { Timer } from "../../../../types";

vi.mock("../common/melody", () => ({ playExpiryMelody: vi.fn() }));

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

it("is yellow at the 10 minute mark", () => {
  expect(getCountdownColor(LOW_TIME_SECONDS)).toBe("hsl(60 100% 40%)");
});

it("gradually turns redder below 10 minutes and is red when run off", () => {
  expect(getCountdownColor(LOW_TIME_SECONDS / 2)).toBe("hsl(30 100% 40%)");
  expect(getCountdownColor(0)).toBe("hsl(0 100% 40%)");
  expect(getCountdownColor(-5)).toBe("hsl(0 100% 40%)");
});

const pausedTimer = (remainingSeconds: number): Timer => ({
  id: "t1",
  name: "Test timer",
  status: "paused",
  started: new Date().toISOString(),
  remainingSecondsSinceLastStart: remainingSeconds
});

const countdownElement = (timer: Timer) => (
  <I18nProvider i18n={i18n}>
    <Countdown
      timer={timer}
      pauseTimer={() => {}}
      continueTimer={() => {}}
      expireTimer={() => {}}
      addMinuteTimer={() => {}}
      onDelete={() => {}}
    />
  </I18nProvider>
);

const renderCountdown = (timer: Timer) => render(countdownElement(timer));

it("updates the display immediately when a paused timer changes (+1 min), without any tick", () => {
  vi.useFakeTimers();
  const { rerender } = renderCountdown(pausedTimer(60));
  expect(screen.getByText("0:01:00")).toBeTruthy();
  rerender(countdownElement(pausedTimer(120)));
  expect(screen.getByText("0:02:00")).toBeTruthy();
});

it("still ticks every second while running", () => {
  vi.useFakeTimers();
  renderCountdown({
    id: "t1",
    name: "Test timer",
    status: "running",
    started: new Date().toISOString(),
    remainingSecondsSinceLastStart: 60
  });
  expect(screen.getByText("0:01:00")).toBeTruthy();
  act(() => {
    vi.advanceTimersByTime(2000);
  });
  expect(screen.getByText("0:00:58")).toBeTruthy();
});

it("plays the expiry melody once and expires the timer when time runs out", () => {
  vi.useFakeTimers();
  const expireTimer = vi.fn();
  render(
    <I18nProvider i18n={i18n}>
      <Countdown
        timer={{
          id: "t1",
          name: "Test timer",
          status: "running",
          started: new Date().toISOString(),
          remainingSecondsSinceLastStart: 2
        }}
        pauseTimer={() => {}}
        continueTimer={() => {}}
        expireTimer={expireTimer}
        addMinuteTimer={() => {}}
        onDelete={() => {}}
      />
    </I18nProvider>
  );
  act(() => {
    vi.advanceTimersByTime(5000);
  });
  expect(expireTimer).toHaveBeenCalled();
  expect(playExpiryMelody).toHaveBeenCalledTimes(1);
});
