import { it, expect } from "vitest";
import { getCountdownColor, LOW_TIME_SECONDS } from "./Countdown";

it("is yellow at the 10 minute mark", () => {
  expect(getCountdownColor(LOW_TIME_SECONDS)).toBe("hsl(60 100% 40%)");
});

it("gradually turns redder below 10 minutes and is red when run off", () => {
  expect(getCountdownColor(LOW_TIME_SECONDS / 2)).toBe("hsl(30 100% 40%)");
  expect(getCountdownColor(0)).toBe("hsl(0 100% 40%)");
  expect(getCountdownColor(-5)).toBe("hsl(0 100% 40%)");
});
