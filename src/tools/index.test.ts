import { isView, mount } from "@embra/dom";
import { flush, writable } from "@embra/reactivity";
import { describe, expect, it, vi } from "vitest";
import { createToolUi } from "../shell/tool-ui";
import type { StageStatus, ToolCanvasContext, ToolShellContext } from "../types";
import { dirTool, localeTool, stylesTool, themeTool, viewportTool } from "./index";

function makeCanvasCtx(): ToolCanvasContext {
  const doc = document.implementation.createHTMLDocument("tool-test");
  return {
    window: { document: doc } as unknown as Window,
    document: doc,
    stage: "demo",
    scene: "Main",
  };
}

function makeShellCtx<T>(initial: T, statusOverrides?: Partial<StageStatus>) {
  const value$ = writable<T>(initial);
  const viewportWidth$ = writable<number | null>(null);
  const viewportHeight$ = writable<number | null>(null);
  const compact$ = writable<boolean>(false);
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
    ...statusOverrides,
  });
  const setViewport = vi.fn((w: number | null, h?: number | null) => {
    viewportWidth$.set(w);
    if (h !== undefined) viewportHeight$.set(h);
  });
  const ctx: ToolShellContext<T> = {
    value$,
    set: (v) => value$.set(v),
    reset: () => value$.set(initial),
    getGlobal: () => value$.get(),
    setGlobal: (_id, v) => value$.set(v as T),
    viewportWidth$,
    viewportHeight$,
    setViewport,
    status$,
    compact$,
    ui: createToolUi(),
  };
  return { ctx, value$, viewportWidth$, viewportHeight$, status$, compact$, setViewport };
}

describe("@embra/stage/tools", () => {
  it("stylesTool parses options, sets attrs/loads lazily, reloads on change, and renders select", async () => {
    const load = vi.fn(async () => {});
    const tool = stylesTool(
      [
        { id: "unstyled", label: "Unstyled" },
        { id: "styled", label: "Styled", attrs: { "data-skin": "default" }, load },
      ],
      { id: "skin", initial: "styled", label: "Skin", priority: 5 },
    );

    expect(tool.id).toBe("skin");
    expect(tool.label).toBe("Skin");
    expect(tool.priority).toBe(5);
    expect(tool.initial).toBe("styled");
    expect(tool.reload).toBe(true);
    expect(tool.parse?.("unstyled")).toEqual({ ok: true, value: "unstyled" });
    expect(tool.parse?.("missing")).toEqual({ ok: false });
    expect(tool.parse?.(123)).toEqual({ ok: false });

    const canvas = makeCanvasCtx();
    await tool.apply?.("styled", canvas);
    expect(canvas.document.documentElement.getAttribute("data-skin")).toBe("default");
    expect(load).toHaveBeenCalledTimes(1);
    await tool.apply?.("unstyled", canvas);
    await tool.apply?.("nonexistent", canvas);

    const { ctx, value$ } = makeShellCtx("styled");
    const host = document.createElement("div");
    const rendered = tool.render(ctx);
    expect(isView(rendered)).toBe(true);
    const stop = mount(host, rendered);
    const sel = host.querySelector("select") as HTMLSelectElement;
    expect(sel.getAttribute("aria-label")).toBe("Skin");
    sel.value = "unstyled";
    sel.dispatchEvent(new Event("change"));
    expect(value$.get()).toBe("unstyled");
    stop();

    const defaultTool = stylesTool([{ id: "a", label: "A" }]);
    expect(defaultTool.id).toBe("styles");
    expect(defaultTool.initial).toBe("a");
  });

  it("themeTool supports default light/dark toggle, custom 2-option toggle, multi-option select, classes, and cleanup", async () => {
    const customCleanup = vi.fn();
    const customApply = vi.fn(() => customCleanup);
    const tool = themeTool({ classPrefix: "theme-", apply: customApply });
    expect(tool.id).toBe("theme");
    expect(tool.initial).toBe("light");
    expect(tool.reload).toBeUndefined();
    expect(tool.parse?.("dark")).toEqual({ ok: true, value: "dark" });
    expect(tool.parse?.("invalid")).toEqual({ ok: false });

    const canvas = makeCanvasCtx();
    const cleanup1 = await tool.apply?.("dark", canvas);
    expect(canvas.document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(canvas.document.documentElement.classList.contains("theme-dark")).toBe(true);
    expect(customApply).toHaveBeenCalledWith("dark", canvas);

    // Dispose cleans up attr, class, and user cleanup
    if (typeof cleanup1 === "function") cleanup1();
    expect(customCleanup).toHaveBeenCalledTimes(1);
    expect(canvas.document.documentElement.getAttribute("data-theme")).toBeNull();
    expect(canvas.document.documentElement.classList.contains("theme-dark")).toBe(false);

    // If attr was externally changed before cleanup, does not clobber new attr
    const cleanup2 = await tool.apply?.("light", canvas);
    canvas.document.documentElement.setAttribute("data-theme", "override");
    if (typeof cleanup2 === "function") cleanup2();
    expect(canvas.document.documentElement.getAttribute("data-theme")).toBe("override");

    // Default toggle UI renders sun/moon and toggles light <-> dark
    const { ctx, value$ } = makeShellCtx<"light" | "dark">("light");
    const host = document.createElement("div");
    const stop = mount(host, tool.render(ctx));
    const btn = host.querySelector("button") as HTMLButtonElement;
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    btn.click();
    flush();
    expect(value$.get()).toBe("dark");
    expect(btn.getAttribute("aria-pressed")).toBe("true");
    btn.click();
    flush();
    expect(value$.get()).toBe("light");
    stop();

    // Custom 2-option label toggle + attr: null
    const contrastTool = themeTool({
      id: "contrast",
      options: ["normal", "high"] as const,
      attr: null,
      label: "Contrast",
      priority: 3,
    });
    expect(contrastTool.priority).toBe(3);
    const canvas2 = makeCanvasCtx();
    const cleanup3 = await contrastTool.apply?.("high", canvas2);
    expect(canvas2.document.documentElement.getAttribute("data-theme")).toBeNull();
    if (typeof cleanup3 === "function") cleanup3();

    const { ctx: c2, value$: v2 } = makeShellCtx<"normal" | "high">("normal");
    const host2 = document.createElement("div");
    const stop2 = mount(host2, contrastTool.render(c2));
    const btn2 = host2.querySelector("button") as HTMLButtonElement;
    expect(btn2.textContent).toBe("normal");
    btn2.click();
    flush();
    expect(v2.get()).toBe("high");
    stop2();

    // Multi-option (>2) renders select
    const multiTool = themeTool({ options: ["light", "dark", "sepia"] as const, initial: "sepia" });
    const { ctx: c3, value$: v3 } = makeShellCtx<"light" | "dark" | "sepia">("sepia");
    const host3 = document.createElement("div");
    const stop3 = mount(host3, multiTool.render(c3));
    const sel3 = host3.querySelector("select") as HTMLSelectElement;
    sel3.value = "dark";
    sel3.dispatchEvent(new Event("change"));
    expect(v3.get()).toBe("dark");
    stop3();
  });

  it("dirTool toggles ltr/rtl, updates html[dir], and cleans up cleanly", async () => {
    const tool = dirTool();
    expect(tool.id).toBe("dir");
    expect(tool.initial).toBe("ltr");
    expect(tool.parse?.("rtl")).toEqual({ ok: true, value: "rtl" });
    expect(tool.parse?.("bad")).toEqual({ ok: false });

    const canvas = makeCanvasCtx();
    const cleanup = await tool.apply?.("rtl", canvas);
    expect(canvas.document.documentElement.getAttribute("dir")).toBe("rtl");
    if (typeof cleanup === "function") cleanup();
    expect(canvas.document.documentElement.getAttribute("dir")).toBeNull();

    const cleanup2 = await tool.apply?.("ltr", canvas);
    canvas.document.documentElement.setAttribute("dir", "auto");
    if (typeof cleanup2 === "function") cleanup2();
    expect(canvas.document.documentElement.getAttribute("dir")).toBe("auto");

    const { ctx, value$ } = makeShellCtx<"ltr" | "rtl">("ltr");
    const host = document.createElement("div");
    const stop = mount(host, tool.render(ctx));
    const btn = host.querySelector("button") as HTMLButtonElement;
    expect(btn.textContent).toBe("LTR");
    btn.click();
    flush();
    expect(value$.get()).toBe("rtl");
    expect(btn.textContent).toBe("RTL");
    btn.click();
    flush();
    expect(value$.get()).toBe("ltr");
    stop();

    const custom = dirTool({ id: "direction", initial: "rtl", label: "Dir", priority: 2 });
    expect(custom.id).toBe("direction");
    expect(custom.priority).toBe(2);
    expect(custom.initial).toBe("rtl");
  });

  it("localeTool updates html[lang], invokes custom apply/cleanup, and renders select", async () => {
    const cleanup = vi.fn();
    const applyFn = vi.fn(async () => cleanup);
    const tool = localeTool({
      options: ["en", { value: "zh", label: "中文" }],
      initial: "en",
      apply: applyFn,
    });
    expect(tool.id).toBe("locale");
    expect(tool.parse?.("zh")).toEqual({ ok: true, value: "zh" });
    expect(tool.parse?.("fr")).toEqual({ ok: false });

    const canvas = makeCanvasCtx();
    const dispose1 = await tool.apply?.("zh", canvas);
    expect(canvas.document.documentElement.getAttribute("lang")).toBe("zh");
    expect(applyFn).toHaveBeenCalledWith("zh", canvas);
    if (typeof dispose1 === "function") dispose1();
    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(canvas.document.documentElement.getAttribute("lang")).toBeNull();

    const dispose2 = await tool.apply?.("en", canvas);
    canvas.document.documentElement.setAttribute("lang", "de");
    if (typeof dispose2 === "function") dispose2();
    expect(canvas.document.documentElement.getAttribute("lang")).toBe("de");

    const noAttrTool = localeTool({
      id: "lang",
      options: ["en", "ja"],
      setLangAttr: false,
      label: "Language",
      priority: 4,
    });
    expect(noAttrTool.priority).toBe(4);
    const dispose3 = await noAttrTool.apply?.("ja", canvas);
    expect(canvas.document.documentElement.getAttribute("lang")).toBe("de");
    if (typeof dispose3 === "function") dispose3();

    const { ctx, value$ } = makeShellCtx<"en" | "zh">("en");
    const host = document.createElement("div");
    const stop = mount(host, tool.render(ctx));
    const sel = host.querySelector("select") as HTMLSelectElement;
    sel.value = "zh";
    sel.dispatchEvent(new Event("change"));
    expect(value$.get()).toBe("zh");
    stop();
  });

  it("viewportTool renders default/custom presets, adapts to compact select, forwards width/height, and toggles readout", () => {
    const tool = viewportTool();
    expect(tool.id).toBe("viewport");
    expect(tool.priority).toBe(10);
    expect(tool.initial).toBeUndefined();

    const { ctx, setViewport, status$, compact$, viewportWidth$ } = makeShellCtx<undefined>(undefined);
    const host = document.createElement("div");
    const stop = mount(host, tool.render(ctx));
    const buttons = Array.from(host.querySelectorAll("button"));
    expect(buttons.map((b) => b.textContent)).toEqual(["Full", "375", "768", "1024"]);
    expect(host.querySelector(".viewport-readout")?.textContent).toBe("768×540");

    buttons[1].click();
    expect(setViewport).toHaveBeenCalledWith(375, undefined);

    // Compact density collapses presets to native <select> with custom width fallback
    compact$.set(true);
    flush();
    const compactSelect = host.querySelector('select[aria-label="Viewport"]') as HTMLSelectElement;
    expect(compactSelect).not.toBeNull();
    viewportWidth$.set(null);
    flush();
    expect(compactSelect.value).toBe("0");
    viewportWidth$.set(512);
    flush();
    expect(compactSelect.value).toBe("__custom__");
    expect(compactSelect.querySelector('option[value="__custom__"]')?.textContent).toBe("512");
    compactSelect.value = "2";
    compactSelect.dispatchEvent(new Event("change"));
    expect(setViewport).toHaveBeenCalledWith(768, undefined);
    compact$.set(false);
    flush();

    status$.set({ ...status$.get(), viewport: { width: 0, height: 0 } });
    flush();
    expect(host.querySelector(".viewport-readout")?.textContent).toBe("—");
    stop();

    const custom = viewportTool({
      id: "vp",
      presets: [{ label: "Mobile", width: 390, height: 844 }, 1280],
      showReadout: false,
      label: "Custom VP",
      priority: 20,
    });
    expect(custom.priority).toBe(20);
    const host2 = document.createElement("div");
    const stop2 = mount(host2, custom.render(ctx));
    const btns2 = Array.from(host2.querySelectorAll("button"));
    expect(btns2.map((b) => b.textContent)).toEqual(["Mobile", "1280"]);
    expect(host2.querySelector(".viewport-readout")).toBeNull();
    btns2[0].click();
    expect(setViewport).toHaveBeenCalledWith(390, 844);
    stop2();
  });
});
