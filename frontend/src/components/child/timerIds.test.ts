import { it, expect } from "vitest";
import { appendTimerId, parseTimerIds } from "./timerIds";

it("parses a single id", () => {
  expect(parseTimerIds("abc-123")).toEqual(["abc-123"]);
});

it("parses a comma-separated list and dedupes", () => {
  expect(parseTimerIds("a,b,a")).toEqual(["a", "b"]);
  expect(parseTimerIds("a, b ,,c")).toEqual(["a", "b", "c"]);
});

it("handles empty input", () => {
  expect(parseTimerIds(undefined)).toEqual([]);
  expect(parseTimerIds("")).toEqual([]);
});

it("appends a new id to the current url state", () => {
  expect(appendTimerId("a", "b")).toBe("a,b");
  expect(appendTimerId(undefined, "b")).toBe("b");
});

it("does not append a duplicate id", () => {
  expect(appendTimerId("a,b", "a")).toBe("a,b");
});
