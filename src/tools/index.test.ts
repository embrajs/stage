import { isView, mount } from "@embra/dom";
import { flush, writable } from "@embra/reactivity";
import { describe, expect, it, vi } from "vitest";
import { createToolUi } from "../shell/tool-ui";
import type { StageStatus, ToolCanvasContext, ToolShellContext } from "../types";
import { backgroundTool, dirTool, localeTool, themeTool, viewportTool } from "./index";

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
  it("themeTool supports default light/dark toggle, multi-theme with lazy CSS load & smart reload, attrs/classes/colorScheme, and cleanup", async () => {
    const customCleanup = vi.fn();
    const customApply = vi.fn(() => customCleanup);
    const tool = themeTool({ classPrefix: "theme-", apply: customApply });
    expect(tool.id).toBe("theme");
    expect(tool.label).toBe("Theme");
    expect(tool.initial).toBe("light");
    expect(tool.reload).toBeUndefined();
    expect(tool.parse?.("dark")).toEqual({ ok: true, value: "dark" });
    expect(tool.parse?.("invalid")).toEqual({ ok: false });
    expect(tool.parse?.(123)).toEqual({ ok: false });

    const canvas = makeCanvasCtx();
    const cleanup1 = await tool.apply?.("dark", canvas);
    expect(canvas.document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(canvas.document.documentElement.classList.contains("theme-dark")).toBe(true);
    expect(canvas.document.documentElement.style.colorScheme).toBe("dark");
    expect(customApply).toHaveBeenCalledWith("dark", canvas);

    // Dispose cleans up attr, class, colorScheme, and user cleanup
    if (typeof cleanup1 === "function") cleanup1();
    expect(customCleanup).toHaveBeenCalledTimes(1);
    expect(canvas.document.documentElement.getAttribute("data-theme")).toBeNull();
    expect(canvas.document.documentElement.classList.contains("theme-dark")).toBe(false);
    expect(canvas.document.documentElement.style.colorScheme).toBe("");

    // If attr was externally changed before cleanup, does not clobber new attr; unknown value no-ops
    await tool.apply?.("missing" as "light", canvas);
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

    // Multi-theme with shared load + unstyled + attrs + className + item apply + smart reload
    const loadMain = vi.fn(async () => {});
    const loadAlt = vi.fn(async () => {});
    const itemCleanup = vi.fn();
    const multiTool = themeTool(
      [
        {
          id: "light",
          label: "Light",
          load: loadMain,
          attrs: { "data-skin": "default", "data-existing": "replaced" },
          className: "  skin-a   skin-b ",
          apply: () => itemCleanup,
        },
        { id: "dark", label: "Dark", load: loadMain, className: "   " },
        { id: "alt", load: loadAlt, colorScheme: "dark" },
        { id: "unstyled", label: "Unstyled" },
        "sepia",
      ] as const,
      { id: "appearance", initial: "light", label: "Appearance", priority: 5 },
    );

    expect(multiTool.id).toBe("appearance");
    expect(multiTool.label).toBe("Appearance");
    expect(multiTool.priority).toBe(5);
    expect(multiTool.initial).toBe("light");
    expect(typeof multiTool.reload).toBe("function");
    const reloadFn = multiTool.reload as (from: string, to: string) => boolean;
    expect(reloadFn("light", "dark")).toBe(false); // shared load -> instant
    expect(reloadFn("light", "unstyled")).toBe(true); // leaving CSS -> reload
    expect(reloadFn("light", "alt")).toBe(true); // switching CSS -> reload
    expect(reloadFn("unstyled", "light")).toBe(false); // entering CSS from clean iframe -> no reload

    const canvas2 = makeCanvasCtx();
    canvas2.document.documentElement.setAttribute("data-existing", "orig");
    const cLight = await multiTool.apply?.("light", canvas2);
    expect(loadMain).toHaveBeenCalledTimes(1);
    expect(canvas2.document.documentElement.getAttribute("data-skin")).toBe("default");
    expect(canvas2.document.documentElement.getAttribute("data-existing")).toBe("replaced");
    expect(canvas2.document.documentElement.classList.contains("skin-a")).toBe(true);
    expect(canvas2.document.documentElement.classList.contains("skin-b")).toBe(true);
    expect(canvas2.document.documentElement.style.colorScheme).toBe("light");
    if (typeof cLight === "function") cLight();
    expect(itemCleanup).toHaveBeenCalledTimes(1);
    expect(canvas2.document.documentElement.getAttribute("data-skin")).toBeNull();
    expect(canvas2.document.documentElement.getAttribute("data-existing")).toBe("orig");
    expect(canvas2.document.documentElement.classList.contains("skin-a")).toBe(false);

    // Explicit colorScheme on non-light/dark id + empty className + unstyled leaves colorScheme untouched
    const cDark = await multiTool.apply?.("dark", canvas2);
    if (typeof cDark === "function") cDark();
    const cAlt = await multiTool.apply?.("alt", canvas2);
    expect(canvas2.document.documentElement.style.colorScheme).toBe("dark");
    if (typeof cAlt === "function") cAlt();
    const cUnstyled = await multiTool.apply?.("unstyled", canvas2);
    expect(canvas2.document.documentElement.style.colorScheme).toBe("");
    if (typeof cUnstyled === "function") cUnstyled();

    // Renders select for >2 themes
    const { ctx: c3, value$: v3 } = makeShellCtx<"light" | "dark" | "alt" | "unstyled" | "sepia">("light");
    const host3 = document.createElement("div");
    const rendered3 = multiTool.render(c3);
    expect(isView(rendered3)).toBe(true);
    const stop3 = mount(host3, rendered3);
    const sel3 = host3.querySelector("select") as HTMLSelectElement;
    expect(sel3.getAttribute("aria-label")).toBe("Appearance");
    sel3.value = "unstyled";
    sel3.dispatchEvent(new Event("change"));
    expect(v3.get()).toBe("unstyled");
    stop3();

    // attr: null + colorScheme: false
    const noAttrTool = themeTool(["light", "dark"] as const, { attr: null, colorScheme: false });
    const canvas3 = makeCanvasCtx();
    const cNoAttr = await noAttrTool.apply?.("dark", canvas3);
    expect(canvas3.document.documentElement.getAttribute("data-theme")).toBeNull();
    expect(canvas3.document.documentElement.style.colorScheme).toBe("");
    if (typeof cNoAttr === "function") cNoAttr();
  });

  it("backgroundTool supports default select presets, solid colors, checkerboard grid, 2-item grid toggle, and cleanup", async () => {
    const tool = backgroundTool();
    expect(tool.id).toBe("bg");
    expect(tool.label).toBe("Background");
    expect(tool.initial).toBe("default");
    expect(tool.parse?.("grid")).toEqual({ ok: true, value: "grid" });
    expect(tool.parse?.("nope")).toEqual({ ok: false });
    expect(tool.parse?.(123)).toEqual({ ok: false });

    const canvas = makeCanvasCtx();
    // default & unknown values no-op cleanly
    expect(tool.apply?.("default", canvas)).toBeUndefined();
    expect(tool.apply?.("missing" as "default", canvas)).toBeUndefined();

    // solid background sets inline body background and restores on cleanup
    canvas.document.body.style.background = "rgb(1, 2, 3)";
    const disposeDark = tool.apply?.("dark", canvas);
    expect(canvas.document.body.style.background).toContain("rgb(22, 22, 22)");
    if (typeof disposeDark === "function") disposeDark();
    expect(canvas.document.body.style.background).toContain("rgb(1, 2, 3)");

    // default checkerboard grid applies light base + 16px tiles and restores on cleanup
    canvas.document.body.style.background = "";
    const disposeGrid = tool.apply?.("grid", canvas);
    expect(canvas.document.body.style.backgroundColor).toBe("rgb(255, 255, 255)");
    expect(canvas.document.body.style.backgroundImage).toContain("linear-gradient");
    expect(canvas.document.body.style.backgroundSize).toBe("16px 16px");
    if (typeof disposeGrid === "function") disposeGrid();
    expect(canvas.document.body.style.backgroundImage).toBe("");

    // Default 4-preset renders select
    const { ctx, value$ } = makeShellCtx<"default" | "light" | "dark" | "grid">("default");
    const host = document.createElement("div");
    const stop = mount(host, tool.render(ctx));
    const sel = host.querySelector("select") as HTMLSelectElement;
    expect(sel.getAttribute("aria-label")).toBe("Background");
    sel.value = "grid";
    sel.dispatchEvent(new Event("change"));
    expect(value$.get()).toBe("grid");
    stop();

    // 2-item default/grid config renders crisp icon toggle + supports custom grid base color & size
    const gridOnly = backgroundTool(
      [{ id: "none" }, { id: "checker", label: "Checker", value: "#181818", grid: true, gridSize: 20 }] as const,
      { id: "backdrop", label: "Backdrop", priority: 4 },
    );
    expect(gridOnly.id).toBe("backdrop");
    expect(gridOnly.priority).toBe(4);
    expect(gridOnly.initial).toBe("none");

    const disposeCustomGrid = gridOnly.apply?.("checker", canvas);
    expect(canvas.document.body.style.backgroundColor).toBe("rgb(24, 24, 24)");
    expect(canvas.document.body.style.backgroundSize).toBe("20px 20px");
    if (typeof disposeCustomGrid === "function") disposeCustomGrid();

    const { ctx: gCtx, value$: gVal } = makeShellCtx<"none" | "checker">("none");
    const host2 = document.createElement("div");
    const stop2 = mount(host2, gridOnly.render(gCtx));
    const btn = host2.querySelector("button") as HTMLButtonElement;
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    btn.click();
    flush();
    expect(gVal.get()).toBe("checker");
    expect(btn.getAttribute("aria-pressed")).toBe("true");
    btn.click();
    flush();
    expect(gVal.get()).toBe("none");
    stop2();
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
