import type { LeakSnapshot } from "embra/debug";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  cloneLeakSnapshots,
  createErrorCollector,
  nextAnimationFrame,
  probeLeakTracking,
  settle,
  toStageError,
  yieldMacrotask,
} from "./diagnostics";

describe("diagnostics", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("converts unknown values to StageError", () => {
    const err = new Error("boom");
    expect(toStageError("error", err)).toMatchObject({ source: "error", message: "boom" });
    const emptyErr = new Error("");
    emptyErr.name = "CustomErr";
    emptyErr.stack = "";
    expect(toStageError("error", emptyErr)).toEqual({ source: "error", message: "CustomErr" });
    const namelessErr = new Error("");
    namelessErr.name = "";
    namelessErr.stack = "";
    expect(toStageError("error", namelessErr)).toEqual({ source: "error", message: "Error" });

    expect(toStageError("load", "str")).toEqual({ source: "load", message: "str" });
    expect(toStageError("load", { a: 1 })).toEqual({ source: "load", message: '{"a":1}' });
    expect(toStageError("load", undefined)).toEqual({ source: "load", message: "undefined" });

    const circular: Record<string, unknown> = {};
    circular.self = circular;
    expect(toStageError("load", circular).message).toBe("[object Object]");
  });

  it("captures and deduplicates window errors, resource failures, unhandled rejections, and console.error", () => {
    const origConsoleError = vi.fn();
    const listeners = new Map<string, Set<EventListener>>();
    const fakeWin = {
      console: { error: origConsoleError },
      addEventListener(type: string, fn: EventListener) {
        let set = listeners.get(type);
        if (!set) {
          set = new Set();
          listeners.set(type, set);
        }
        set.add(fn);
      },
      removeEventListener(type: string, fn: EventListener) {
        listeners.get(type)?.delete(fn);
      },
    } as unknown as Window & { console: { error: typeof origConsoleError } };

    const onNew = vi.fn();
    const collector = createErrorCollector(fakeWin, onNew);

    const sharedErr = new Error("shared crash");
    // Runtime ErrorEvent
    for (const fn of listeners.get("error") ?? []) {
      fn({ error: sharedErr, message: "shared crash" } as unknown as Event);
      // Duplicate same Error object via error event & console.error
      fn({ error: sharedErr, message: "shared crash" } as unknown as Event);
    }
    fakeWin.console.error("prefix", sharedErr);
    // Duplicate string message is merged; different stack Error is kept distinct
    fakeWin.console.error("dup msg");
    fakeWin.console.error("dup msg");
    const dupErr = new Error("unique console");
    fakeWin.console.error(dupErr);
    fakeWin.console.error("plain", { k: 1 });
    fakeWin.console.error();
    expect(origConsoleError).toHaveBeenCalledTimes(6);

    // Resource load errors & non-element targets
    for (const fn of listeners.get("error") ?? []) {
      fn({ target: { tagName: "IMG", src: "http://x/a.png" } } as unknown as Event);
      fn({ target: { tagName: "LINK", href: "http://x/a.css" } } as unknown as Event);
      fn({ target: { tagName: "SCRIPT" } } as unknown as Event);
      fn({ target: {} } as unknown as Event);
      fn({ message: "Script error." } as unknown as Event);
      fn({} as unknown as Event);
    }

    // Unhandled rejection
    for (const fn of listeners.get("unhandledrejection") ?? []) {
      fn({ reason: "async fail" } as unknown as Event);
    }

    const collected = collector.getErrors();
    expect(collected.map((e) => e.message)).toContain("shared crash");
    expect(collected.map((e) => e.message)).toContain("Failed to load <img>: http://x/a.png");
    expect(collected.map((e) => e.message)).toContain("Failed to load <link>: http://x/a.css");
    expect(collected.map((e) => e.message)).toContain("Failed to load <script>");
    expect(collected.map((e) => e.message)).toContain("Script error.");
    expect(collected.map((e) => e.message)).toContain("Uncaught error");
    expect(collected.map((e) => e.message)).toContain("async fail");
    expect(collected.filter((e) => e.message === "shared crash")).toHaveLength(1);
    expect(collected.filter((e) => e.message === "dup msg")).toHaveLength(1);
    expect(onNew).toHaveBeenCalledTimes(collected.length);

    collector.clear();
    expect(collector.getErrors()).toEqual([]);

    collector.dispose();
    // Double dispose and post-dispose calls are safe no-ops
    collector.dispose();
    expect(fakeWin.console.error).toBe(origConsoleError);
  });

  it("ignores events received after dispose and falls back cleanly on defaults", () => {
    const fakeWin = {
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as Window;
    const collector = createErrorCollector(fakeWin);
    const errorListener = (fakeWin.addEventListener as ReturnType<typeof vi.fn>).mock.calls[0][1] as EventListener;
    collector.dispose();
    errorListener({ message: "late" } as unknown as Event);
    expect(collector.getErrors()).toEqual([]);

    const defaultCollector = createErrorCollector();
    defaultCollector.dispose();
  });

  it("reports inactive when leak tracker is inactive or returns 0 size", async () => {
    vi.resetModules();
    vi.doMock("embra/debug", () => ({
      trackLeaks: () => ({
        active: false,
        size: 0,
        leaks: () => [],
        format: () => "",
        stop() {},
      }),
    }));
    const modInactive = await import("./diagnostics");
    expect(modInactive.probeLeakTracking({ scopeLeaks: true })).toBe("inactive");
    vi.doUnmock("embra/debug");

    vi.resetModules();
    vi.doMock("embra/debug", () => ({
      trackLeaks: () => ({
        active: true,
        size: 0,
        leaks: () => [],
        format: () => "",
        stop() {},
      }),
    }));
    const modZero = await import("./diagnostics");
    expect(modZero.probeLeakTracking({ scopeLeaks: true })).toBe("inactive");
    vi.doUnmock("embra/debug");
  });

  it("probes leak tracking capability and clones scope and effect snapshots", () => {
    expect(probeLeakTracking()).toBe("not-applicable");
    expect(probeLeakTracking({ scopeLeaks: false })).toBe("not-applicable");
    // In Vitest (node_modules/embra exports development condition)
    const status = probeLeakTracking({ scopeLeaks: true });
    expect(["active", "inactive"]).toContain(status);

    const raw: LeakSnapshot[] = [
      {
        name: "Root",
        kind: "scope",
        disposed: false,
        size: 1,
        createdAt: "at test",
        children: [
          {
            name: undefined,
            kind: "scopeSet",
            disposed: false,
            size: 0,
            disposedAt: "later",
            children: [],
          },
        ],
      },
      {
        name: "orphanEffect",
        kind: "watch",
        disposed: false,
        createdAt: "at watch",
      },
      {
        name: undefined,
        kind: "subscribe",
        disposed: true,
        disposedAt: "at sub",
      },
    ];
    const cloned = cloneLeakSnapshots(raw);
    expect(cloned).toEqual(raw);
    expect(cloned[0]).not.toBe(raw[0]);
    expect(cloned[1]).not.toBe(raw[1]);
  });

  it("settles across frames, flushes, and macrotask (including rAF fallback)", async () => {
    const flushFn = vi.fn();
    await settle(flushFn);
    expect(flushFn).toHaveBeenCalledTimes(2);

    vi.stubGlobal("requestAnimationFrame", undefined);
    await nextAnimationFrame();
    await yieldMacrotask();
  });
});
