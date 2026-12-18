import { afterEach, describe, expect, it, vi } from "vitest";
import type { CanvasHostHandle } from "./bridge";
import { discoverStages, runCheck, runCheckMode } from "./check";
import { ctrl } from "./controls";
import { themeTool } from "./tools/index";
import type { StageAppConfig, StageStatus } from "./types";
import { parseStageUrl } from "./url";

const BRIDGE_SYMBOL = Symbol.for("@embra/stage/bridge");

type FrameHook = (url: URL, iframe: HTMLIFrameElement, win: Window) => void;

function createCheckHostWindow(hook: FrameHook): Window {
  const doc = document.implementation.createHTMLDocument("check-host");
  const origCreateElement = doc.createElement.bind(doc);

  doc.createElement = ((tagName: string) => {
    const el = origCreateElement(tagName);
    if (tagName.toLowerCase() === "iframe") {
      const iframe = el as HTMLIFrameElement;
      let currentSrc = "";
      Object.defineProperty(iframe, "src", {
        get: () => currentSrc,
        set: (val: string) => {
          currentSrc = val;
          queueMicrotask(() => {
            hook(new URL(val), iframe, win);
          });
        },
      });
    }
    return el;
  }) as typeof doc.createElement;

  const win = {
    document: doc,
    location: new URL("http://localhost:5173/stage.html?check=1"),
  } as unknown as Window;

  return win;
}

function getChannel(win: Window, frameId: string) {
  const reg = (win as unknown as Record<symbol, Map<string, Record<string, (...args: any[]) => any>>>)[BRIDGE_SYMBOL];
  return reg?.get(frameId);
}

describe("check runner & discovery", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("discovers stages, records duplicate/timeout/error fileErrors, and runs check scenarios accurately", async () => {
    const baseStatus = (overrides: Partial<StageStatus>): StageStatus => ({
      stage: "button",
      scene: "Pass",
      globals: { theme: "dark" },
      viewport: { width: 1024, height: 768 },
      mounted: false,
      controls: {},
      errors: [],
      leakTracking: "active",
      leakCount: 0,
      leaks: [],
      ...overrides,
    });

    const hostWin = createCheckHostWindow((url, iframe, win) => {
      const parsed = parseStageUrl(url.search);
      const ch = parsed.frame ? getChannel(win, parsed.frame) : undefined;
      if (!ch) return;

      if (parsed.discover) {
        if (parsed.stage === "good") {
          ch.onDiscoverResult({
            stages: [
              {
                id: "good",
                file: "./stages/good.stage.ts",
                title: "Good",
                description: "Well-behaved demo component.",
                layout: "padded",
                scenes: [
                  {
                    name: "PassDom",
                    description: "Checks reactive label binding.",
                    controls: { label: ctrl.text("Hi") },
                  },
                  { name: "PassReact", controls: {} },
                  { name: "LeakDom", controls: {} },
                  { name: "ErrorDom", controls: {} },
                  { name: "IncompleteDom", controls: {} },
                  { name: "LoadErrScene", controls: {} },
                  { name: "TimeoutMount", controls: {} },
                  { name: "ThrowMount", controls: {} },
                ],
              },
            ],
            fileErrors: [],
          });
        } else if (parsed.stage === "baddef") {
          ch.onDiscoverResult({
            stages: [],
            fileErrors: [
              {
                file: "./stages/baddef.stage.ts",
                status: "invalid-definition",
                message: "invalid export",
              },
              {
                file: "./stages/baddef-stack.stage.ts",
                status: "invalid-definition",
                message: "invalid export 2",
                stack: "at baddef2",
              },
            ],
          });
        } else if (parsed.stage === "discframeerr") {
          iframe.dispatchEvent(new Event("error"));
        }
        // "disctimeout" intentionally never responds
        return;
      }

      // Scene iframe execution
      if (parsed.scene === "LoadErrScene") {
        const handle: CanvasHostHandle = {
          setControls: async () => baseStatus({}),
          setGlobals: async () => baseStatus({}),
          mount: async () => baseStatus({}),
          unmount: async () => baseStatus({}),
          status: async () => baseStatus({ errors: [{ source: "load", message: "bad scene" }] }),
        };
        void ch.onCanvasReady({}, handle);
        return;
      }

      if (parsed.scene === "TimeoutMount") {
        const handle: CanvasHostHandle = {
          setControls: async () => baseStatus({}),
          setGlobals: async () => baseStatus({}),
          mount: () => new Promise(() => {}),
          unmount: async () => baseStatus({}),
          status: async () => baseStatus({}),
        };
        void ch.onCanvasReady({}, handle);
        return;
      }

      if (parsed.scene === "ThrowMount") {
        const handle: CanvasHostHandle = {
          setControls: async () => baseStatus({}),
          setGlobals: async () => baseStatus({}),
          mount: async () => {
            throw new Error("unexpected mount rejection");
          },
          unmount: async () => baseStatus({}),
          status: async () => baseStatus({}),
        };
        void ch.onCanvasReady({}, handle);
        return;
      }

      const handle: CanvasHostHandle = {
        setControls: async () => baseStatus({}),
        setGlobals: async () => baseStatus({}),
        mount: async () => baseStatus({ mounted: true }),
        unmount: async () => {
          if (parsed.scene === "PassDom") {
            return baseStatus({ leakTracking: "active", leakCount: 0, leaks: [] });
          }
          if (parsed.scene === "PassReact") {
            return baseStatus({ leakTracking: "not-applicable", leakCount: null, leaks: null });
          }
          if (parsed.scene === "LeakDom") {
            return baseStatus({
              leakTracking: "active",
              leakCount: 1,
              leaks: [{ name: "Leaked", kind: "scope", disposed: false, size: 1, children: [] }],
            });
          }
          if (parsed.scene === "ErrorDom") {
            return baseStatus({
              errors: [{ source: "error", message: "runtime boom" }],
              leakTracking: "active",
              leakCount: 0,
              leaks: [],
            });
          }
          return baseStatus({ leakTracking: "inactive", leakCount: null, leaks: null });
        },
        status: async () => baseStatus({}),
      };
      void ch.onCanvasReady({}, handle);
    });

    const dummyLoader = async () => ({ default: {} });
    const options: StageAppConfig = {
      root: "stages",
      timeoutMs: 30,
      viewport: { width: 900, height: 640 },
      stages: {
        "./stages/good.stage.ts": dummyLoader,
        "./stages/baddef.stage.ts": dummyLoader,
        "./stages/discframeerr.stage.ts": dummyLoader,
        "./stages/disctimeout.stage.ts": dummyLoader,
        "./stages/dup.stage.ts": dummyLoader,
        "./stages/dup.stage.tsx": dummyLoader,
      },
      toolbar: { start: [themeTool()] },
    };

    const report = await runCheck(options, { globals: { theme: "dark" }, width: 800, height: 600 }, hostWin);

    expect(report.ok).toBe(false);
    expect(report.fileErrors.map((f) => f.status)).toEqual([
      "invalid-definition",
      "invalid-definition",
      "invalid-definition",
      "load-error",
      "timeout",
    ]);
    expect(report.matched).toBe(8);
    expect(report.executed).toBe(7); // LoadErrScene did not enter mount
    expect(report.passed).toBe(2); // PassDom + PassReact
    expect(report.failed).toBe(5); // LeakDom, ErrorDom, LoadErrScene, TimeoutMount, ThrowMount
    expect(report.incomplete).toBe(1); // IncompleteDom

    expect(report.scenes.find((s) => s.id === "good/PassDom")?.status).toBe("pass");
    expect(report.scenes.find((s) => s.id === "good/PassDom")?.url).toContain("g.theme=dark");
    expect(report.scenes.find((s) => s.id === "good/PassReact")?.status).toBe("pass");
    expect(report.scenes.find((s) => s.id === "good/LeakDom")?.status).toBe("fail");
    expect(report.scenes.find((s) => s.id === "good/ErrorDom")?.status).toBe("fail");
    expect(report.scenes.find((s) => s.id === "good/IncompleteDom")?.status).toBe("incomplete");
    expect(report.scenes.find((s) => s.id === "good/LoadErrScene")?.status).toBe("load-error");
    expect(report.scenes.find((s) => s.id === "good/TimeoutMount")?.status).toBe("timeout");
    expect(report.scenes.find((s) => s.id === "good/ThrowMount")?.status).toBe("fail");

    // Verify zero-match / filtered passing run inherits global viewport
    const passReport = await runCheck(options, { stage: "good", filter: "Pass" }, hostWin);
    expect(passReport.ok).toBe(true);
    expect(passReport.matched).toBe(2);
    expect(passReport.passed).toBe(2);
    expect(passReport.scenes[0].viewport).toEqual({ width: 900, height: 640 });

    const emptyReport = await runCheck(options, { stage: "good", filter: "NoSuchScene" }, hostWin);
    expect(emptyReport.ok).toBe(false);
    expect(emptyReport.matched).toBe(0);

    const listed = await discoverStages(options, "good", undefined, 50, hostWin);
    expect(listed.stages[0].description).toBe("Well-behaved demo component.");
    expect(listed.stages[0].scenes[0].description).toBe("Checks reactive label binding.");
    expect(listed.stages[0].scenes[1].description).toBeUndefined();
  });

  it("writes #stage-report in check mode and handles scene iframe load error", async () => {
    const hostWin = createCheckHostWindow((url, iframe, win) => {
      const parsed = parseStageUrl(url.search);
      const ch = parsed.frame ? getChannel(win, parsed.frame) : undefined;
      if (!ch) return;
      if (parsed.discover) {
        ch.onDiscoverResult({
          stages: [
            {
              id: "s1",
              file: "./s1.stage.ts",
              title: "S1",
              layout: "padded",
              scenes: [{ name: "A", layout: "centered", controls: {} }],
            },
          ],
          fileErrors: [],
        });
      } else {
        iframe.dispatchEvent(new Event("error"));
      }
    });

    const options: StageAppConfig = {
      stages: { "./s1.stage.ts": async () => ({ default: {} }) },
    };

    const existing = hostWin.document.createElement("pre");
    existing.id = "stage-report";
    hostWin.document.body.appendChild(existing);

    const api = await runCheckMode(null, options, {}, hostWin);
    const reportEl = hostWin.document.getElementById("stage-report");
    expect(reportEl?.getAttribute("data-stage-check")).toBe("done");
    const parsedReport = JSON.parse(reportEl?.textContent || "{}");
    expect(parsedReport.ok).toBe(false);
    expect(parsedReport.scenes[0].status).toBe("load-error");

    expect((await api.status()).mounted).toBe(false);
    expect((await api.set(null)).mounted).toBe(false);
    expect((await api.mount()).mounted).toBe(false);
    expect((await api.unmount()).mounted).toBe(false);
    expect((await api.list()).stages).toHaveLength(1);
    expect((await api.check({ filter: "None" })).matched).toBe(0);

    // Also test discoverStages directly with stage filter
    const filteredList = await discoverStages(options, "other", undefined, 50, hostWin);
    expect(filteredList.stages).toEqual([]);
  });
});
