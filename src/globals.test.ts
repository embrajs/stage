import { el, mount, view } from "@embra/dom";
import { flush, writable } from "@embra/reactivity";
import { describe, expect, it, vi } from "vitest";
import {
  coerceGlobalValue,
  collectStatefulTools,
  defineTool,
  diffNonDefaultGlobals,
  getBaselineGlobals,
  isValidViewportConfig,
  normalizeSlotGroups,
  normalizeViewportConfig,
  parseGlobalsFromRaw,
  resolveGlobals,
  serializeGlobalValue,
} from "./globals";
import { createToolUi } from "./shell/tool-ui";

describe("globals, slots, viewport normalization & tool UI primitives", () => {
  it("normalizes and validates viewport configurations", () => {
    expect(normalizeViewportConfig()).toEqual({ width: null, height: null });
    expect(normalizeViewportConfig(null)).toEqual({ width: null, height: null });
    expect(normalizeViewportConfig(375.4)).toEqual({ width: 375, height: null });
    expect(normalizeViewportConfig(0)).toEqual({ width: null, height: null });
    expect(normalizeViewportConfig({ width: 800, height: 600 })).toEqual({ width: 800, height: 600 });
    expect(normalizeViewportConfig({ width: null, height: -5 })).toEqual({ width: null, height: null });

    expect(isValidViewportConfig(375)).toBe(true);
    expect(isValidViewportConfig(0)).toBe(false);
    expect(isValidViewportConfig(Number.NaN)).toBe(false);
    expect(isValidViewportConfig(null)).toBe(false);
    expect(isValidViewportConfig("375")).toBe(false);
    expect(isValidViewportConfig({ width: 375, height: null })).toBe(true);
    expect(isValidViewportConfig({ width: 375, height: 600 })).toBe(true);
    expect(isValidViewportConfig({ width: -1 })).toBe(false);
    expect(isValidViewportConfig({ height: "bad" })).toBe(false);
  });

  it("normalizes slot groups and detects duplicate stateful tool IDs", () => {
    const a = defineTool({ id: "a", render: () => null });
    const b = defineTool({ id: "b", initial: "x", render: () => null });
    const c = defineTool({ id: "c", initial: 1, render: () => null });

    expect(normalizeSlotGroups(undefined)).toEqual([]);
    expect(normalizeSlotGroups([])).toEqual([]);
    expect(normalizeSlotGroups([a, b])).toEqual([[a, b]]);
    expect(normalizeSlotGroups([[a], [], [b, c]])).toEqual([[a], [b, c]]);
    expect(normalizeSlotGroups([a, [b], c])).toEqual([[a], [b], [c]]);

    expect(collectStatefulTools(undefined)).toEqual([]);
    expect(collectStatefulTools({ start: [a, b], center: [[c]] }).map((t) => t.id)).toEqual(["b", "c"]);

    const dup = defineTool({ id: "b", initial: "y", render: () => null });
    expect(() => collectStatefulTools({ start: [b], end: [dup] })).toThrow('Duplicate stateful toolbar tool ID "b"');
  });

  it("coerces, serializes, inherits baselines, resolves, and diffs stateful tool values", () => {
    const plain = defineTool({ id: "note", initial: "hi", render: () => null });
    const num = defineTool<number>({
      id: "zoom",
      initial: 1,
      parse: (raw) => {
        const n = Number(raw);
        return Number.isFinite(n) && n > 0 ? { ok: true, value: n } : { ok: false };
      },
      serialize: (v) => `${v}x`,
      render: () => null,
    });
    const tools = [plain, num];

    expect(coerceGlobalValue(plain, "hello")).toEqual({ ok: true, value: "hello" });
    expect(coerceGlobalValue(plain, "hi")).toEqual({ ok: true, value: "hi" });
    expect(coerceGlobalValue(plain, 123)).toEqual({ ok: false });
    const boolTool = defineTool<boolean>({ id: "flag", initial: false, render: () => null });
    expect(coerceGlobalValue(boolTool, false)).toEqual({ ok: true, value: false });
    expect(coerceGlobalValue(boolTool, true)).toEqual({ ok: false });

    expect(serializeGlobalValue(plain, "abc")).toBe("abc");
    expect(serializeGlobalValue(num, 2)).toBe("2x");

    const baseline = getBaselineGlobals(tools, { note: "stage", zoom: "2" }, { zoom: "bad" });
    expect(baseline).toEqual({ note: "stage", zoom: 2 });
    expect(getBaselineGlobals(tools, { note: 99 }, { note: "scene" })).toEqual({ note: "scene", zoom: 1 });

    const parsed = parseGlobalsFromRaw(tools, { note: "ok", zoom: "invalid", unknown: "ignored" });
    expect(parsed.values).toEqual({ note: "ok" });
    expect(parsed.errors).toEqual(['Invalid value "invalid" for global "zoom".']);

    expect(resolveGlobals(tools, { note: "base" }, { note: "over", zoom: "bad" })).toEqual({
      note: "over",
      zoom: 1,
    });
    expect(resolveGlobals(tools, baseline)).toEqual({ note: "stage", zoom: 2 });

    expect(diffNonDefaultGlobals(tools, { note: "base" }, { note: "over", zoom: 1 })).toEqual({ note: "over" });
    expect(diffNonDefaultGlobals(tools, baseline, { note: "stage" })).toEqual({});
  });

  it("renders all ShadowRoot tool UI primitives cleanly", () => {
    const ui = createToolUi();
    const host = document.createElement("div");

    const active$ = writable(false);
    const label$ = writable("Run");
    const onClick = vi.fn();
    const onToggle = vi.fn();
    const onSelect = vi.fn();
    const onSeg = vi.fn();

    const btnIconOnly = ui.button({
      icon: el("span", "*"),
      title: "Action",
      ariaLabel: "Action",
      active: true,
      onClick,
    });
    const btnStaticInactive = ui.button({
      label: label$,
      icon: view((s) => s.h("span", "+")),
      active: false,
      onClick,
    });
    const btnReactive = ui.button({
      label: "Reactive",
      active: active$,
      onClick,
    });
    const btnPlain = ui.button({
      label: "Plain",
      onClick,
    });
    const compact$ = writable(false);
    const btnCompactReactive = ui.button({
      icon: el("span", "C"),
      label: "Copy",
      compact: compact$,
      onClick,
    });
    const btnCompactStatic = ui.button({
      icon: el("span", "S"),
      label: "Save",
      compact: true,
      onClick,
    });
    const toggleCompact = ui.toggle({
      pressed$: active$,
      icon: el("span", "D"),
      label: "Dir",
      compact: compact$,
      onToggle,
    });
    const segVal$ = writable<number | null>(null);
    const segCompactReactive = ui.segmented({
      value$: segVal$,
      options: [
        { value: null, label: "Full" },
        { value: 375, label: "375" },
      ],
      ariaLabel: "Adaptive sizes",
      compact: compact$,
      customLabel: (v) => (v === null ? "Full" : `${v}px`),
      onChange: onSeg,
    });
    const segCompactStatic = ui.segmented({
      value$: segVal$,
      options: [
        { value: null, label: "Full" },
        { value: 375, label: "375" },
      ],
      ariaLabel: "Static compact sizes",
      compact: true,
      onChange: onSeg,
    });
    const toggleIconOnly = ui.toggle({
      pressed$: active$,
      icon: view((s) => s.h("span", "T")),
      title: "Toggle",
      ariaLabel: "Toggle",
      onToggle,
    });
    const toggleLabel = ui.toggle({
      pressed$: active$,
      icon: el("span", "I"),
      label: "Mode",
      onToggle,
    });
    const selVal$ = writable<"a" | "b">("a");
    const selectView = ui.select({
      value$: selVal$,
      options: [
        { value: "a", label: "A" },
        { value: "b", label: "B" },
      ],
      ariaLabel: "Pick",
      title: "Pick title",
      onChange: onSelect,
    });
    const selectNoTitle = ui.select({
      value$: selVal$,
      options: [{ value: "a", label: "A" }],
      ariaLabel: "Plain",
      onChange: onSelect,
    });
    const segView = ui.segmented({
      value$: segVal$,
      options: [
        { value: null, label: "Full", title: "Full width" },
        { value: 375, label: "375" },
      ],
      ariaLabel: "Sizes",
      onChange: onSeg,
    });
    const readoutView = ui.readout("375×667");

    const disposers = [
      mount(host, btnIconOnly),
      mount(host, btnStaticInactive),
      mount(host, btnReactive),
      mount(host, btnPlain),
      mount(host, btnCompactReactive),
      mount(host, btnCompactStatic),
      mount(host, toggleIconOnly),
      mount(host, toggleLabel),
      mount(host, toggleCompact),
      mount(host, selectView),
      mount(host, selectNoTitle),
      mount(host, segView),
      mount(host, segCompactReactive),
      mount(host, segCompactStatic),
      mount(host, readoutView),
    ];

    expect(btnIconOnly.el.className).toBe("btn btn-icon");
    expect(btnIconOnly.el.getAttribute("data-active")).toBe("true");
    expect(btnStaticInactive.el.getAttribute("data-active")).toBe("false");
    expect(btnReactive.el.getAttribute("data-active")).toBe("false");
    expect(toggleIconOnly.el.className).toBe("btn btn-icon");
    expect(toggleLabel.el.className).toBe("btn");

    active$.set(true);
    flush();
    expect(btnReactive.el.getAttribute("data-active")).toBe("true");
    expect(toggleIconOnly.el.getAttribute("aria-pressed")).toBe("true");

    btnIconOnly.el.click();
    toggleIconOnly.el.click();
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onToggle).toHaveBeenCalledTimes(1);

    const sel = selectView.el.querySelector("select") as HTMLSelectElement;
    sel.value = "b";
    sel.dispatchEvent(new Event("change"));
    expect(onSelect).toHaveBeenCalledWith("b");

    const segBtns = segView.el.querySelectorAll("button");
    expect(segBtns[0].getAttribute("data-active")).toBe("true");
    segBtns[1].click();
    expect(onSeg).toHaveBeenCalledWith(375);

    expect(readoutView.el.textContent).toBe("375×667");

    // Compact button & segmented transitions
    expect(btnCompactStatic.el.className).toBe("btn btn-icon");
    expect(btnCompactReactive.el.className).toBe("btn");
    expect(btnCompactReactive.el.getAttribute("title")).toBe("Copy");
    expect(segCompactReactive.el.querySelector(".segmented")).not.toBeNull();
    compact$.set(true);
    flush();
    expect(btnCompactReactive.el.className).toBe("btn btn-icon");
    expect(toggleCompact.el.className).toBe("btn btn-icon");
    const compactSel = segCompactReactive.el.querySelector("select") as HTMLSelectElement;
    expect(compactSel).not.toBeNull();
    compactSel.value = "1";
    compactSel.dispatchEvent(new Event("change"));
    expect(onSeg).toHaveBeenCalledWith(375);
    // Out-of-range index ignored cleanly
    vi.spyOn(compactSel, "value", "get").mockReturnValueOnce("99");
    compactSel.dispatchEvent(new Event("change"));
    // Unmatched custom value displays customLabel / fallback String(v)
    segVal$.set(512);
    flush();
    expect(compactSel.value).toBe("__custom__");
    expect(compactSel.querySelector('option[value="__custom__"]')?.textContent).toBe("512px");
    const staticSel = segCompactStatic.el.querySelector("select") as HTMLSelectElement;
    expect(staticSel.querySelector('option[value="__custom__"]')?.textContent).toBe("512");

    for (const d of disposers) d();
  });
});
