import { flush } from "embra";
import { el } from "embra/dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CanvasHostHandle } from "./bridge";
import { ctrl } from "./controls";
import { defineTool } from "./globals";
import { createStageApp } from "./index";
import { STAGE_MANIFEST_EVENT, STAGE_MANIFEST_SYMBOL, type StageManifestMap } from "./manifest";
import { runShellMode } from "./shell";
import { backgroundTool, dirTool, themeTool, viewportTool } from "./tools/index";
import type { StageAppConfig, StageGlobalApi, StageStatus } from "./types";
import { normalizeStageEntries, parseStageUrl } from "./url";

const BRIDGE_SYMBOL = Symbol.for("@embra/stage/bridge");

function createMockStorage(initial?: Record<string, string>) {
  const map = new Map<string, string>(Object.entries(initial ?? {}));
  return {
    getItem: vi.fn((k: string) => map.get(k) ?? null),
    setItem: vi.fn((k: string, v: string) => {
      map.set(k, v);
    }),
    map,
  };
}

function createMockMatchMedia(initialMatches = false) {
  let matches = initialMatches;
  const listeners = new Set<(e: { matches: boolean }) => void>();
  const mql = {
    get matches() {
      return matches;
    },
    addEventListener(_type: string, fn: (e: { matches: boolean }) => void) {
      listeners.add(fn);
    },
    removeEventListener(_type: string, fn: (e: { matches: boolean }) => void) {
      listeners.delete(fn);
    },
    trigger(next: boolean) {
      matches = next;
      for (const fn of listeners) {
        fn({ matches: next });
      }
    },
  };
  return { matchMedia: vi.fn(() => mql), mql };
}

function createShellWindow(
  search = "",
  opts?: {
    storage?: ReturnType<typeof createMockStorage> | Storage;
    prefersDark?: boolean;
    manifest?: StageManifestMap;
  },
) {
  const doc = document.implementation.createHTMLDocument("shell-test");
  const target = doc.createElement("div");
  doc.body.appendChild(target);
  const replaceState = vi.fn();
  const writeText = vi.fn<(text: string) => Promise<void>>(async () => {});
  const storage = opts?.storage ?? createMockStorage();
  const media = createMockMatchMedia(opts?.prefersDark ?? false);
  const listeners = new Map<string, Set<EventListener>>();

  const win = {
    document: doc,
    location: new URL(`http://localhost:5173/stage.html${search}`),
    history: { replaceState },
    navigator: { clipboard: { writeText } },
    localStorage: storage,
    matchMedia: media.matchMedia,
    console: { error: vi.fn() },
    innerWidth: 800,
    innerHeight: 600,
    addEventListener: vi.fn((type: string, fn: EventListener) => {
      let set = listeners.get(type);
      if (!set) {
        set = new Set();
        listeners.set(type, set);
      }
      set.add(fn);
    }),
    removeEventListener: vi.fn((type: string, fn: EventListener) => {
      listeners.get(type)?.delete(fn);
    }),
    dispatchEvent(event: Event) {
      for (const fn of listeners.get(event.type) ?? []) {
        fn(event);
      }
      return true;
    },
  } as unknown as Window;

  if (opts?.manifest) {
    (win as unknown as Record<symbol, StageManifestMap>)[STAGE_MANIFEST_SYMBOL] = opts.manifest;
  }

  return { win, doc, target, replaceState, writeText, storage, mql: media.mql };
}

function getBridgeMap(win: Window) {
  return (win as unknown as Record<symbol, Map<string, Record<string, (...args: any[]) => any>>>)[BRIDGE_SYMBOL];
}

function queryOrderedTree<T extends Element = HTMLElement>(root: ParentNode, selector: string): T[] {
  return Array.from(root.querySelectorAll<HTMLElement>('[role="treeitem"]'))
    .sort((a, b) => Number(a.getAttribute("data-index")) - Number(b.getAttribute("data-index")))
    .flatMap((row) => Array.from(row.querySelectorAll<T>(selector)));
}

describe("shell UI & createStageApp", () => {
  let roCallbacks: ResizeObserverCallback[] = [];
  let roEntries: { cb: ResizeObserverCallback; targets: Set<Element> }[] = [];

  const triggerResize = (el: Element, width: number, height: number) => {
    const entry = {
      target: el,
      contentRect: { width, height },
    } as unknown as ResizeObserverEntry;
    for (const rec of roEntries) {
      if (rec.targets.has(el)) {
        rec.cb([entry], {} as ResizeObserver);
      }
    }
  };

  beforeEach(() => {
    roCallbacks = [];
    roEntries = [];
    vi.stubGlobal(
      "ResizeObserver",
      class {
        readonly targets = new Set<Element>();
        constructor(cb: ResizeObserverCallback) {
          roCallbacks.push(cb);
          roEntries.push({ cb, targets: this.targets });
        }
        observe(target: Element) {
          this.targets.add(target);
        }
        unobserve(target: Element) {
          this.targets.delete(target);
        }
        disconnect() {
          this.targets.clear();
        }
      },
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("throws and renders fatal error on duplicate normalized stage IDs", () => {
    const { win, target } = createShellWindow();
    const config: StageAppConfig = {
      root: "stages",
      timeoutMs: 10,
      stages: {
        "./stages/button.stage.ts": async () => ({ default: {} }),
        "./stages/button.stage.tsx": async () => ({ default: {} }),
      },
    };
    const catalog = normalizeStageEntries(config.stages, config.root);

    expect(() => runShellMode(target, config, catalog, parseStageUrl(""), win)).toThrow('Duplicate stage ID "button"');
    expect(target.shadowRoot?.querySelector(".fatal-error")?.textContent).toContain("button.stage.ts");
    expect(() => runShellMode(null, config, catalog, parseStageUrl(""), win)).toThrow('Duplicate stage ID "button"');
  });

  it("mounts ShadowRoot UI, reconciles controls & globals, handles toolbar slots, sidebar footer, resize, diagnostics, and Copy for Agent", async () => {
    const { win, target, replaceState, writeText, mql } = createShellWindow(
      "?stage=button&scene=Playground&g.theme=dark&g.bg=grid&w=375&h=667&c.label=FromUrl&c.stale=bad",
      {
        manifest: {
          "primitives/sash": { title: "Primitives/Sash", scenes: ["Overview"] },
          "primitives/grid": { title: "Primitives/Grid", scenes: [] },
        },
      },
    );

    const schema = {
      label: ctrl.text("Save"),
      disabled: ctrl.bool(false),
      count: ctrl.number(0, { min: 0, max: 10 }),
      stepped: ctrl.number(2, { min: 0, max: 10, step: 2 }),
      plainNum: ctrl.number(1, { step: 1 }),
      size: ctrl.select(["sm", "md", "lg"] as const, "md"),
    };

    const toolCtxBox: {
      current: {
        reset(): void;
        getGlobal(id: string): unknown;
        setGlobal(id: string, val: unknown): void;
        setViewport(width: number | null, height?: number | null): void;
      } | null;
    } = { current: null };

    const customEndAction = defineTool({
      id: "custom-end",
      render: (ctx) => {
        toolCtxBox.current = ctx;
        return el("button", { type: "button", className: "btn", attrs: { "data-custom-end": "true" } }, "Ping");
      },
    });
    const emptyTool = defineTool({ id: "empty", render: () => null });

    const loadThemeCss = vi.fn(async () => {});
    const config: StageAppConfig = {
      root: "stages",
      timeoutMs: 10,
      stages: {
        "./stages/button.stage.ts": async () => ({ default: {} }),
        "./stages/primitives/sash.stage.ts": async () => ({ default: {} }),
        "./stages/primitives/grid.stage.ts": async () => ({ default: {} }),
      },
      toolbar: {
        start: [
          [
            themeTool([
              { id: "light", label: "Light", load: loadThemeCss },
              { id: "dark", label: "Dark", load: loadThemeCss },
              { id: "unstyled", label: "Unstyled" },
            ]),
            backgroundTool([
              { id: "default", label: "Default" },
              { id: "grid", label: "Grid", grid: true },
            ]),
          ],
          [emptyTool],
          [dirTool()],
        ],
        center: [viewportTool()],
        end: [customEndAction],
      },
    };

    const app = createStageApp(config);
    expect(app.config).toBe(config);
    const api = (await app.mount(target, win)) as StageGlobalApi & { dispose(): void };
    const shadow = target.shadowRoot;
    if (!shadow) throw new Error("Expected shadowRoot");
    expect(shadow.querySelector("style")?.textContent).toContain(":host");
    expect(shadow.querySelector("style")?.textContent).toContain(".i-lucide-sun");
    expect(shadow.querySelector("style")?.textContent).toContain(".i-lucide-search");
    expect(shadow.querySelector('[data-custom-end="true"]')?.textContent).toBe("Ping");

    const iframe = shadow.querySelector("iframe") as HTMLIFrameElement;
    expect(iframe.getAttribute("src")).toContain("stage=button");
    expect(iframe.getAttribute("src")).toContain("embedded=1");
    expect(iframe.getAttribute("src")).toContain("g.theme=dark");
    expect(iframe.getAttribute("src")).toContain("g.bg=grid");

    // Extract active frameId and simulate Canvas onCanvasReady handshake
    const srcUrl1 = new URL(iframe.getAttribute("src") ?? "");
    const frameId1 = srcUrl1.searchParams.get("frame") ?? "";
    const channel1 = getBridgeMap(win).get(frameId1);
    if (!channel1) throw new Error("Expected channel1");

    let currentStatus: StageStatus = {
      stage: "button",
      scene: "Playground",
      globals: { theme: "dark", bg: "grid", dir: "ltr" },
      viewport: { width: 375, height: 600 },
      mounted: true,
      controls: { label: "FromUrl", disabled: false, count: 0, plainNum: 1, size: "md" },
      errors: [],
      leakTracking: "active",
      leakCount: null,
      leaks: null,
    };

    const pendingGlobalsBox: { resolve: ((st: StageStatus) => void) | null } = { resolve: null };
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
      setGlobals: vi.fn(async (values) => {
        if (values.dir === "rtl") {
          return new Promise<StageStatus>((res) => {
            pendingGlobalsBox.resolve = res;
          });
        }
        currentStatus = { ...currentStatus, globals: { ...values } };
        return currentStatus;
      }),
      setColorScheme: vi.fn(),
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

    const readyResult = await channel1.onCanvasReady(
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

    // Keeps valid URL overrides and drops stale key
    expect(readyResult.controls).toEqual({
      label: "FromUrl",
      disabled: false,
      count: 0,
      stepped: 2,
      plainNum: 1,
      size: "md",
    });
    expect(readyResult.globals).toEqual({ theme: "dark", bg: "grid", dir: "ltr" });
    expect(win.document.title).toBe("Button / Playground · shell-test");
    expect(replaceState).toHaveBeenCalled();

    // Live themeTool switch (dark -> light with shared load) pushes setGlobals WITHOUT reloading iframe and does NOT change Shell theme
    const shellEl = shadow.querySelector(".shell");
    expect(shellEl?.getAttribute("data-shell-theme")).toBe("light");
    const themeSelect = shadow.querySelector('select[aria-label="Theme"]') as HTMLSelectElement;
    themeSelect.value = "light";
    themeSelect.dispatchEvent(new Event("change"));
    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.setGlobals).toHaveBeenCalledWith({ theme: "light", bg: "grid", dir: "ltr" });
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("frame")).toBe(frameId1);
    expect(shellEl?.getAttribute("data-shell-theme")).toBe("light");

    // Background grid toggle updates bg live
    const bgBtn = shadow.querySelector('button[aria-label="Background"]') as HTMLButtonElement;
    bgBtn.click();
    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.setGlobals).toHaveBeenCalledWith({ theme: "light", bg: "default", dir: "ltr" });

    // ToolShellContext helpers (getGlobal, setGlobal edge cases, reset)
    expect(toolCtxBox.current?.getGlobal("theme")).toBe("light");
    toolCtxBox.current?.setGlobal("unknown", "x");
    toolCtxBox.current?.setGlobal("theme", "invalid");
    toolCtxBox.current?.setGlobal("theme", "light"); // same value no-op
    toolCtxBox.current?.reset(); // stateless tool no-op
    toolCtxBox.current?.setGlobal("theme", "dark");
    await new Promise((r) => setTimeout(r, 10));
    expect(toolCtxBox.current?.getGlobal("theme")).toBe("dark");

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

    const ctrlSelect = shadow.querySelector(".controls-grid select") as HTMLSelectElement;
    vi.spyOn(ctrlSelect, "value", "get").mockReturnValueOnce("99");
    ctrlSelect.dispatchEvent(new Event("change"));
    ctrlSelect.value = "2"; // "lg"
    ctrlSelect.dispatchEvent(new Event("change"));

    // Sidebar brand header & footer: fixed @embra/stage credit + Settings popover with Shell theme
    expect(shadow.querySelector(".brand-title")?.textContent).toBe("Embra Stages");
    expect(shadow.querySelector(".brand-mark svg")).not.toBeNull();
    const stageCredit = shadow.querySelector(".sidebar-footer a.stage-credit") as HTMLAnchorElement | null;
    expect(stageCredit?.textContent).toContain("embrajs/stage");
    expect(stageCredit?.getAttribute("href")).toBe("https://github.com/embrajs/stage");
    expect(shadow.querySelector('select[aria-label="Canvas backdrop"]')).toBeNull();

    const settingsBtn = shadow.querySelector('button[aria-label="Settings"]') as HTMLButtonElement;
    const settingsMenu = shadow.querySelector(".sidebar-settings-menu") as HTMLElement;
    expect(settingsBtn.getAttribute("aria-expanded")).toBe("false");
    settingsBtn.click();
    flush();
    expect(settingsBtn.getAttribute("aria-expanded")).toBe("true");
    expect(settingsMenu.hasAttribute("data-open")).toBe(true);
    settingsBtn.click();
    flush();
    expect(settingsBtn.getAttribute("aria-expanded")).toBe("false");

    // Native popover API branch & toggle event sync (with live defaultView)
    const togglePopoverSpy = vi.fn();
    (settingsMenu as HTMLElement & { togglePopover?: () => void }).togglePopover = togglePopoverSpy;
    vi.spyOn(settingsBtn.ownerDocument, "defaultView", "get").mockReturnValueOnce(window);
    settingsBtn.click();
    expect(togglePopoverSpy).toHaveBeenCalledTimes(1);
    const openEvt = new Event("toggle");
    Object.defineProperty(openEvt, "newState", { value: "open" });
    settingsMenu.dispatchEvent(openEvt);
    flush();
    expect(settingsBtn.getAttribute("aria-expanded")).toBe("true");
    const closeEvt = new Event("toggle");
    Object.defineProperty(closeEvt, "newState", { value: "closed" });
    settingsMenu.dispatchEvent(closeEvt);
    flush();
    expect(settingsBtn.getAttribute("aria-expanded")).toBe("false");

    // System prefers-color-scheme updates shellTheme when mode is "system"
    mql.trigger(true);
    flush();
    expect(shellEl?.getAttribute("data-shell-theme")).toBe("dark");
    mql.trigger(false);
    flush();
    expect(shellEl?.getAttribute("data-shell-theme")).toBe("light");

    const darkShellBtn = shadow.querySelector('button[aria-label="Dark theme"]') as HTMLButtonElement;
    const lightShellBtn = shadow.querySelector('button[aria-label="Light theme"]') as HTMLButtonElement;
    darkShellBtn.click();
    flush();
    expect(shellEl?.getAttribute("data-shell-theme")).toBe("dark");
    expect(handle1.setColorScheme).toHaveBeenCalledWith("dark");
    lightShellBtn.click();
    flush();
    expect(shellEl?.getAttribute("data-shell-theme")).toBe("light");
    expect(handle1.setColorScheme).toHaveBeenCalledWith("light");

    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.setControls).toHaveBeenCalledWith({ label: "Typed" });
    expect(handle1.setControls).toHaveBeenCalledWith({ disabled: false });
    expect(handle1.setControls).toHaveBeenCalledWith({ count: 6 });
    expect(handle1.setControls).toHaveBeenCalledWith({ size: "lg" });

    // Diagnostics Unmount -> Mount & toolbar status badge (hidden when healthy, visible on unmounted/error/leak)
    const buttons = Array.from(shadow.querySelectorAll("button"));
    const findBtn = (txt: string) => {
      const btn = buttons.find((b) => b.textContent === txt);
      if (!btn) throw new Error(`Missing button ${txt}`);
      return btn;
    };

    const statusPill = shadow.querySelector(".status-pill") as HTMLButtonElement;
    expect(statusPill.hidden).toBe(true);

    const unmountBtn = shadow.querySelector('.inspector button[aria-label="Unmount"]') as HTMLButtonElement;
    await unmountBtn.click();
    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.unmount).toHaveBeenCalledTimes(1);
    expect(statusPill.hidden).toBe(false);
    expect(statusPill.getAttribute("data-tone")).toBe("pass");
    expect(statusPill.textContent).toContain("0 leaks");

    const mountBtn = shadow.querySelector('.inspector button[aria-label="Mount"]') as HTMLButtonElement;
    await mountBtn.click();
    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.mount).toHaveBeenCalledTimes(1);
    expect(statusPill.hidden).toBe(true);

    // Simulate error & leak diagnostics rendering
    channel1.onStatusChange({
      ...currentStatus,
      mounted: false,
      errors: [
        { source: "error", message: "boom", stack: "Error: boom\n  at foo" },
        { source: "load", message: "plain error" },
      ],
      leakTracking: "active",
      leakCount: 3,
      leaks: [
        { name: "BadScope", kind: "scope", disposed: false, size: 1, createdAt: "at test", children: [] },
        { name: undefined, kind: "scopeSet", disposed: false, size: 1, children: [] },
        { name: "orphanWatch", kind: "watch", disposed: false, createdAt: "at watch" },
      ],
    });
    flush();
    expect(statusPill.hidden).toBe(false);
    expect(statusPill.getAttribute("data-tone")).toBe("fail");
    expect(shadow.querySelector(".status-dot")?.getAttribute("data-tone")).toBe("fail");
    expect(shadow.querySelectorAll(".diag-error")).toHaveLength(5);
    expect(statusPill.textContent).toContain("2 err");

    // Check remaining status badge variants
    channel1.onStatusChange({
      ...currentStatus,
      mounted: false,
      errors: [],
      leakTracking: "active",
      leakCount: 2,
      leaks: [],
    });
    flush();
    expect(statusPill.hidden).toBe(false);
    expect(statusPill.textContent).toContain("2 leaks");

    channel1.onStatusChange({
      ...currentStatus,
      mounted: false,
      errors: [],
      leakTracking: "active",
      leakCount: null,
      leaks: null,
    });
    flush();
    expect(statusPill.hidden).toBe(false);
    expect(statusPill.textContent).toContain("unmounted");

    channel1.onStatusChange({
      ...currentStatus,
      mounted: false,
      errors: [],
      leakTracking: "not-applicable",
      leakCount: null,
      leaks: null,
    });
    flush();
    expect(statusPill.hidden).toBe(false);
    expect(statusPill.textContent).toContain("unmounted");

    // Copy for Agent icon button (with clipboard rejection + timer restore)
    const copyBtn = shadow.querySelector('button[aria-label="Copy for Agent"]') as HTMLButtonElement;
    writeText.mockRejectedValueOnce(new Error("clipboard denied"));
    copyBtn.click();
    flush();
    expect(copyBtn.getAttribute("aria-label")).toBe("Copied");
    await new Promise((r) => setTimeout(r, 1250));
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain("Stage/Scene: button/Playground");
    expect(writeText.mock.calls[0][0]).toContain('Globals: {"theme":"dark","bg":"default","dir":"ltr"}');
    expect(writeText.mock.calls[0][0]).not.toContain("embedded=1");
    expect(copyBtn.getAttribute("aria-label")).toBe("Copy for Agent");

    // Reset button
    (shadow.querySelector('.inspector button[aria-label="Reset"]') as HTMLButtonElement).click();
    await new Promise((r) => setTimeout(r, 10));
    expect(handle1.setControls).toHaveBeenCalledWith(null);

    // Preset buttons + explicit height setViewport + resize drag handle
    toolCtxBox.current?.setViewport(412, 915);
    flush();
    expect(iframe.style.width).toBe("412px");
    expect(iframe.style.height).toBe("915px");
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

    const inspectorBtn = shadow.querySelector('button[aria-label="Toggle inspector"]') as HTMLButtonElement;
    inspectorBtn.click();
    flush();
    expect(shellEl?.getAttribute("data-inspector")).toBe("closed");

    // Clicking visible status badge re-opens Inspector
    statusPill.click();
    flush();
    expect(shellEl?.getAttribute("data-inspector")).toBe("open");
    inspectorBtn.click();
    flush();
    expect(shellEl?.getAttribute("data-inspector")).toBe("closed");

    // Sidebar search switches to flat results list (matching stages & scenes without mutating tree fold state)
    const treeList = shadow.querySelector(".tree-list") as HTMLElement;
    const initialButtonBtn = Array.from(shadow.querySelectorAll(".tree-stage-btn")).find(
      (b) => b.textContent === "Button",
    ) as HTMLButtonElement;
    initialButtonBtn.click(); // manually collapse active Button stage
    flush();
    expect(initialButtonBtn.getAttribute("data-open")).toBe("false");
    expect(shadow.querySelectorAll(".tree-scene-btn")).toHaveLength(0);

    const filterInput = shadow.querySelector('input[aria-label="Filter stages"]') as HTMLInputElement;
    expect(shadow.querySelector(".search-clear")).toBeNull();
    // Escape on empty query is a no-op
    filterInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(filterInput.value).toBe("");

    // Scene match on collapsed stage appears directly in flat results with highlight & breadcrumb
    filterInput.value = "Disabled";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(treeList.hidden).toBe(true);
    expect(shadow.querySelector(".search-clear")).not.toBeNull();
    const disabledResults = Array.from(shadow.querySelectorAll(".search-result-btn")) as HTMLButtonElement[];
    expect(disabledResults).toHaveLength(1);
    expect(disabledResults[0].getAttribute("data-kind")).toBe("scene");
    expect(disabledResults[0].querySelector(".search-result-label")?.textContent).toBe("Disabled");
    expect(disabledResults[0].querySelector(".search-result-path")?.textContent).toBe("UI / Button");
    expect(disabledResults[0].querySelector(".search-mark")?.textContent).toBe("Disabled");

    // Mid-string match on scene & stage labels
    filterInput.value = "abled";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelector(".search-result-label .search-mark")?.textContent).toBe("abled");

    filterInput.value = "ton";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelector(".search-result-btn")?.getAttribute("data-kind")).toBe("stage");
    expect(shadow.querySelector(".search-result-label .search-mark")?.textContent).toBe("ton");

    // Path match highlights breadcrumb and sorts after direct label matches
    filterInput.value = "UI/Button";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelectorAll(".search-result-btn")).toHaveLength(1);
    expect(shadow.querySelector(".search-result-btn")?.getAttribute("data-active")).toBe("true");

    // Prefix match on stage shows folder breadcrumb
    filterInput.value = "sash";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    const sashResult = shadow.querySelector(".search-result-btn") as HTMLButtonElement;
    expect(sashResult.getAttribute("data-active")).toBe("false");
    expect(sashResult.querySelector(".search-result-path")?.textContent).toBe("Primitives");

    // Multiple matches across stages & scenes (prefix ranks ahead of substring)
    filterInput.value = "a";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    const multiResults = Array.from(shadow.querySelectorAll(".search-result-btn")) as HTMLButtonElement[];
    expect(multiResults.length).toBeGreaterThanOrEqual(2);
    // Clicking a scene result selects it
    const playgroundResult = multiResults.find(
      (b) => b.querySelector(".search-result-label")?.textContent === "Playground",
    );
    expect(playgroundResult?.getAttribute("data-active")).toBe("true");
    playgroundResult?.click();
    flush();

    // Non-matching query shows empty state
    filterInput.value = "nonexistent-xyz";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelector(".tree-empty")?.textContent).toBe("No matching stages");

    // Escape clears search and restores original tree without changing fold state
    filterInput.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    flush();
    expect(filterInput.value).toBe("");
    expect(treeList.hidden).toBe(false);
    expect(shadow.querySelector(".search-clear")).toBeNull();
    expect(initialButtonBtn.getAttribute("data-open")).toBe("false");

    // Clear button clears search and focuses input
    filterInput.value = "button";
    filterInput.dispatchEvent(new Event("input"));
    flush();
    expect(shadow.querySelectorAll(".search-result-btn")).toHaveLength(1);
    (shadow.querySelector(".search-clear") as HTMLButtonElement).click();
    flush();
    expect(filterInput.value).toBe("");
    expect(treeList.hidden).toBe(false);
    expect(shadow.querySelectorAll(".tree-stage-btn")).toHaveLength(3);

    // Re-expand Button for downstream scene-button assertions
    initialButtonBtn.click();
    flush();
    expect(initialButtonBtn.getAttribute("data-open")).toBe("true");

    // Query active status while handle1 is connected
    expect((await api.status()).stage).toBe("button");

    // Live iframe trackSize updates viewport readout directly and survives scene switches without flashing "—"
    const vpReadout = shadow.querySelector(".viewport-readout") as HTMLElement;
    triggerResize(iframe, 688.4, 640.2);
    triggerResize(iframe, 688.4, 640.2); // same rounded dimensions -> no-op
    flush();
    expect(vpReadout.textContent).toBe("688×640");

    // Click active scene button (no-op) & other scene button via sidebar
    const sceneBtns = Array.from(shadow.querySelectorAll(".tree-scene-btn")) as HTMLButtonElement[];
    sceneBtns[0].click(); // already Playground -> no-op
    sceneBtns[1].click(); // Disabled
    flush();
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("scene")).toBe("Disabled");
    expect(win.document.title).toBe("Button / Disabled · shell-test");
    expect(vpReadout.textContent).toBe("688×640");

    // Sidebar keeps expanded stages open across switches and toggles manual collapse/expand
    const buttonStageBtn = Array.from(shadow.querySelectorAll(".tree-stage-btn")).find(
      (b) => b.textContent === "Button",
    ) as HTMLButtonElement;
    const sashBtn = Array.from(shadow.querySelectorAll(".tree-stage-btn")).find((b) =>
      b.textContent?.includes("Sash"),
    ) as HTMLButtonElement;
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");

    sashBtn.click();
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");
    expect(shadow.querySelectorAll(".tree-scene-btn")).toHaveLength(3);

    const gridBtn = Array.from(shadow.querySelectorAll(".tree-stage-btn")).find((b) =>
      b.textContent?.includes("Grid"),
    ) as HTMLButtonElement;
    gridBtn.click();
    flush();

    buttonStageBtn.click();
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");

    buttonStageBtn.click();
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("false");

    buttonStageBtn.click();
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");

    buttonStageBtn.click();
    flush();
    sashBtn.click();
    flush();
    buttonStageBtn.click();
    flush();
    expect(buttonStageBtn.getAttribute("data-open")).toBe("true");
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("stage")).toBe("button");

    // Trigger pending live setGlobals (dir=rtl), then immediately switch reload:true styles tool so stale setGlobals resolves after frame change
    const dirSelect = shadow.querySelector('select[aria-label="Direction"]') as HTMLSelectElement;
    dirSelect.value = "rtl";
    dirSelect.dispatchEvent(new Event("change")); // sets dir=rtl (no activeHandle right now after stage switch)

    // Reconnect activeHandle on current frame to test pending setGlobals stale guard + styles reload
    const frameIdCur = new URL(iframe.getAttribute("src") ?? "").searchParams.get("frame") ?? "";
    const channelCur = getBridgeMap(win).get(frameIdCur);
    await channelCur?.onCanvasReady(
      {
        title: "UI/Button",
        layout: "padded",
        scenes: [],
        activeScene: null,
        controls: {},
        stageViewport: 390,
      },
      handle1,
    );
    dirSelect.value = "ltr";
    dirSelect.dispatchEvent(new Event("change")); // rtl -> ltr (resolves immediately)
    dirSelect.value = "rtl";
    dirSelect.dispatchEvent(new Event("change")); // ltr -> rtl (stays pending)

    // Switch conditional-reload themeTool (dark -> unstyled) -> reloads iframe with new frameId, stale channel1 & pending setGlobals ignored
    themeSelect.value = "dark";
    themeSelect.dispatchEvent(new Event("change")); // same value no-op
    themeSelect.value = "unstyled";
    themeSelect.dispatchEvent(new Event("change"));
    flush();
    const frameId2 = new URL(iframe.getAttribute("src") ?? "").searchParams.get("frame") ?? "";
    expect(frameId2).not.toBe(frameIdCur);
    // Resolve stale pending setGlobals from previous frame -> ignored cleanly
    pendingGlobalsBox.resolve?.({ ...currentStatus, stage: "stale-globals" });
    await new Promise((r) => setTimeout(r, 10));

    expect(
      await channel1.onCanvasReady(
        { title: "Stale", layout: "padded", scenes: [], activeScene: null, controls: {} },
        handle1,
      ),
    ).toEqual({});
    channel1.onControlsFromComponent({ label: "Ignored" });
    channel1.onStatusChange({ ...currentStatus, stage: "ignored" });

    // Active frame2 onCanvasReady
    const channel2 = getBridgeMap(win).get(frameId2);
    await channel2?.onCanvasReady(
      { title: "UI/Button", layout: "padded", scenes: [], activeScene: null, controls: {} },
      handle1,
    );

    // Query active status while handle1 is connected
    expect((await api.status()).stage).toBe("button");

    // Switch stage via sidebar button + VirtualTree folder click & keyboard Enter activation
    sashBtn.click();
    flush();
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("stage")).toBe("primitives/sash");

    const treeEl = shadow.querySelector('[role="tree"]') as HTMLElement;
    const folderHeads = queryOrderedTree<HTMLElement>(shadow, ".tree-folder-head");
    expect(folderHeads.map((f) => f.textContent)).toEqual(["UI", "Primitives"]);
    // Clicking a folder head collapses it, and dblclick does not double-toggle via onActivate
    folderHeads[0].click();
    flush();
    expect(shadow.querySelectorAll(".tree-stage-btn").length).toBe(2);
    folderHeads[0].dispatchEvent(new MouseEvent("dblclick", { bubbles: true }));
    flush();
    expect(shadow.querySelectorAll(".tree-stage-btn").length).toBe(2);
    // Enter on focused UI folder expands it back; ArrowDown + Enter activates Button stage
    treeEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", cancelable: true }));
    flush();
    expect(shadow.querySelectorAll(".tree-stage-btn").length).toBe(3);
    treeEl.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", cancelable: true }));
    treeEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", cancelable: true }));
    flush();
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("stage")).toBe("button");
    // ArrowDown past Primitives folder & Grid onto Sash stage + Enter activates Sash; ArrowDown onto Overview scene + Enter activates scene
    treeEl.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", cancelable: true }));
    treeEl.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", cancelable: true }));
    treeEl.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", cancelable: true }));
    treeEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", cancelable: true }));
    flush();
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("stage")).toBe("primitives/sash");
    treeEl.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", cancelable: true }));
    treeEl.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", cancelable: true }));
    flush();
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("stage")).toBe("primitives/sash");
    expect(new URL(iframe.getAttribute("src") ?? "").searchParams.get("scene")).toBe("Overview");

    // API methods
    expect((await api.status()).stage).toBe("primitives/sash");
    await api.set({ label: "ApiSet" });
    await api.unmount();
    await api.mount();
    expect((await api.check({ stage: "none", timeoutMs: 10 })).matched).toBe(0);
    expect((await api.list()).stages).toEqual([]);

    api.dispose();
    expect(win.document.title).toBe("shell-test");
  });

  it("handles persisted preferences, storage failures, resetGlobal, empty catalog, and check/canvas dispatch", async () => {
    // 1. Valid stored prefs + explicit reset of a stateful tool (including boolean reload: true)
    const validStorage = createMockStorage({
      "@embra/stage:prefs": JSON.stringify({ shellThemeMode: "dark" }),
    });
    const prefWin = createShellWindow("?g.theme=dark", { storage: validStorage });
    let resetTheme!: () => void;
    const resettableTheme = defineTool({
      id: "theme",
      initial: "light",
      reload: true,
      render: (ctx) => {
        resetTheme = ctx.reset;
        return null;
      },
    });
    const prefApi = (await createStageApp({
      viewport: { width: 640, height: 480 },
      stages: { "./a.stage.ts": async () => ({ default: {} }) },
      toolbar: { start: [resettableTheme] },
    }).mount(prefWin.target, prefWin.win)) as StageGlobalApi & { dispose(): void };
    expect(prefWin.target.shadowRoot?.querySelector(".shell")?.getAttribute("data-shell-theme")).toBe("dark");
    const prefIframe = prefWin.target.shadowRoot?.querySelector("iframe") as HTMLIFrameElement | null;
    expect(prefIframe?.style.width).toBe("640px");
    resetTheme();
    resetTheme(); // already at baseline -> no-op
    prefApi.dispose();

    // 2. Invalid stored prefs JSON & invalid enum values & throwing storage
    const badEnumStorage = createMockStorage({
      "@embra/stage:prefs": JSON.stringify({ shellThemeMode: "neon" }),
    });
    const badEnumWin = createShellWindow("", { storage: badEnumStorage });
    const badEnumApi = (await createStageApp({ stages: {} }).mount(
      badEnumWin.target,
      badEnumWin.win,
    )) as StageGlobalApi & { dispose(): void };
    expect(badEnumWin.target.shadowRoot?.querySelector(".shell")?.getAttribute("data-shell-theme")).toBe("light");
    badEnumApi.dispose();

    const throwingStorage = {
      getItem: () => {
        throw new Error("denied");
      },
      setItem: () => {
        throw new Error("quota");
      },
    } as unknown as Storage;
    const throwWin = createShellWindow("", { storage: throwingStorage });
    const throwApi = (await createStageApp({ stages: {} }).mount(throwWin.target, throwWin.win)) as StageGlobalApi & {
      dispose(): void;
    };
    const darkBtn = throwWin.target.shadowRoot?.querySelector(
      'button[aria-label="Dark theme"]',
    ) as HTMLButtonElement | null;
    darkBtn?.click();
    throwApi.dispose();

    // Custom brand variants: string logo URL + href, Node logo, factory logo, and logo: null
    const brandCases = [
      {
        brand: { title: "Acme UI", logo: "/acme.svg", href: "https://example.com" },
        assert: (root: ShadowRoot) => {
          const link = root.querySelector("a.brand") as HTMLAnchorElement | null;
          expect(link?.getAttribute("href")).toBe("https://example.com");
          expect(root.querySelector(".brand-title")?.textContent).toBe("Acme UI");
          expect(root.querySelector("img.brand-logo")?.getAttribute("src")).toBe("/acme.svg");
        },
      },
      {
        brand: { title: "Node Brand", logo: document.createElement("i") },
        assert: (root: ShadowRoot) => {
          expect(root.querySelector(".brand-mark i")).not.toBeNull();
        },
      },
      {
        brand: { title: "Factory Brand", logo: () => document.createElement("b") },
        assert: (root: ShadowRoot) => {
          expect(root.querySelector(".brand-mark b")).not.toBeNull();
        },
      },
      {
        brand: { title: "Text Only", logo: null },
        assert: (root: ShadowRoot) => {
          expect(root.querySelector(".brand-mark")).toBeNull();
          expect(root.querySelector(".brand-title")?.textContent).toBe("Text Only");
        },
      },
    ];
    for (const c of brandCases) {
      const bWin = createShellWindow();
      const bApi = (await createStageApp({ brand: c.brand, stages: {} }).mount(
        bWin.target,
        bWin.win,
      )) as StageGlobalApi & { dispose(): void };
      if (!bWin.target.shadowRoot) throw new Error("Expected shadowRoot");
      c.assert(bWin.target.shadowRoot);
      bApi.dispose();
    }

    // CSS selector target (matched + missing) & default omitted target
    const selectorWin = createShellWindow();
    selectorWin.target.id = "stage-host";
    const selectorApi = (await createStageApp({ stages: {} }).mount(
      "#stage-host",
      selectorWin.win,
    )) as StageGlobalApi & {
      dispose(): void;
    };
    expect(selectorWin.target.shadowRoot?.querySelector(".shell")).not.toBeNull();
    selectorApi.dispose();

    const missingSelectorApi = (await createStageApp({ stages: {} }).mount(
      "#missing",
      selectorWin.win,
    )) as StageGlobalApi & { dispose(): void };
    expect((await missingSelectorApi.status()).stage).toBeNull();
    missingSelectorApi.dispose();

    // 3. Empty catalog & no clipboard & no matchMedia
    const { win, target } = createShellWindow();
    (win as unknown as { matchMedia?: unknown }).matchMedia = undefined;
    const api = (await createStageApp({ stages: {} }).mount(target, win)) as StageGlobalApi & {
      dispose(): void;
    };
    const shadow = target.shadowRoot;
    expect(shadow?.querySelector("iframe")?.getAttribute("src")).toBe("about:blank");
    expect((await api.status()).stage).toBeNull();
    expect((await api.set(null)).stage).toBeNull();
    expect((await api.set({ a: 1 })).stage).toBeNull();
    expect((await api.mount()).stage).toBeNull();
    expect((await api.unmount()).stage).toBeNull();
    const copyBtn = shadow?.querySelector('button[aria-label="Copy for Agent"]') as HTMLButtonElement | null;
    copyBtn?.click();
    api.dispose();

    const winNoClip = createShellWindow();
    (winNoClip.win as unknown as { navigator: unknown }).navigator = {};
    const noClipApi = (await createStageApp({ stages: {} }).mount(
      winNoClip.target,
      winNoClip.win,
    )) as StageGlobalApi & { dispose(): void };
    const copyBtn2 = winNoClip.target.shadowRoot?.querySelector(
      'button[aria-label="Copy for Agent"]',
    ) as HTMLButtonElement | null;
    copyBtn2?.click();
    noClipApi.dispose();

    // 4. Check mode via createStageApp (with and without filter/globals)
    const checkWin = createShellWindow("?check=1&g.theme=dark");
    const checkApi = await createStageApp({ stages: {}, toolbar: { start: [themeTool()] } }).mount(
      checkWin.target,
      checkWin.win,
    );
    expect(checkWin.doc.getElementById("stage-report")?.getAttribute("data-stage-check")).toBe("done");
    expect((await checkApi.list()).stages).toEqual([]);

    const checkWin2 = createShellWindow("?check=1&filter=Missing");
    await createStageApp({ stages: {} }).mount(checkWin2.target, checkWin2.win);

    // 5. Canvas mode via createStageApp
    const canvasWin = createShellWindow("?canvas=1&g.theme=dark");
    const canvasApi = await createStageApp({ stages: {}, toolbar: { start: [themeTool()] } }).mount(
      canvasWin.target,
      canvasWin.win,
    );
    expect((await canvasApi.status()).errors[0].message).toContain("No stages available");
    expect((await canvasApi.list()).stages).toEqual([]);
    expect((await canvasApi.check({ filter: "None" })).matched).toBe(0);

    const canvasWin2 = createShellWindow("?canvas=1");
    const canvasApi2 = await createStageApp({ stages: {} }).mount(canvasWin2.target, canvasWin2.win);
    expect((await canvasApi2.list()).stages).toEqual([]);

    // Default currentWindow = window fallback via mount() (and reuse existing shadowRoot)
    const defaultTarget = document.createElement("div");
    const defaultApp = createStageApp({ stages: {} });
    const defaultApi = (await defaultApp.mount(defaultTarget)) as StageGlobalApi & { dispose(): void };
    defaultApi.dispose();
    const defaultApi2 = (await defaultApp.mount(defaultTarget)) as StageGlobalApi & { dispose(): void };
    defaultApi2.dispose();
    const headlessDefaultApi = (await defaultApp.mount()) as StageGlobalApi & { dispose(): void };
    headlessDefaultApi.dispose();
    const headlessApi = (await defaultApp.mount(null, createShellWindow().win)) as StageGlobalApi & {
      dispose(): void;
    };
    headlessApi.dispose();
  });

  it("supports injected manifest, live HMR updates, data-only sidebar, selective discovery, and dispose cancellation", async () => {
    const full = createShellWindow("", {
      manifest: {
        "primitives/sash": {
          title: "Primitives/Sash",
          description: "Draggable hairline resize divider.",
          scenes: ["Overview"],
        },
        "primitives/grid": { title: "Primitives/Grid", scenes: ["Overview"] },
        "atoms/icon": { title: "Design/Atoms/Icon", scenes: ["Overview"] },
      },
    });
    const fullApi = (await createStageApp({
      root: "stages",
      timeoutMs: 20,
      stages: {
        "./stages/primitives/sash.stage.ts": async () => ({ default: {} }),
        "./stages/primitives/grid.stage.ts": async () => ({ default: {} }),
        "./stages/atoms/icon.stage.ts": async () => ({ default: {} }),
      },
    }).mount(full.target, full.win)) as StageGlobalApi & { dispose(): void };

    const fullShadow = full.target.shadowRoot;
    if (!fullShadow) throw new Error("Expected full shadowRoot");
    const folderSummaries = queryOrderedTree(fullShadow, ".tree-folder-head").map((s) => s.textContent);
    expect(folderSummaries).toEqual(["Design", "Atoms", "Primitives"]);
    const stageLabels = queryOrderedTree(fullShadow, ".tree-stage-btn").map((b) => b.textContent);
    expect(stageLabels).toEqual(["Icon", "Grid", "Sash"]);
    expect(full.doc.querySelectorAll('iframe[data-stage-runner="true"]')).toHaveLength(0);
    // Only stages with a description render the info tooltip button
    const infoBtns = Array.from(fullShadow.querySelectorAll<HTMLButtonElement>(".tree-stage-info"));
    expect(infoBtns).toHaveLength(1);
    expect(infoBtns[0].getAttribute("aria-label")).toBe("Sash description");
    expect(infoBtns[0].getAttribute("data-open")).toBe("false");
    infoBtns[0].click();
    flush();
    expect(infoBtns[0].getAttribute("data-open")).toBe("true");
    const tooltipEl = fullShadow.querySelector(".stage-info-tooltip");
    expect(tooltipEl?.querySelector(".stage-info-desc")?.textContent).toBe("Draggable hairline resize divider.");
    fullApi.dispose();
    expect(full.target.getAttribute("data-shell-theme")).toBeNull();

    // Root-level stage search omits redundant path subtitle when there is no folder
    const rootOnly = createShellWindow("", {
      manifest: { solo: { title: "Solo", description: "Standalone description", scenes: ["Overview"] } },
    });
    const rootOnlyApi = (await createStageApp({
      root: "stages",
      stages: { "./stages/solo.stage.ts": async () => ({ default: {} }) },
    }).mount(rootOnly.target, rootOnly.win)) as StageGlobalApi & { dispose(): void };
    expect(rootOnly.target.shadowRoot?.querySelector(".tree-stage-info")?.getAttribute("aria-label")).toBe(
      "Solo description",
    );
    const rootSearchInput = rootOnly.target.shadowRoot?.querySelector(
      'input[aria-label="Filter stages"]',
    ) as HTMLInputElement;
    rootSearchInput.value = "solo";
    rootSearchInput.dispatchEvent(new Event("input"));
    flush();
    expect(rootOnly.target.shadowRoot?.querySelector(".search-result-label")?.textContent).toBe("Solo");
    expect(rootOnly.target.shadowRoot?.querySelector(".search-result-path")).toBeNull();
    rootOnlyApi.dispose();

    // Data-only sidebar & selective discovery: only missing stages run discovery (no raw filenames shown beforehand)
    const bg = createShellWindow("", {
      manifest: {
        "primitives/static": { title: "Primitives/Static", scenes: ["Overview"] },
      },
    });
    const bgApi = (await createStageApp({
      root: "stages",
      timeoutMs: 50,
      stages: {
        "./stages/button.stage.ts": async () => ({ default: {} }),
        "./stages/primitives/static.stage.ts": async () => ({ default: {} }),
        "./stages/primitives/alpha.stage.ts": async () => ({ default: {} }),
        "./stages/primitives/sash.stage.ts": async () => ({ default: {} }),
      },
    }).mount(bg.target, bg.win)) as StageGlobalApi & { dispose(): void };

    const bgShadow = bg.target.shadowRoot;
    if (!bgShadow) throw new Error("Expected bg shadowRoot");
    // Before discovery finishes, undiscovered stages are not shown as raw filenames (in tree or search)
    expect(Array.from(bgShadow.querySelectorAll(".tree-stage-btn")).map((b) => b.textContent)).toEqual(["Static"]);
    const bgSearch = bgShadow.querySelector('input[aria-label="Filter stages"]') as HTMLInputElement;
    bgSearch.value = "alpha";
    bgSearch.dispatchEvent(new Event("input"));
    flush();
    expect(bgShadow.querySelector(".tree-empty")?.textContent).toBe("No matching stages");
    bgSearch.value = "";
    bgSearch.dispatchEvent(new Event("input"));
    flush();
    expect(bgShadow.querySelector(".scene-notes")).toBeNull();
    const mainIframe = bgShadow.querySelector("iframe.canvas-frame") as HTMLIFrameElement;
    const mainFrameId = new URL(mainIframe.getAttribute("src") ?? "").searchParams.get("frame") ?? "";
    const noopHandle: CanvasHostHandle = {
      setControls: async () => ({
        stage: "button",
        scene: "Live",
        globals: {},
        viewport: { width: 800, height: 600 },
        mounted: true,
        controls: {},
        errors: [],
        leakTracking: "active",
        leakCount: null,
        leaks: null,
      }),
      setGlobals: async () => noopHandle.setControls(null),
      mount: async () => noopHandle.setControls(null),
      unmount: async () => noopHandle.setControls(null),
      status: async () => noopHandle.setControls(null),
    };
    await getBridgeMap(bg.win)
      .get(mainFrameId)
      ?.onCanvasReady(
        {
          title: "Components/LiveButton",
          description: "Live button component.",
          layout: "centered",
          scenes: [
            { name: "Live", description: "Verifies disabled and hover focus rings.", controls: {} },
            { name: "Secondary", description: "Verifies compact layout.", controls: {} },
            { name: "Plain", controls: {} },
          ],
          activeScene: "Live",
          controls: {},
        },
        noopHandle,
      );
    flush();
    expect(bgShadow.querySelector(".scene-desc")?.textContent).toBe("Verifies disabled and hover focus rings.");

    // Selective discovery runs for missing stages only (button started before onCanvasReady, then alpha & sash; static is skipped!)
    for (const [id, title, description, sceneDescription] of [
      ["button", "Components/StaleButton", undefined, undefined],
      ["primitives/alpha", "", undefined, undefined],
      ["primitives/sash", "Primitives/Sash", "Resize divider.", "Vertical drag case."],
    ] as const) {
      let runner!: HTMLIFrameElement;
      await vi.waitFor(() => {
        const runners = bg.doc.querySelectorAll<HTMLIFrameElement>('iframe[data-stage-runner="true"]');
        expect(runners.length).toBe(1);
        expect(new URL(runners[0].getAttribute("src") ?? "").searchParams.get("stage")).toBe(id);
        runner = runners[0];
      });
      const runnerFrameId = new URL(runner.getAttribute("src") ?? "").searchParams.get("frame") ?? "";
      getBridgeMap(bg.win)
        .get(runnerFrameId)
        ?.onDiscoverResult({
          stages: [
            {
              id,
              file: `./stages/${id}.stage.ts`,
              title,
              ...(description ? { description } : {}),
              layout: "centered",
              scenes: [
                { name: "Overview", ...(sceneDescription ? { description: sceneDescription } : {}), controls: {} },
              ],
            },
          ],
          fileErrors: [],
        });
    }

    await vi.waitFor(() => {
      const labels = queryOrderedTree(bgShadow, ".tree-stage-btn").map((b) => b.textContent);
      expect(labels).toEqual(["LiveButton", "alpha", "Sash", "Static"]);
      expect(queryOrderedTree(bgShadow, ".tree-folder-head").map((s) => s.textContent)).toEqual([
        "Components",
        "Primitives",
      ]);
      expect(bgShadow.querySelectorAll(".tree-stage-info")).toHaveLength(2);
    });
    expect(bgShadow.querySelector(".scene-desc-toggle")).toBeNull();
    // Searching a stage with empty title uses its ID fallback
    bgSearch.value = "alpha";
    bgSearch.dispatchEvent(new Event("input"));
    flush();
    expect(bgShadow.querySelector(".search-result-label")?.textContent).toBe("alpha");
    bgSearch.value = "";
    bgSearch.dispatchEvent(new Event("input"));
    flush();

    // Live HMR manifest event updates sidebar metadata, preserves live sceneDescriptions, and retains live-only stages
    bg.win.dispatchEvent(new CustomEvent(STAGE_MANIFEST_EVENT, { detail: undefined }));
    bg.win.dispatchEvent(
      new CustomEvent(STAGE_MANIFEST_EVENT, {
        detail: {
          "primitives/static": { title: "Primitives/UpdatedStatic", description: "Updated desc", scenes: ["Overview"] },
          "primitives/sash": { title: "Primitives/Sash", scenes: ["Overview"] },
        } satisfies StageManifestMap,
      }),
    );
    flush();
    expect(queryOrderedTree(bgShadow, ".tree-stage-btn").map((b) => b.textContent)).toEqual([
      "LiveButton",
      "Sash",
      "UpdatedStatic",
    ]);
    // Updating a live-loaded stage via manifest preserves its live sceneDescriptions
    bg.win.dispatchEvent(
      new CustomEvent(STAGE_MANIFEST_EVENT, {
        detail: {
          button: { title: "Components/HotButton", scenes: ["Live", "Secondary", "Plain"] },
        } satisfies StageManifestMap,
      }),
    );
    flush();
    expect(bgShadow.querySelector(".scene-desc")?.textContent).toBe("Verifies disabled and hover focus rings.");
    bgApi.dispose();

    // Long scene description (> 5 lines) reveals Show more / Show less toggle and resets on scene switch
    const pendingRafs: FrameRequestCallback[] = [];
    const rafSpy = vi.spyOn(globalThis, "requestAnimationFrame").mockImplementation((cb) => {
      pendingRafs.push(cb);
      return pendingRafs.length;
    });
    const cafSpy = vi.spyOn(globalThis, "cancelAnimationFrame").mockImplementation(() => {});
    try {
      const longWin = createShellWindow("", {
        manifest: { long: { title: "Long", scenes: ["LongNotes", "ShortNotes"] } },
      });
      const longApi = (await createStageApp({
        root: "stages",
        stages: { "./stages/long.stage.ts": async () => ({ default: {} }) },
      }).mount(longWin.target, longWin.win)) as StageGlobalApi & { dispose(): void };
      const longShadow = longWin.target.shadowRoot;
      if (!longShadow) throw new Error("Expected long shadowRoot");
      const longFrame = longShadow.querySelector("iframe.canvas-frame") as HTMLIFrameElement;
      const longFrameId = new URL(longFrame.getAttribute("src") ?? "").searchParams.get("frame") ?? "";
      await getBridgeMap(longWin.win)
        .get(longFrameId)
        ?.onCanvasReady(
          {
            title: "Long",
            layout: "centered",
            scenes: [
              { name: "LongNotes", description: "Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6", controls: {} },
              { name: "ShortNotes", description: "One line.", controls: {} },
            ],
            activeScene: "LongNotes",
            controls: {},
          },
          noopHandle,
        );
      flush();

      const descEl = longShadow.querySelector(".scene-desc") as HTMLParagraphElement;
      let mockScrollH = 160;
      let mockClientH = 90;
      Object.defineProperty(descEl, "scrollHeight", { get: () => mockScrollH, configurable: true });
      Object.defineProperty(descEl, "clientHeight", { get: () => mockClientH, configurable: true });

      // Flush scheduled rAF -> detects >5-line overflow and shows toggle
      for (const cb of pendingRafs.splice(0)) cb(0);
      flush();
      const toggleBtn = longShadow.querySelector(".scene-desc-toggle") as HTMLButtonElement;
      expect(toggleBtn.textContent).toBe("Show more");
      expect(toggleBtn.getAttribute("aria-expanded")).toBe("false");
      expect(descEl.getAttribute("data-expanded")).toBe("false");

      // Expand -> ResizeObserver while expanded must keep toggle open
      toggleBtn.click();
      flush();
      expect(toggleBtn.textContent).toBe("Show less");
      expect(toggleBtn.getAttribute("aria-expanded")).toBe("true");
      expect(descEl.getAttribute("data-expanded")).toBe("true");
      roCallbacks[roCallbacks.length - 1]?.([], {} as ResizeObserver);
      flush();
      expect(descEl.getAttribute("data-expanded")).toBe("true");

      // Collapse schedules measurement; switching to ShortNotes coalesces duplicate rAF
      toggleBtn.click();
      flush();
      expect(descEl.getAttribute("data-expanded")).toBe("false");
      const shortSceneBtn = Array.from(longShadow.querySelectorAll<HTMLButtonElement>(".tree-scene-btn")).find(
        (b) => b.textContent === "ShortNotes",
      );
      shortSceneBtn?.click();
      flush();
      mockScrollH = 18;
      mockClientH = 18;
      for (const cb of pendingRafs.splice(0)) cb(0);
      flush();
      expect(longShadow.querySelector(".scene-desc-toggle")).toBeNull();
      // Switching back schedules another rAF; disposing before it fires cancels it cleanly
      const longSceneBtn = Array.from(longShadow.querySelectorAll<HTMLButtonElement>(".tree-scene-btn")).find(
        (b) => b.textContent === "LongNotes",
      );
      longSceneBtn?.click();
      flush();
      longApi.dispose();
      expect(cafSpy).toHaveBeenCalled();
    } finally {
      rafSpy.mockRestore();
      cafSpy.mockRestore();
    }

    // Disposing during selective discovery skips remaining entries cleanly
    const cancelled = createShellWindow();
    const cancelledApi = (await createStageApp({
      root: "stages",
      timeoutMs: 20,
      stages: {
        "./stages/button.stage.ts": async () => ({ default: {} }),
        "./stages/second.stage.ts": async () => ({ default: {} }),
      },
    }).mount(cancelled.target, cancelled.win)) as StageGlobalApi & { dispose(): void };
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
