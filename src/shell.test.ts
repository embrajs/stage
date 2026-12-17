import { flush } from "@embra/reactivity";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { CanvasHostHandle } from "./bridge";
import { ctrl } from "./controls";
import { createStage } from "./index";
import { runShellMode } from "./shell";
import type { CreateStageOptions, StageStatus } from "./types";
import { normalizeStageEntries, parseStageUrl } from "./url";

const BRIDGE_SYMBOL = Symbol.for("@embra/stage/bridge");

function createShellWindow(search = "") {
  const doc = document.implementation.createHTMLDocument("shell-test");
  const target = doc.createElement("div");
  doc.body.appendChild(target);
  const replaceState = vi.fn();
  const writeText = vi.fn<(text: string) => Promise<void>>(async () => {});

  const win = {
    document: doc,
    location: new URL(`http://localhost:5173/stage.html${search}`),
    history: { replaceState },
    navigator: { clipboard: { writeText } },
    console: { error: vi.fn() },
    innerWidth: 800,
    innerHeight: 600,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  } as unknown as Window;

  return { win, doc, target, replaceState, writeText };
}

function getBridgeMap(win: Window) {
  return (win as unknown as Record<symbol, Map<string, Record<string, (...args: any[]) => any>>>)[BRIDGE_SYMBOL];
}

describe("shell UI & createStage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("throws and renders fatal error on duplicate normalized stage IDs", () => {
    const { win, target } = createShellWindow();
    const options: CreateStageOptions = {
      target,
      root: "stages",
      timeoutMs: 10,
      stages: {
        "./stages/button.stage.ts": async () => ({ default: {} }),
        "./stages/button.stage.tsx": async () => ({ default: {} }),
      },
    };
    const catalog = normalizeStageEntries(options.stages, options.root);

    expect(() => runShellMode(options, catalog, parseStageUrl(""), win)).toThrow('Duplicate stage ID "button"');
    expect(target.shadowRoot?.querySelector(".fatal-error")?.textContent).toContain("button.stage.ts");
    expect(() => runShellMode({ ...options, target: null }, catalog, parseStageUrl(""), win)).toThrow(
      'Duplicate stage ID "button"',
    );
  });

  it("mounts ShadowRoot UI, reconciles controls across reloads, handles toolbar, resize, diagnostics, and Copy for Agent", async () => {
    const { win, target, replaceState, writeText } = createShellWindow(
      "?stage=button&scene=Playground&env=dark&w=375&h=667&c.label=FromUrl&c.stale=bad",
    );

    const schema = {
      label: ctrl.text("Save"),
      disabled: ctrl.bool(false),
      count: ctrl.number(0, { min: 0, max: 10 }),
      stepped: ctrl.number(2, { min: 0, max: 10, step: 2 }),
      plainNum: ctrl.number(1, { step: 1 }),
      size: ctrl.select(["sm", "md", "lg"] as const, "md"),
    };

    const options: CreateStageOptions = {
      target,
      root: "stages",
      timeoutMs: 10,
      stages: {
        "./stages/button.stage.ts": async () => ({ default: {} }),
        "./stages/primitives/sash.stage.ts": async () => ({ default: {} }),
        "./stages/primitives/grid.stage.ts": async () => ({ default: {} }),
      },
      envs: [
        { id: "unstyled", label: "Unstyled" },
        { id: "dark", label: "Dark" },
      ],
    };

    const api = (await createStage(options, win)) as Awaited<ReturnType<typeof createStage>> & { dispose(): void };
    const shadow = target.shadowRoot;
    if (!shadow) throw new Error("Expected shadowRoot");
    expect(shadow.querySelector("style")?.textContent).toContain(":host");

    const iframe = shadow.querySelector("iframe") as HTMLIFrameElement;
    expect(iframe.getAttribute("src")).toContain("stage=button");
    expect(iframe.getAttribute("src")).toContain("embedded=1");

    // Extract active frameId and simulate Canvas onCanvasReady handshake
    const srcUrl1 = new URL(iframe.getAttribute("src") ?? "");
    const frameId1 = srcUrl1.searchParams.get("frame") ?? "";
    const channel1 = getBridgeMap(win).get(frameId1);
    if (!channel1) throw new Error("Expected channel1");

    let currentStatus: StageStatus = {
      stage: "button",
      scene: "Playground",
      env: "dark",
      viewport: { width: 375, height: 600 },
      mounted: true,
      controls: { label: "FromUrl", disabled: false, count: 0, plainNum: 1, size: "md" },
      errors: [],
      leakTracking: "active",
      leakCount: null,
      leaks: null,
    };

    const handle1: CanvasHostHandle = {
      setControls: vi.fn(async (patch) => {
        currentStatus = {
          ...currentStatus,
          controls:
            patch === null
              ? { label: "Save", disabled: false, count: 0, plainNum: 1, size: "md" }
              : { ...currentStatus.controls, ...patch },
        };
        return currentStatus;
      }),
      mount: vi.fn(async () => {
        currentStatus = { ...currentStatus, mounted: true, leakCount: null, leaks: null };
        return currentStatus;
      }),
      unmount: vi.fn(async () => {
        currentStatus = { ...currentStatus, mounted: false, leakCount: 0, leaks: [] };
        return currentStatus;
      }),
      status: async () => currentStatus,
    };

    const initialControls = await channel1.onCanvasReady(
      {
        title: "UI/Button",
        layout: "centered",
        scenes: [
          { name: "Playground", controls: schema },
          { name: "Disabled", controls: {} },
        ],
        activeScene: "Playground",
        controls: schema,
      },
      handle1,
    );

    // Keeps valid URL override and drops stale key
    expect(initialControls).toEqual({
      label: "FromUrl",
      disabled: false,
      count: 0,
      stepped: 2,
      plainNum: 1,
      size: "md",
    });
    expect(replaceState).toHaveBeenCalled();

    // Update component writeback & status
    channel1.onControlsFromComponent({ disabled: true });
    currentStatus = { ...currentStatus, controls: { ...currentStatus.controls, disabled: true } };
    channel1.onStatusChange(currentStatus);

    // Check inspector controls rendered
    const textInput = shadow.querySelector('input[type="text"]') as HTMLInputElement;
    expect(textInput.value).toBe("FromUrl");
    textInput.value = "Typed";
    textInput.dispatchEvent(new Event("input"));

    const checkbox = shadow.querySelector('input[type="checkbox"]') as HTMLInputElement;
    checkbox.checked = false;
    checkbox.dispatchEvent(new Event("change"));

    const numInputs = shadow.querySelectorAll('input[type="number"]');
    (numInputs[0] as HTMLInputElement).value = "";
    numInputs[0].dispatchEvent(new Event("input"));
    vi.spyOn(numInputs[0] as HTMLInputElement, "value", "get").mockReturnValueOnce("Infinity");
    numInputs[0].dispatchEvent(new Event("input"));
    (numInputs[0] as HTMLInputElement).value = "4";
    numInputs[0].dispatchEvent(new Event("input"));

    const rangeInput = shadow.querySelector('input[type="range"]') as HTMLInputElement;
    rangeInput.value = "6";
    rangeInput.dispatchEvent(new Event("input"));

    const envSelect = shadow.querySelector('select[aria-label="Environment"]') as HTMLSelectElement;
    const backdropSelect = shadow.querySelector('select[aria-label="Canvas backdrop"]') as HTMLSelectElement;
    const ctrlSelect = shadow.querySelector(".controls-grid select") as HTMLSelectElement;
    vi.spyOn(ctrlSelect, "value", "get").mockReturnValueOnce("99");
    ctrlSelect.dispatchEvent(new Event("change"));
    ctrlSelect.value = "2"; // "lg"
    ctrlSelect.dispatchEvent(new Event("change"));

    backdropSelect.value = "dark";
    backdropSelect.dispatchEvent(new Event("change"));
    flush();
    expect(shadow.querySelector(".frame-shell")?.getAttribute("data-backdrop")).toBe("dark");
    backdropSelect.value = "grid";
    backdropSelect.dispatchEvent(new Event("change"));
    flush();
    expect(shadow.querySelector(".frame-shell")?.getAttribute("data-backdrop")).toBe("grid");

    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.setControls).toHaveBeenCalledWith({ label: "Typed" });
    expect(handle1.setControls).toHaveBeenCalledWith({ disabled: false });
    expect(handle1.setControls).toHaveBeenCalledWith({ count: 6 });
    expect(handle1.setControls).toHaveBeenCalledWith({ size: "lg" });

    // Toolbar buttons: Unmount -> Mount, Inspector toggle, Viewport presets, Copy for Agent
    const buttons = Array.from(shadow.querySelectorAll("button"));
    const findBtn = (txt: string) => {
      const btn = buttons.find((b) => b.textContent === txt);
      if (!btn) throw new Error(`Missing button ${txt}`);
      return btn;
    };

    const unmountBtn = shadow.querySelector('button[aria-label="Unmount"]') as HTMLButtonElement;
    await unmountBtn.click();
    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.unmount).toHaveBeenCalledTimes(1);
    expect(shadow.querySelector(".status-dot")?.getAttribute("data-tone")).toBe("pass");

    const mountBtn = shadow.querySelector('button[aria-label="Mount"]') as HTMLButtonElement;
    await mountBtn.click();
    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.mount).toHaveBeenCalledTimes(1);

    // Simulate error & leak diagnostics rendering (with stack/createdAt and without)
    channel1.onStatusChange({
      ...currentStatus,
      mounted: false,
      errors: [
        { source: "error", message: "boom", stack: "Error: boom\n  at foo" },
        { source: "load", message: "plain error" },
      ],
      leakTracking: "active",
      leakCount: 2,
      leaks: [
        { name: "BadScope", kind: "scope", disposed: false, size: 1, createdAt: "at test", children: [] },
        { name: undefined, kind: "scopeSet", disposed: false, size: 1, children: [] },
      ],
    });
    flush();
    expect(shadow.querySelector(".status-dot")?.getAttribute("data-tone")).toBe("fail");
    expect(shadow.querySelectorAll(".diag-error")).toHaveLength(4);
    expect(shadow.querySelector(".status-pill")?.textContent).toContain("2 err");

    // Check remaining status pill variants
    channel1.onStatusChange({
      ...currentStatus,
      mounted: false,
      errors: [],
      leakTracking: "active",
      leakCount: 2,
      leaks: [],
    });
    flush();
    expect(shadow.querySelector(".status-pill")?.textContent).toContain("2 leaks");

    channel1.onStatusChange({
      ...currentStatus,
      mounted: false,
      errors: [],
      leakTracking: "active",
      leakCount: null,
      leaks: null,
    });
    flush();
    expect(shadow.querySelector(".status-pill")?.textContent).toContain("ready");

    channel1.onStatusChange({
      ...currentStatus,
      mounted: false,
      errors: [],
      leakTracking: "not-applicable",
      leakCount: null,
      leaks: null,
    });
    flush();
    expect(shadow.querySelector(".status-pill")?.textContent).toContain("no tracker");

    channel1.onStatusChange({
      ...currentStatus,
      mounted: false,
      errors: [],
      leakTracking: "inactive",
      leakCount: null,
      leaks: null,
    });
    flush();
    expect(shadow.querySelector(".status-pill")?.textContent).toContain("inactive");

    // Copy for Agent (with clipboard rejection + timer restore)
    writeText.mockRejectedValueOnce(new Error("clipboard denied"));
    findBtn("Copy for Agent").click();
    await new Promise((r) => setTimeout(r, 1250));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain("Stage/Scene: button/Playground");
    expect(writeText.mock.calls[0][0]).not.toContain("embedded=1");
    expect(findBtn("Copy for Agent").textContent).toBe("Copy for Agent");

    // Reset button
    findBtn("Reset").click();
    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.setControls).toHaveBeenCalledWith(null);

    // Preset buttons + resize drag handle
    findBtn("768").click();
    flush();
    expect(iframe.style.width).toBe("768px");
    findBtn("Full").click();
    flush();
    expect(iframe.style.width).toBe("100%");

    const resizeHandle = shadow.querySelector(".resize-handle") as HTMLElement;
    resizeHandle.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true, clientX: 500, button: 0 }));
    flush();
    expect(iframe.getAttribute("data-dragging")).toBe("true");
    window.dispatchEvent(new MouseEvent("pointermove", { clientX: 550 }));
    window.dispatchEvent(new MouseEvent("pointerup", { clientX: 550 }));
    flush();
    expect(iframe.getAttribute("data-dragging")).toBe("false");

    // Inspector toggle & Shell theme toggle
    const shellEl = shadow.querySelector(".shell");
    expect(shellEl?.getAttribute("data-shell-theme")).toBe("light");
    const themeBtn = shadow.querySelector('button[aria-label="Toggle shell theme"]') as HTMLButtonElement;
    themeBtn.click();
    flush();
    expect(shellEl?.getAttribute("data-shell-theme")).toBe("dark");
    themeBtn.click();
    flush();
    expect(shellEl?.getAttribute("data-shell-theme")).toBe("light");

    const inspectorBtn = shadow.querySelector('button[aria-label="Toggle inspector"]') as HTMLButtonElement;
    inspectorBtn.click();
    flush();
    expect(shellEl?.getAttribute("data-inspector")).toBe("closed");

    // Sidebar filter (matches stage ID, title, scene, and empty state)
    const filterInput = shadow.querySelector('input[aria-label="Filter stages"]') as HTMLInputElement;
    filterInput.value = "UI/Button";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelectorAll(".tree-stage-btn")).toHaveLength(1);

    filterInput.value = "Disabled";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelectorAll(".tree-stage-btn")).toHaveLength(1);

    filterInput.value = "sash";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelectorAll(".tree-stage-btn")).toHaveLength(1);

    filterInput.value = "nonexistent-xyz";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelector(".tree-empty")?.textContent).toBe("No matching stages");

    filterInput.value = "";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelectorAll(".tree-stage-btn")).toHaveLength(3);

    // Query active status while handle1 is connected (before switching stages/envs)
    expect((await api.status()).stage).toBe("button");

    // Click active scene button (no-op) & other scene button via sidebar
    const sceneBtns = Array.from(shadow.querySelectorAll(".tree-scene-btn")) as HTMLButtonElement[];
    sceneBtns[0].click(); // already Playground -> no-op
    sceneBtns[1].click(); // Disabled
    flush();
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("scene")).toBe("Disabled");

    // Sidebar keeps expanded stages open across switches and toggles manual collapse/expand
    const buttonStageBtn = Array.from(shadow.querySelectorAll(".tree-stage-btn")).find(
      (b) => b.textContent === "Button",
    ) as HTMLButtonElement;
    const sashBtn = Array.from(shadow.querySelectorAll(".tree-stage-btn")).find((b) =>
      b.textContent?.includes("sash"),
    ) as HTMLButtonElement;
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");

    sashBtn.click(); // switch to sash -> UI/Button stays expanded
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");
    expect(shadow.querySelectorAll(".tree-scene-btn")).toHaveLength(2);

    buttonStageBtn.click(); // re-select UI/Button (already open)
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");

    buttonStageBtn.click(); // active with scenes -> collapses
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("false");

    buttonStageBtn.click(); // active & collapsed -> re-expands
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");

    buttonStageBtn.click(); // collapse while active
    flush();
    sashBtn.click(); // switch away
    flush();
    buttonStageBtn.click(); // click collapsed inactive stage -> re-expands & selects it
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("stage")).toBe("button");

    // Switch env -> reloads iframe with new frameId, stale channel1 messages ignored, same env no-op
    envSelect.value = "dark";
    envSelect.dispatchEvent(new Event("change")); // same env no-op
    envSelect.value = "unstyled";
    envSelect.dispatchEvent(new Event("change"));
    flush();
    const frameId2 = new URL(iframe.getAttribute("src") ?? "").searchParams.get("frame") ?? "";
    expect(frameId2).not.toBe(frameId1);
    expect(
      await channel1.onCanvasReady(
        { title: "Stale", layout: "padded", scenes: [], activeScene: null, controls: {} },
        handle1,
      ),
    ).toEqual({});
    channel1.onControlsFromComponent({ label: "Ignored" });
    channel1.onStatusChange({ ...currentStatus, stage: "ignored" });

    // Active frame2 onCanvasReady with activeScene: null and pendingRawUrlControls already cleared
    const channel2 = getBridgeMap(win).get(frameId2);
    await channel2?.onCanvasReady(
      { title: "UI/Button", layout: "padded", scenes: [], activeScene: null, controls: {} },
      handle1,
    );

    // Query active status while handle1 is connected
    expect((await api.status()).stage).toBe("button");

    // Switch stage via sidebar button
    sashBtn.click();
    flush();
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("stage")).toBe("primitives/sash");

    // API methods (including list & check & handle status)
    expect((await api.status()).stage).toBe("primitives/sash");
    await api.set({ label: "ApiSet" });
    await api.unmount();
    await api.mount();
    expect((await api.check({ stage: "none", timeoutMs: 10 })).matched).toBe(0);
    expect((await api.list()).stages).toEqual([]);

    api.dispose();
  });

  it("handles empty catalog gracefully and dispatches check/canvas modes via createStage", async () => {
    const { win, target } = createShellWindow();
    const api = (await createStage({ target, stages: {} }, win)) as Awaited<ReturnType<typeof createStage>> & {
      dispose(): void;
    };
    const shadow = target.shadowRoot;
    expect(shadow?.querySelector("iframe")?.getAttribute("src")).toBe("about:blank");
    expect((await api.status()).stage).toBeNull();
    expect((await api.set(null)).stage).toBeNull();
    expect((await api.set({ a: 1 })).stage).toBeNull();
    expect((await api.mount()).stage).toBeNull();
    expect((await api.unmount()).stage).toBeNull();
    const copyBtn = Array.from(shadow?.querySelectorAll("button") ?? []).find(
      (b) => b.textContent === "Copy for Agent",
    );
    copyBtn?.click();
    api.dispose();

    // Copy without navigator.clipboard available
    const winNoClip = createShellWindow();
    (winNoClip.win as unknown as { navigator: unknown }).navigator = {};
    const noClipApi = (await createStage({ target: winNoClip.target, stages: {} }, winNoClip.win)) as Awaited<
      ReturnType<typeof createStage>
    > & { dispose(): void };
    const copyBtn2 = Array.from(winNoClip.target.shadowRoot?.querySelectorAll("button") ?? []).find(
      (b) => b.textContent === "Copy for Agent",
    );
    copyBtn2?.click();
    noClipApi.dispose();

    // Check mode via createStage (with and without filter)
    const checkWin = createShellWindow("?check=1");
    const checkApi = await createStage({ target: checkWin.target, stages: {} }, checkWin.win);
    expect(checkWin.doc.getElementById("stage-report")?.getAttribute("data-stage-check")).toBe("done");
    expect((await checkApi.list()).stages).toEqual([]);

    const checkWin2 = createShellWindow("?check=1&filter=Missing");
    await createStage({ target: checkWin2.target, stages: {} }, checkWin2.win);

    // Canvas mode via createStage (with envs and without envs)
    const canvasWin = createShellWindow("?canvas=1");
    const canvasApi = await createStage(
      { target: canvasWin.target, stages: {}, envs: [{ id: "light", label: "Light" }] },
      canvasWin.win,
    );
    expect((await canvasApi.status()).errors[0].message).toContain("No stages available");
    expect((await canvasApi.list()).stages).toEqual([]);
    expect((await canvasApi.check({ filter: "None" })).matched).toBe(0);

    const canvasWin2 = createShellWindow("?canvas=1");
    const canvasApi2 = await createStage({ target: canvasWin2.target, stages: {} }, canvasWin2.win);
    expect((await canvasApi2.list()).stages).toEqual([]);

    // Default currentWindow = window fallback via createStage (and reuse existing shadowRoot)
    const defaultTarget = document.createElement("div");
    const defaultApi = (await createStage({ target: defaultTarget, stages: {} })) as Awaited<
      ReturnType<typeof createStage>
    > & { dispose(): void };
    defaultApi.dispose();
    const defaultApi2 = (await createStage({ target: defaultTarget, stages: {} })) as Awaited<
      ReturnType<typeof createStage>
    > & { dispose(): void };
    defaultApi2.dispose();
    const headlessApi = (await createStage({ target: null, stages: {} }, createShellWindow().win)) as Awaited<
      ReturnType<typeof createStage>
    > & { dispose(): void };
    headlessApi.dispose();
  });

  it("supports static manifest, background discovery merge, nested title folders, and dispose cancellation", async () => {
    // 1. Complete manifest skips background discovery and builds nested case-merged folders
    const full = createShellWindow();
    const fullApi = (await createStage(
      {
        target: full.target,
        root: "stages",
        timeoutMs: 20,
        stages: {
          "./stages/primitives/sash.stage.ts": async () => ({ default: {} }),
          "./stages/primitives/grid.stage.ts": async () => ({ default: {} }),
          "./stages/atoms/icon.stage.ts": async () => ({ default: {} }),
        },
        manifest: {
          "primitives/sash": { title: "Primitives/Sash", scenes: ["Overview"] },
          "primitives/grid": { title: "Primitives/Grid", scenes: ["Overview"] },
          "atoms/icon": { title: "Design/Atoms/Icon", scenes: ["Overview"] },
        },
      },
      full.win,
    )) as Awaited<ReturnType<typeof createStage>> & { dispose(): void };

    const fullShadow = full.target.shadowRoot;
    if (!fullShadow) throw new Error("Expected full shadowRoot");
    const folderSummaries = Array.from(fullShadow.querySelectorAll(".tree-folder > summary")).map((s) => s.textContent);
    expect(folderSummaries).toEqual(["Design", "Atoms", "Primitives"]);
    const stageLabels = Array.from(fullShadow.querySelectorAll(".tree-stage-btn")).map((b) => b.textContent);
    expect(stageLabels).toEqual(["Icon", "Grid", "Sash"]);
    expect(full.doc.querySelectorAll('iframe[data-stage-runner="true"]')).toHaveLength(0);
    fullApi.dispose();

    // 2. Partial manifest: scenes-only upgrades folder casing when explicit title merges, and skips liveLoadedStages
    const bg = createShellWindow();
    const bgApi = (await createStage(
      {
        target: bg.target,
        root: "stages",
        timeoutMs: 50,
        stages: {
          "./stages/button.stage.ts": async () => ({ default: {} }),
          "./stages/primitives/alpha.stage.ts": async () => ({ default: {} }),
          "./stages/primitives/sash.stage.ts": async () => ({ default: {} }),
        },
        manifest: {
          button: { title: "Components/Button" },
          "primitives/alpha": { scenes: ["Overview"] },
        },
      },
      bg.win,
    )) as Awaited<ReturnType<typeof createStage>> & { dispose(): void };

    const bgShadow = bg.target.shadowRoot;
    if (!bgShadow) throw new Error("Expected bg shadowRoot");
    const mainIframe = bgShadow.querySelector("iframe.canvas-frame") as HTMLIFrameElement;
    const mainFrameId = new URL(mainIframe.getAttribute("src") ?? "").searchParams.get("frame") ?? "";
    const noopHandle: CanvasHostHandle = {
      setControls: async () => ({
        stage: "button",
        scene: "Live",
        env: null,
        viewport: { width: 800, height: 600 },
        mounted: true,
        controls: {},
        errors: [],
        leakTracking: "active",
        leakCount: null,
        leaks: null,
      }),
      mount: async () => noopHandle.setControls(null),
      unmount: async () => noopHandle.setControls(null),
      status: async () => noopHandle.setControls(null),
    };
    await getBridgeMap(bg.win)
      .get(mainFrameId)
      ?.onCanvasReady(
        {
          title: "Components/LiveButton",
          layout: "centered",
          scenes: [{ name: "Live", controls: {} }],
          activeScene: "Live",
          controls: {},
        },
        noopHandle,
      );

    // Fulfill all sequential discovery runner iframes
    for (const [id, title] of [
      ["button", "Components/StaleButton"],
      ["primitives/alpha", ""],
      ["primitives/sash", "Primitives/Sash"],
    ] as const) {
      await vi.waitFor(() => {
        const runners = bg.doc.querySelectorAll('iframe[data-stage-runner="true"]');
        expect(runners.length).toBe(1);
      });
      const runner = bg.doc.querySelector('iframe[data-stage-runner="true"]') as HTMLIFrameElement;
      const runnerFrameId = new URL(runner.getAttribute("src") ?? "").searchParams.get("frame") ?? "";
      getBridgeMap(bg.win)
        .get(runnerFrameId)
        ?.onDiscoverResult({
          stages: [
            {
              id,
              file: `./stages/${id}.stage.ts`,
              title,
              layout: "centered",
              scenes: [{ name: "Overview", controls: {} }],
            },
          ],
          fileErrors: [],
        });
    }

    await vi.waitFor(() => {
      const labels = Array.from(bgShadow.querySelectorAll(".tree-stage-btn")).map((b) => b.textContent);
      expect(labels).toEqual(["LiveButton", "alpha", "Sash"]);
      expect(Array.from(bgShadow.querySelectorAll(".tree-folder > summary")).map((s) => s.textContent)).toEqual([
        "Components",
        "Primitives",
      ]);
    });
    bgApi.dispose();

    // 3. Disposing before background discovery finishes ignores late results
    const cancelled = createShellWindow();
    const cancelledApi = (await createStage(
      {
        target: cancelled.target,
        root: "stages",
        timeoutMs: 20,
        stages: {
          "./stages/button.stage.ts": async () => ({ default: {} }),
        },
      },
      cancelled.win,
    )) as Awaited<ReturnType<typeof createStage>> & { dispose(): void };
    const cancelledRunner = cancelled.doc.querySelector('iframe[data-stage-runner="true"]') as HTMLIFrameElement;
    const cancelledFrameId = new URL(cancelledRunner.getAttribute("src") ?? "").searchParams.get("frame") ?? "";
    cancelledApi.dispose();
    getBridgeMap(cancelled.win)
      .get(cancelledFrameId)
      ?.onDiscoverResult({
        stages: [
          {
            id: "button",
            file: "./stages/button.stage.ts",
            title: "Components/Ignored",
            layout: "centered",
            scenes: [{ name: "Overview", controls: {} }],
          },
        ],
        fileErrors: [],
      });
    await new Promise((r) => setTimeout(r, 30));
  });
});
