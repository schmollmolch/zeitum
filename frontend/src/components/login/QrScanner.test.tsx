// @vitest-environment jsdom
import React, { act } from "react";
import { it, expect, vi } from "vitest";
import { render } from "@testing-library/react";

const mocks = vi.hoisted(() => {
  const state = {
    stopSettled: false,
    calls: [] as string[],
    clearedRegions: [] as string[],
    successCb: null as ((decoded: string) => void) | null
  };
  return {
    state,
    stop: vi.fn(
      () =>
        new Promise<void>(resolve =>
          setTimeout(() => {
            state.stopSettled = true;
            state.calls.push("stop-resolved");
            resolve();
          }, 0)
        )
    ),
    clear: vi.fn((region: string) => {
      if (!state.stopSettled) {
        throw "Cannot clear while scan is ongoing, close it first.";
      }
      state.calls.push(`clear:${region}`);
      state.clearedRegions.push(region);
    })
  };
});

vi.mock("html5-qrcode", () => ({
  Html5Qrcode: class {
    elementId: string;
    constructor(elementId: string) {
      this.elementId = elementId;
    }
    start(
      _constraints: unknown,
      _config: unknown,
      onSuccess: (decoded: string) => void
    ) {
      mocks.state.successCb = onSuccess;
      return new Promise(() => {});
    }
    stop() {
      mocks.state.calls.push("stop-called");
      return mocks.stop();
    }
    clear() {
      mocks.clear(this.elementId);
    }
  }
}));

import { QrScanner, extractTimerId } from "./QrScanner";

(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;

it("awaits stop before clear on unmount", async () => {
  const { unmount } = render(<QrScanner onScan={() => {}} />);
  await act(async () => {
    unmount();
    await new Promise(r => setTimeout(r, 20));
  });
  expect(mocks.state.calls).toEqual([
    "stop-called",
    "stop-resolved",
    expect.stringMatching(/^clear:/)
  ]);
});

it("reports a scanned timer id only once", async () => {
  const onScan = vi.fn();
  render(<QrScanner onScan={onScan} />);
  await act(async () => {
    mocks.state.successCb?.("https://zeitum.de/t/abc-123");
    mocks.state.successCb?.("https://zeitum.de/t/abc-123");
  });
  expect(onScan).toHaveBeenCalledTimes(1);
  expect(onScan).toHaveBeenCalledWith("abc-123");
});

it("extractTimerId parses timer urls and bare ids", () => {
  expect(extractTimerId("https://zeitum.de/t/abc-123")).toBe("abc-123");
  expect(extractTimerId("https://zeitum.de/t/abc-123/")).toBe("abc-123");
  expect(extractTimerId("abc-123")).toBe("abc-123");
  expect(extractTimerId("https://zeitum.de/other")).toBeNull();
  expect(extractTimerId("not a timer")).toBeNull();
});

it("uses a fresh scanner region per mount so a reopened popup works", async () => {
  const first = render(<QrScanner onScan={() => {}} />);
  const firstRegion = first.container.querySelector("div")!.id;
  expect(firstRegion).toMatch(/^qr-scanner-region-/);
  await act(async () => {
    first.unmount();
    await new Promise(r => setTimeout(r, 20));
  });
  const second = render(<QrScanner onScan={() => {}} />);
  const secondRegion = second.container.querySelector("div")!.id;
  expect(secondRegion).toMatch(/^qr-scanner-region-/);
  expect(secondRegion).not.toBe(firstRegion);
  await act(async () => {
    second.unmount();
    await new Promise(r => setTimeout(r, 20));
  });
  expect(mocks.state.clearedRegions.slice(-2)).toEqual([
    firstRegion,
    secondRegion
  ]);
});
