// @vitest-environment jsdom
import React, { act } from "react";
import { it, expect, vi, afterEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { KidAnimation, SCENES } from "./KidAnimation";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => {
  vi.useRealTimers();
});

it("offers at least 10 different scenes", () => {
  expect(SCENES.length).toBeGreaterThanOrEqual(10);
  expect(new Set(SCENES).size).toBe(SCENES.length);
});

it("animates while running and switches to a different scene every 20s", () => {
  vi.useFakeTimers();
  render(<KidAnimation status="running" />);
  const el = screen.getByTestId("kid-animation");
  expect(el.className).toBe("kid-animation");
  expect(el.getAttribute("data-status")).toBe("running");
  const first = el.getAttribute("data-scene");
  act(() => {
    vi.advanceTimersByTime(20000);
  });
  const second = el.getAttribute("data-scene");
  expect(SCENES).toContain(second);
  expect(second).not.toBe(first);
  act(() => {
    vi.advanceTimersByTime(20000);
  });
  expect(el.getAttribute("data-scene")).not.toBe(second);
});

it("switches scene on click and stops the automatic rotation", () => {
  vi.useFakeTimers();
  render(<KidAnimation status="running" />);
  const el = screen.getByTestId("kid-animation");
  const first = el.getAttribute("data-scene");
  act(() => {
    fireEvent.click(el);
  });
  const afterClick = el.getAttribute("data-scene");
  expect(SCENES).toContain(afterClick);
  expect(afterClick).not.toBe(first);
  act(() => {
    vi.advanceTimersByTime(120000);
  });
  expect(el.getAttribute("data-scene")).toBe(afterClick);
});

it("does not switch scenes while not running", () => {
  vi.useFakeTimers();
  render(<KidAnimation status="paused" />);
  const el = screen.getByTestId("kid-animation");
  expect(el.className).toContain("paused");
  const first = el.getAttribute("data-scene");
  act(() => {
    vi.advanceTimersByTime(60000);
  });
  expect(el.getAttribute("data-scene")).toBe(first);
});

it("stops and turns red when expired", () => {
  const { container } = render(<KidAnimation status="expired" />);
  const el = screen.getByTestId("kid-animation");
  expect(el.className).toContain("expired");
  expect(container.querySelector(".expired-tint")).toBeTruthy();
});
