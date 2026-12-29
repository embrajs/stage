import { flush, scope, writable } from "embra";
import { isView, mount, view } from "embra/dom";
import { describe, expect, it, vi } from "vitest";
import { createToolUi } from "../shell/tool-ui";
import type { StageColorScheme, StageStatus, ToolCanvasContext, ToolShellContext } from "../types";
import { backgroundTool, dirTool, localeTool, themeTool, viewportTool } from "./index";

function makeCanvasCtx(initialScheme: StageColorScheme = "light") {
  const doc = document.implementation.createHTMLDocument("tool-test");
  const colorScheme$ = writable<StageColorScheme>(initialScheme);
  const s = scope();
  const ctx: ToolCanvasContext = {
    window: { document: doc } as unknown as Window,
    document: doc,
    stage: "demo",
    scene: "Main",
    colorScheme$,
    scope: s,
  };
  return Object.assign(ctx, { colorScheme$, ownedScope: s });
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

    // Default light/dark renders select with THEME heading, sun/moon icons, and no toolbar chevron
    const { ctx, value$ } = makeShellCtx<"light" | "dark">("light");
    const host = document.createElement("div");
    const stop = mount(host, tool.render(ctx));
    const sel = host.querySelector("select") as HTMLSelectElement;
    expect(sel.getAttribute("aria-label")).toBe("Theme");
    expect(host.querySelector("optgroup legend")?.textContent).toBe("Theme");
    expect(host.querySelector(".select-chevron")).toBeNull();
    expect(host.querySelector(".select-icon .i-lucide-sun")).not.toBeNull();
    sel.value = "dark";
    sel.dispatchEvent(new Event("change"));
    flush();
    expect(value$.get()).toBe("dark");
    expect(host.querySelector(".select-icon .i-lucide-moon")).not.toBeNull();
    sel.value = "light";
    sel.dispatchEvent(new Event("change"));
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
    const reloadFn = multiTool.reload as (
      from: string,
      to: string,
      ctx: { readonly colorScheme: StageColorScheme },
    ) => boolean;
    expect(reloadFn("light", "dark", { colorScheme: "light" })).toBe(false); // shared load -> instant
    expect(reloadFn("light", "unstyled", { colorScheme: "light" })).toBe(true); // leaving CSS -> reload
    expect(reloadFn("light", "alt", { colorScheme: "light" })).toBe(true); // switching CSS -> reload
    expect(reloadFn("unstyled", "light", { colorScheme: "light" })).toBe(false); // entering CSS from clean iframe -> no reload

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

    // attr: null + colorScheme: false (custom 2-item string list renders select with default trigger icon and plain text options)
    const noAttrTool = themeTool(["light", "dark"] as const, { attr: null, colorScheme: false });
    const canvas3 = makeCanvasCtx();
    const cNoAttr = await noAttrTool.apply?.("dark", canvas3);
    expect(canvas3.document.documentElement.getAttribute("data-theme")).toBeNull();
    expect(canvas3.document.documentElement.style.colorScheme).toBe("");
    if (typeof cNoAttr === "function") cNoAttr();
    const { ctx: naCtx } = makeShellCtx<"light" | "dark">("light");
    const naHost = document.createElement("div");
    const naStop = mount(naHost, noAttrTool.render(naCtx));
    expect(naHost.querySelector(".select-icon .i-lucide-eclipse")).not.toBeNull();
    expect(naHost.querySelector(".select-option-icon")).toBeNull();
    naStop();

    const plainThemes = themeTool(["ocean", "forest", "desert"] as const, { icon: null });
    const { ctx: ptCtx } = makeShellCtx<"ocean" | "forest" | "desert">("ocean");
    const ptHost = document.createElement("div");
    const ptStop = mount(ptHost, plainThemes.render(ptCtx));
    expect(ptHost.querySelector(".select-icon")).toBeNull();
    expect(ptHost.querySelector(".select-option-icon")).toBeNull();
    ptStop();

    // Auto theme delegation: shorthand themeTool({ auto: true }) + explicit auto item + live matchMedia + smart reload
    const autoDefault = themeTool({ auto: true });
    expect(autoDefault.initial).toBe("auto");
    expect(autoDefault.parse?.("auto")).toEqual({ ok: true, value: "auto" });
    const { ctx: aCtx } = makeShellCtx<"light" | "dark" | "auto">("auto");
    const aHost = document.createElement("div");
    const aStop = mount(aHost, autoDefault.render(aCtx));
    expect(aHost.querySelector("optgroup legend")?.textContent).toBe("Theme");
    expect(aHost.querySelector(".select-icon .i-lucide-eclipse")).not.toBeNull();
    aStop();

    let resolveSlowLoad!: () => void;
    const slowLoad = vi.fn(
      () =>
        new Promise<void>((res) => {
          resolveSlowLoad = res;
        }),
    );
    const sharedLoad = vi.fn(async () => {});
    const autoWithLoad = themeTool([
      { id: "auto", light: "day", dark: "night", icon: document.createElement("i") },
      { id: "day", label: "Day", load: sharedLoad, colorScheme: "light", icon: "<svg viewBox='0 0 16 16'></svg>" },
      { id: "night", label: "Night", load: sharedLoad, colorScheme: "dark", icon: "/night.svg" },
      { id: "slow-dark", label: "Slow Dark", load: slowLoad },
      { id: "slow-auto", label: "Slow Auto", light: "day", dark: "slow-dark" },
      { id: "broken-auto", label: "Broken Auto", light: "day", dark: "auto" },
      { id: "unstyled", label: "Unstyled" },
    ] as const);
    const { ctx: alCtx } = makeShellCtx("auto");
    const alHost = document.createElement("div");
    const alStop = mount(alHost, autoWithLoad.render(alCtx as never));
    expect(alHost.querySelector(".select-icon i")).not.toBeNull();
    expect(alHost.querySelector("option .st-icon-raw svg")).not.toBeNull();
    expect(alHost.querySelector('option img.st-icon-img[src="/night.svg"]')).not.toBeNull();
    expect(alHost.querySelectorAll("option .select-option-icon")).toHaveLength(3);
    alStop();

    const autoReload = autoWithLoad.reload as (
      from: string,
      to: string,
      ctx: { readonly colorScheme: StageColorScheme },
    ) => boolean;
    expect(autoReload("auto", "day", { colorScheme: "light" })).toBe(false);
    expect(autoReload("auto", "night", { colorScheme: "light" })).toBe(false);
    expect(autoReload("auto", "unstyled", { colorScheme: "light" })).toBe(true);
    expect(autoReload("unstyled", "auto", { colorScheme: "light" })).toBe(false);
    expect(autoReload("missing", "auto", { colorScheme: "light" })).toBe(false);
    expect(autoReload("auto", "night", { colorScheme: "dark" })).toBe(false);

    // Live colorScheme$ transitions: dark -> light -> same -> dispose
    const canvas4 = makeCanvasCtx("dark");
    const disposeAuto = await autoWithLoad.apply?.("auto", canvas4);
    expect(canvas4.document.documentElement.getAttribute("data-theme")).toBe("night");

    // Flip to light -> delegates to "day"
    canvas4.colorScheme$.set("light");
    await new Promise((r) => setTimeout(r, 10));
    expect(canvas4.document.documentElement.getAttribute("data-theme")).toBe("day");
    if (typeof disposeAuto === "function") disposeAuto();
    expect(canvas4.document.documentElement.getAttribute("data-theme")).toBeNull();

    // Same resolved target transition -> no-op
    const sameAuto = themeTool([
      { id: "auto", light: "day", dark: "day" },
      { id: "day", label: "Day" },
    ] as const);
    const disposeSame = await sameAuto.apply?.("auto", canvas4);
    canvas4.colorScheme$.set("dark");
    expect(canvas4.document.documentElement.getAttribute("data-theme")).toBe("day");
    if (typeof disposeSame === "function") disposeSame();

    // Disposing while async delegated apply is still in-flight cleans up stale result cleanly
    canvas4.colorScheme$.set("light");
    const disposeSlow = await autoWithLoad.apply?.("slow-auto", canvas4);
    expect(canvas4.document.documentElement.getAttribute("data-theme")).toBe("day");
    canvas4.colorScheme$.set("dark"); // starts async slow-dark apply
    if (typeof disposeSlow === "function") disposeSlow(); // dispose before slowLoad resolves
    resolveSlowLoad();
    await new Promise((r) => setTimeout(r, 10));
    expect(canvas4.document.documentElement.getAttribute("data-theme")).toBeNull();

    // Disposing while initial async delegated apply is in-flight cleans up without subscribing
    const canvasInitialDispose = makeCanvasCtx("dark");
    const pendingInitial = autoWithLoad.apply?.("slow-auto", canvasInitialDispose);
    canvasInitialDispose.ownedScope.dispose();
    resolveSlowLoad();
    await pendingInitial;
    expect(canvasInitialDispose.document.documentElement.getAttribute("data-theme")).toBeNull();

    // Missing/non-concrete auto targets handled safely
    canvas4.colorScheme$.set("light");
    const disposeBroken = await autoWithLoad.apply?.("broken-auto", canvas4);
    expect(canvas4.document.documentElement.getAttribute("data-theme")).toBe("day");
    canvas4.colorScheme$.set("dark"); // points to "auto" (non-concrete) -> clears active & safely returns
    expect(canvas4.document.documentElement.getAttribute("data-theme")).toBeNull();
    if (typeof disposeBroken === "function") disposeBroken();
    const disposeBrokenDark = await autoWithLoad.apply?.("broken-auto", canvas4);
    if (typeof disposeBrokenDark === "function") disposeBrokenDark();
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

    // Default 4-preset renders select with heading, swatches & icons + custom option icon
    const { ctx, value$ } = makeShellCtx<"default" | "light" | "dark" | "grid">("default");
    const host = document.createElement("div");
    const stop = mount(host, tool.render(ctx));
    const sel = host.querySelector("select") as HTMLSelectElement;
    expect(sel.getAttribute("aria-label")).toBe("Background");
    expect(host.querySelector("optgroup legend")?.textContent).toBe("Background");
    expect(host.querySelector(".select-swatch")).not.toBeNull();
    sel.value = "grid";
    sel.dispatchEvent(new Event("change"));
    expect(value$.get()).toBe("grid");
    stop();

    const customBgIcon = backgroundTool(
      [
        { id: "a", label: "A", icon: () => document.createElement("em") },
        { id: "b", label: "B", value: "#eee" },
      ],
      { icon: null },
    );
    const { ctx: cbCtx, value$: cbVal } = makeShellCtx<"a" | "b">("a");
    const cbHost = document.createElement("div");
    const cbStop = mount(cbHost, customBgIcon.render(cbCtx));
    expect(cbHost.querySelector(".select-icon em")).not.toBeNull();
    expect(cbHost.querySelector(".select-wrap")?.getAttribute("data-has-icon")).toBe("true");
    cbVal.set("b");
    flush();
    expect(cbHost.querySelector(".select-wrap")?.getAttribute("data-has-icon")).toBe("false");
    cbStop();

    // 2-item grid toggle with custom icon & null text fallback
    const gridNoIcon = backgroundTool(
      [
        { id: "default", label: "Default" },
        { id: "grid", label: "Grid", grid: true },
      ],
      { icon: null },
    );
    const { ctx: gniCtx } = makeShellCtx<"default" | "grid">("default");
    const gniHost = document.createElement("div");
    const gniStop = mount(gniHost, gridNoIcon.render(gniCtx));
    expect(gniHost.querySelector("button")?.textContent).toBe("Grid");
    gniStop();

    const gridCustomIcon = backgroundTool([
      { id: "default", label: "Default" },
      { id: "grid", label: "Grid", grid: true, icon: "swatch" },
    ]);
    const { ctx: gciCtx } = makeShellCtx<"default" | "grid">("default");
    const gciHost = document.createElement("div");
    const gciStop = mount(gciHost, gridCustomIcon.render(gciCtx));
    expect(gciHost.querySelector(".i-lucide-swatch-book")).not.toBeNull();
    gciStop();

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
    const sel = host.querySelector("select") as HTMLSelectElement;
    expect(sel.getAttribute("aria-label")).toBe("Direction");
    expect(host.querySelector("optgroup legend")?.textContent).toBe("Direction");
    expect(host.querySelector(".select-icon .i-lucide-arrow-left-right")).not.toBeNull();
    expect(sel.value).toBe("ltr");
    sel.value = "rtl";
    sel.dispatchEvent(new Event("change"));
    flush();
    expect(value$.get()).toBe("rtl");
    sel.value = "ltr";
    sel.dispatchEvent(new Event("change"));
    flush();
    expect(value$.get()).toBe("ltr");
    stop();

    const custom = dirTool({ id: "direction", initial: "rtl", label: "Dir", icon: null, priority: 2 });
    expect(custom.id).toBe("direction");
    expect(custom.priority).toBe(2);
    expect(custom.initial).toBe("rtl");
    const { ctx: cdCtx } = makeShellCtx<"ltr" | "rtl">("rtl");
    const cdHost = document.createElement("div");
    const cdStop = mount(cdHost, custom.render(cdCtx));
    expect(cdHost.querySelector(".select-icon")).toBeNull();
    cdStop();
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
    expect(host.querySelector("optgroup legend")?.textContent).toBe("Locale");
    expect(host.querySelector(".select-icon .i-lucide-globe")).not.toBeNull();
    sel.value = "zh";
    sel.dispatchEvent(new Event("change"));
    expect(value$.get()).toBe("zh");
    stop();

    // Locale icon variants: null, Node, factory, and per-option icon (plus partial option icon fallback)
    const localeIconVariants = [
      localeTool({ options: ["en", "zh"], icon: null }),
      localeTool({ options: ["en", "zh"], icon: document.createElement("i") }),
      localeTool({ options: ["en", "zh"], icon: () => document.createElement("b") }),
      localeTool({ options: [{ value: "en", label: "EN", icon: () => document.createElement("em") }, "zh"] }),
    ];
    for (const lt of localeIconVariants) {
      const { ctx: lCtx, value$: lVal } = makeShellCtx<"en" | "zh">("en");
      const lHost = document.createElement("div");
      const lStop = mount(lHost, lt.render(lCtx));
      lVal.set("zh");
      flush();
      lStop();
    }

    // ToolUi select & segmented View icon + Readable icon + heading-less branches
    const ui = createToolUi();
    const uiVal$ = writable<"a" | "b">("a");
    const uiHost = document.createElement("div");
    const dynIcon$ = writable<"sun" | null>("sun");
    const bStop = mount(uiHost, ui.button({ icon: dynIcon$, label: "Dyn", onClick: () => {} }));
    expect(uiHost.querySelector(".i-lucide-sun")).not.toBeNull();
    dynIcon$.set(null);
    flush();
    expect(uiHost.querySelector(".i-lucide-sun")).toBeNull();
    bStop();

    const viewIcon = view(() => document.createElement("span"));
    const sStop = mount(
      uiHost,
      ui.select<"a" | "b">({
        value$: uiVal$,
        icon: viewIcon,
        options: [
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ],
        ariaLabel: "Plain",
        onChange: (v) => uiVal$.set(v),
      }),
    );
    expect(uiHost.querySelector("optgroup")).toBeNull();
    sStop();

    const segStop = mount(
      uiHost,
      ui.segmented<"a" | "b">({
        value$: uiVal$,
        icon: view(() => document.createElement("span")),
        compact: true,
        options: [
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ],
        ariaLabel: "Seg",
        onChange: (v) => uiVal$.set(v),
      }),
    );
    expect(uiHost.querySelector(".select-icon")).not.toBeNull();
    segStop();

    const vpNoIcon = viewportTool({ icon: null });
    const { ctx: vniCtx, compact$: vniCompact$ } = makeShellCtx<undefined>(undefined);
    vniCompact$.set(true);
    const vniHost = document.createElement("div");
    const vniStop = mount(vniHost, vpNoIcon.render(vniCtx));
    expect(vniHost.querySelector(".select-icon")).toBeNull();
    vniStop();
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
