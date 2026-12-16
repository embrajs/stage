import { describe, expect, it, vi } from "vitest";
import { setDevMode } from "../test/setup";
import {
  coerceControlValue,
  createControlSignals,
  ctrl,
  diffNonDefaultControls,
  getDefaultControlValues,
  isControlDef,
  parseControlFromUrl,
  resolveControlValues,
  serializeControlValue,
} from "./controls";

describe("ctrl and control helpers", () => {
  it("constructs all four control definitions and validates in __DEV__", () => {
    expect(ctrl.text("hello")).toEqual({ kind: "text", initial: "hello" });
    expect(ctrl.bool(true)).toEqual({ kind: "bool", initial: true });
    expect(ctrl.number(5)).toEqual({ kind: "number", initial: 5 });
    expect(ctrl.number(5, { min: 0, max: 10, step: 1 })).toEqual({
      kind: "number",
      initial: 5,
      min: 0,
      max: 10,
      step: 1,
    });
    expect(ctrl.select(["sm", "md"] as const, "md")).toEqual({
      kind: "select",
      options: ["sm", "md"],
      initial: "md",
    });

    expect(() => ctrl.number(Number.NaN)).toThrow(RangeError);
    expect(() => ctrl.select([] as const, "a" as never)).toThrow(RangeError);
    expect(() => ctrl.select(["a", "b"] as const, "c" as never)).toThrow(RangeError);

    setDevMode(false);
    expect(ctrl.number(Number.POSITIVE_INFINITY)).toEqual({ kind: "number", initial: Number.POSITIVE_INFINITY });
    expect(ctrl.select([] as const, "a" as never)).toEqual({ kind: "select", options: [], initial: "a" });
  });

  it("identifies valid control defs", () => {
    expect(isControlDef(ctrl.text("a"))).toBe(true);
    expect(isControlDef(ctrl.bool(false))).toBe(true);
    expect(isControlDef(ctrl.number(1))).toBe(true);
    expect(isControlDef(ctrl.select(["a"] as const, "a"))).toBe(true);
    expect(isControlDef(null)).toBe(false);
    expect(isControlDef({ kind: "other" })).toBe(false);
  });

  it("coerces, parses, serializes, resolves, and diffs control values", () => {
    const schema = {
      label: ctrl.text("Save"),
      disabled: ctrl.bool(false),
      count: ctrl.number(0, { min: 0, max: 10 }),
      size: ctrl.select([1, 2, "lg"] as const, 1),
    };

    expect(getDefaultControlValues(schema)).toEqual({
      label: "Save",
      disabled: false,
      count: 0,
      size: 1,
    });

    expect(coerceControlValue(schema.label, "Next")).toEqual({ ok: true, value: "Next" });
    expect(coerceControlValue(schema.label, 123)).toEqual({ ok: false });
    expect(coerceControlValue(schema.disabled, true)).toEqual({ ok: true, value: true });
    expect(coerceControlValue(schema.disabled, "true")).toEqual({ ok: false });
    expect(coerceControlValue(schema.count, 5)).toEqual({ ok: true, value: 5 });
    expect(coerceControlValue(schema.count, Number.NaN)).toEqual({ ok: false });
    expect(coerceControlValue(schema.size, "lg")).toEqual({ ok: true, value: "lg" });
    expect(coerceControlValue(schema.size, "xl")).toEqual({ ok: false });

    expect(parseControlFromUrl(schema.label, "abc")).toEqual({ ok: true, value: "abc" });
    expect(parseControlFromUrl(schema.disabled, "1")).toEqual({ ok: true, value: true });
    expect(parseControlFromUrl(schema.disabled, "true")).toEqual({ ok: true, value: true });
    expect(parseControlFromUrl(schema.disabled, "0")).toEqual({ ok: true, value: false });
    expect(parseControlFromUrl(schema.disabled, "false")).toEqual({ ok: true, value: false });
    expect(parseControlFromUrl(schema.disabled, "yes")).toEqual({ ok: false });
    expect(parseControlFromUrl(schema.count, "42")).toEqual({ ok: true, value: 42 });
    expect(parseControlFromUrl(schema.count, "   ")).toEqual({ ok: false });
    expect(parseControlFromUrl(schema.count, "Infinity")).toEqual({ ok: false });
    expect(parseControlFromUrl(schema.size, "2")).toEqual({ ok: true, value: 2 });
    expect(parseControlFromUrl(schema.size, "lg")).toEqual({ ok: true, value: "lg" });
    expect(parseControlFromUrl(schema.size, "bad")).toEqual({ ok: false });

    expect(serializeControlValue(schema.label, "Hi")).toBe("Hi");
    expect(serializeControlValue(schema.disabled, true)).toBe("1");
    expect(serializeControlValue(schema.disabled, false)).toBe("0");
    expect(serializeControlValue(schema.count, 3)).toBe("3");
    expect(serializeControlValue(schema.size, 2)).toBe("2");

    const malicious = Object.assign(Object.create({ inherited: "bad" }), {
      label: "Go",
      count: "not-a-number",
      extra: 999,
      toString: "polluted",
    });
    expect(resolveControlValues(schema, null)).toEqual({
      label: "Save",
      disabled: false,
      count: 0,
      size: 1,
    });
    expect(resolveControlValues(schema, malicious)).toEqual({
      label: "Go",
      disabled: false,
      count: 0,
      size: 1,
    });

    expect(
      diffNonDefaultControls(schema, {
        label: "Save",
        disabled: true,
        count: Number.NaN,
      }),
    ).toEqual({
      disabled: true,
    });
  });

  it("creates lens-wrapped controls without dispose() and separates host vs component writes", () => {
    const schema = {
      label: ctrl.text("Save"),
      count: ctrl.number(0),
      extra: ctrl.bool(true),
    };
    const onComponentWrite = vi.fn();
    const bag = createControlSignals(schema, { label: "Init", count: Number.NaN }, onComponentWrite);

    expect(bag.getValues()).toEqual({ label: "Init", count: 0, extra: true });
    expect("dispose" in bag.controls.label).toBe(false);

    // Invalid or identical component writes are ignored
    bag.controls.count.set(Number.NaN);
    bag.controls.count.set(0);
    expect(onComponentWrite).not.toHaveBeenCalled();

    // Valid component write updates value and notifies host
    bag.controls.label.set("Updated");
    expect(bag.controls.label.get()).toBe("Updated");
    expect(onComponentWrite).toHaveBeenCalledTimes(1);
    expect(onComponentWrite).toHaveBeenCalledWith("label", "Updated");

    // Host batch update does not echo back to onComponentWrite and ignores unknown/invalid keys
    bag.setFromHost({ label: "FromHost", count: 7, unknownKey: 1, countBad: "x" });
    bag.setFromHost({ count: Number.NaN });
    expect(bag.getValues()).toEqual({ label: "FromHost", count: 7, extra: true });
    expect(onComponentWrite).toHaveBeenCalledTimes(1);

    bag.dispose();
  });
});
