import { el, mount } from "@embra/dom";
import { derived, flush, type Readable, writable } from "@embra/reactivity";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineTool } from "../globals";
import { backgroundTool, dirTool, themeTool, viewportTool } from "../tools/index";
import type { StageStatus, StageTool, ToolShellContext } from "../types";
import { createToolUi } from "./tool-ui";
import { Toolbar } from "./toolbar.view";
import { computeToolbarLayout, type ToolbarLayoutItem } from "./toolbar-layout";

describe("computeToolbarLayout", () => {
  const sampleItems: readonly ToolbarLayoutItem[] = [
    { index: 0, slot: "start", group: 0, priority: 0, normalWidth: 90, compactWidth: 90 },
    { index: 1, slot: "start", group: 0, priority: 0, normalWidth: 28, compactWidth: 28 },
    { index: 2, slot: "start", group: 1, priority: 0, normalWidth: 44, compactWidth: 44 },
    { index: 3, slot: "start", group: 1, priority: 0, normalWidth: 60, compactWidth: 60 },
    { index: 4, slot: "center", group: 0, priority: 10, normalWidth: 250, compactWidth: 140 },
    { index: 5, slot: "end", group: 0, priority: 0, normalWidth: 64, compactWidth: 64 },
  ];

  const baseInput = {
    items: sampleItems,
    coreFullWidth: 320,
    coreCompactWidth: 220,
    overflowButtonWidth: 28,
    itemGap: 4,
    slotGap: 8,
    sepWidth: 9,
  };

  it("handles zero width, Stage 0 full, Stage 1 compact, and Stage 2 priority-plus overflow", () => {
    expect(computeToolbarLayout({ ...baseInput, availableWidth: 0 })).toEqual({
      compact: false,
      overflowed: new Set(),
    });

    // Stage 0: wide enough for normal layout
    const s0 = computeToolbarLayout({ ...baseInput, availableWidth: 1100 });
    expect(s0.compact).toBe(false);
    expect(s0.overflowed.size).toBe(0);

    // Stage 1: too narrow for normal (~900px), fits in compact (~680px)
    const s1 = computeToolbarLayout({ ...baseInput, availableWidth: 740 });
    expect(s1.compact).toBe(true);
    expect(s1.overflowed.size).toBe(0);

    // Stage 2: overflows end first, then trailing start items, preserving high-priority center viewport
    const s2 = computeToolbarLayout({ ...baseInput, availableWidth: 560 });
    expect(s2.compact).toBe(true);
    expect(s2.overflowed.has(5)).toBe(true); // end overflows first
    expect(s2.overflowed.has(4)).toBe(false); // center priority=10 kept

    // Very narrow: overflows all user items when even highest-priority item won't fit alongside core + overflow button
    const sTiny = computeToolbarLayout({ ...baseInput, availableWidth: 300 });
    expect(sTiny.compact).toBe(true);
    expect(sTiny.overflowed.size).toBe(sampleItems.length);

    // Same priority tie-break across center -> start -> end & multiple end groups
    const tied: readonly ToolbarLayoutItem[] = [
      { index: 0, slot: "end", group: 0, priority: 0, normalWidth: 80, compactWidth: 80 },
      { index: 1, slot: "start", group: 0, priority: 0, normalWidth: 80, compactWidth: 80 },
      { index: 2, slot: "center", group: 0, priority: 0, normalWidth: 80, compactWidth: 80 },
      { index: 3, slot: "end", group: 1, priority: 0, normalWidth: 80, compactWidth: 80 },
    ];
    const sTied = computeToolbarLayout({
      ...baseInput,
      items: tied,
      availableWidth: 460,
    });
    expect(sTied.compact).toBe(true);
    expect(sTied.overflowed.has(2)).toBe(false); // center kept first
    expect(sTied.overflowed.has(1)).toBe(false); // start kept second
    expect(sTied.overflowed.has(0)).toBe(true); // end overflows first
    expect(sTied.overflowed.has(3)).toBe(true);

    // No end items & no overflow (exercises endUserWidth === 0 && !hasOverflowBtn)
    const startOnly: readonly ToolbarLayoutItem[] = [
      { index: 0, slot: "start", group: 0, priority: 0, normalWidth: 80, compactWidth: 80 },
    ];
    expect(computeToolbarLayout({ ...baseInput, items: startOnly, availableWidth: 600 })).toEqual({
      compact: false,
      overflowed: new Set(),
    });

    // High-priority end item kept inline while low-priority start item overflows (endUserWidth > 0 && hasOverflowBtn)
    const highEnd: readonly ToolbarLayoutItem[] = [
      { index: 0, slot: "start", group: 0, priority: 0, normalWidth: 200, compactWidth: 200 },
      { index: 1, slot: "end", group: 0, priority: 10, normalWidth: 80, compactWidth: 80 },
    ];
    const sHighEnd = computeToolbarLayout({ ...baseInput, items: highEnd, availableWidth: 400 });
    expect(sHighEnd.overflowed.has(0)).toBe(true);
    expect(sHighEnd.overflowed.has(1)).toBe(false);
  });
});

describe("Toolbar responsive compact & overflow menu integration", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("transitions smoothly across normal -> compact -> overflow -> normal and supports native & fallback popovers", () => {
    type ObsCallback = (entries: ResizeObserverEntry[]) => void;
    let resizeCb: ObsCallback | null = null;
    class MockResizeObserver {
      constructor(cb: ObsCallback) {
        resizeCb = cb;
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal("ResizeObserver", MockResizeObserver);

    const ui = createToolUi();
    const globals$ = writable<Record<string, unknown>>({ styles: "styled", theme: "light", dir: "ltr" });
    const viewportWidth$ = writable<number | null>(null);
    const viewportHeight$ = writable<number | null>(null);
    const fallbackCompact$ = writable(false);
    const status$ = writable<StageStatus>({
      stage: "demo",
      scene: "Main",
      globals: {},
      viewport: { width: 768, height: 540 },
      mounted: true,
      controls: {},
      errors: [],
      leakTracking: "active",
      leakCount: null,
      leaks: null,
    });

    const getToolContext = (tool: StageTool<any>, compact$?: Readable<boolean>): ToolShellContext<any> => ({
      value$: derived(globals$, (g) => g[tool.id]),
      set: (val) => globals$.set({ ...globals$.get(), [tool.id]: val }),
      reset: () => {},
      getGlobal: (id) => globals$.get()[id],
      setGlobal: (id, val) => globals$.set({ ...globals$.get(), [id]: val }),
      viewportWidth$,
      viewportHeight$,
      setViewport: (w) => viewportWidth$.set(w),
      status$,
      compact$: compact$ ?? fallbackCompact$,
      ui,
    });

    const extraEnd = defineTool({
      id: "extra",
      render: () => el("button", { type: "button", className: "btn" }, "Extra"),
    });

    const toolbarView = Toolbar({
      toolbar: {
        start: [
          [
            themeTool([
              { id: "light", label: "Light" },
              { id: "dark", label: "Dark" },
              { id: "unstyled", label: "Unstyled" },
            ]),
            backgroundTool([
              { id: "default", label: "Default" },
              { id: "grid", label: "Grid", grid: true },
            ]),
          ],
          [dirTool()],
        ],
        center: [viewportTool()],
        end: [extraEnd],
      },
      getToolContext,
      status$,
      inspectorOpen$: writable(true),
      copied$: writable(false),
      canvasUrl$: writable("?canvas=1"),
      onCopy: () => {},
      onOpenInspector: () => {},
      onToggleInspector: () => {},
    });

    const host = document.createElement("div");
    const stop = mount(host, toolbarView);
    const header = toolbarView.el;

    const widthForEl = (node: Element): number => {
      if (node.classList.contains("toolbar-core")) {
        const pill = node.querySelector(".status-pill") as HTMLElement | null;
        return pill && !pill.hidden ? 175 : 105;
      }
      const id = node.getAttribute("data-tool-id");
      if (id === "viewport") {
        return node.querySelector("select") ? 130 : 250;
      }
      if (id === "theme") return 80;
      if (id === "bg") return 28;
      if (id === "dir") return 44;
      if (id === "extra") return 64;
      return 0;
    };

    for (const node of header.querySelectorAll(".toolbar-core, .toolbar-item, button")) {
      vi.spyOn(node, "getBoundingClientRect").mockImplementation(() => {
        const w = widthForEl(node);
        return {
          width: w,
          height: 28,
          top: 0,
          left: 0,
          bottom: 34,
          right: 600,
          x: 0,
          y: 0,
          toJSON: () => ({}),
        } as DOMRect;
      });
    }

    const triggerWidth = (w: number) => {
      resizeCb?.([{ target: header, contentRect: { width: w, height: 40 } } as unknown as ResizeObserverEntry]);
      flush();
    };

    // 0 width ignored
    triggerWidth(0);

    // Stage 0: wide -> segmented pills, no overflow
    triggerWidth(1000);
    const overflowBtn = header.querySelector('button[aria-label="More tools"]') as HTMLButtonElement;
    const popover = header.querySelector(".toolbar-overflow-menu") as HTMLElement;
    expect(overflowBtn.hidden).toBe(true);
    expect(header.querySelector(".segmented")).not.toBeNull();

    // Stage 1: medium -> compact select viewport, no overflow
    triggerWidth(520);
    expect(overflowBtn.hidden).toBe(true);
    expect(header.querySelector('select[aria-label="Viewport"]')).not.toBeNull();

    // Status badge appearing dynamically triggers recompute at current width
    status$.set({
      ...status$.get(),
      errors: [{ source: "error", message: "boom" }],
    });
    flush();
    expect(overflowBtn.hidden).toBe(false);
    status$.set({
      ...status$.get(),
      errors: [],
    });
    flush();
    expect(overflowBtn.hidden).toBe(true);

    // Stage 2: narrow -> end & trailing start items overflow into popover
    triggerWidth(360);
    expect(overflowBtn.hidden).toBe(false);
    expect(popover.querySelector('[data-tool-id="extra"]')).not.toBeNull();
    expect(popover.querySelector('[data-tool-id="dir"]')).not.toBeNull();

    // Re-trigger at same narrow width (exercises already-in-popover & already-measured branches)
    triggerWidth(350);
    expect(popover.querySelector('[data-tool-id="dir"]')).not.toBeNull();

    // Fallback popover toggle (jsdom has no togglePopover/hidePopover)
    overflowBtn.click();
    flush();
    expect(popover.hasAttribute("data-open")).toBe(true);
    expect(overflowBtn.getAttribute("aria-expanded")).toBe("true");
    overflowBtn.click();
    flush();
    expect(popover.hasAttribute("data-open")).toBe(false);

    // Open again, then widen back to Stage 0 -> closes fallback popover and restores all items inline
    overflowBtn.click();
    flush();
    triggerWidth(1000);
    expect(overflowBtn.hidden).toBe(true);
    expect(popover.hasAttribute("data-open")).toBe(false);
    expect(header.querySelector('.toolbar-slot-start [data-tool-id="dir"]')).not.toBeNull();
    expect(header.querySelector(".segmented")).not.toBeNull();

    // Native popover API path (togglePopover, toggle event, hidePopover including throw guard)
    const togglePopover = vi.fn(() => {
      const evt = new Event("toggle") as ToggleEvent;
      Object.defineProperty(evt, "newState", { value: "open" });
      popover.dispatchEvent(evt);
    });
    const hidePopover = vi.fn(() => {
      throw new Error("already hidden");
    });
    Object.defineProperty(popover, "togglePopover", { value: togglePopover, configurable: true });
    Object.defineProperty(popover, "hidePopover", { value: hidePopover, configurable: true });

    triggerWidth(360);
    overflowBtn.click();
    flush();
    expect(togglePopover).toHaveBeenCalledTimes(1);
    expect(overflowBtn.getAttribute("aria-expanded")).toBe("true");

    // Widen -> invokes native hidePopover (catches throw cleanly)
    triggerWidth(1000);
    expect(hidePopover).toHaveBeenCalledTimes(1);

    // Zero-width element & core measurement skipped safely
    const zeroCore = header.querySelector(".toolbar-core") as HTMLElement;
    vi.spyOn(zeroCore, "getBoundingClientRect").mockReturnValueOnce({
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect);
    const zeroBtn = header.querySelector('.toolbar-slot-start [data-tool-id="theme"]') as HTMLElement;
    vi.spyOn(zeroBtn, "getBoundingClientRect").mockReturnValue({
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      bottom: 0,
      right: 0,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect);
    triggerWidth(1000);

    // Fallback viewport width when defaultView is null
    const origDefaultView = Object.getOwnPropertyDescriptor(Document.prototype, "defaultView");
    Object.defineProperty(overflowBtn.ownerDocument, "defaultView", { value: null, configurable: true });
    triggerWidth(360);
    overflowBtn.click();
    if (origDefaultView) {
      Object.defineProperty(overflowBtn.ownerDocument, "defaultView", origDefaultView);
    }

    stop();
  });
});
