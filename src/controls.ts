import { batch, type Owned, type Writable, withSetter, writable } from "@embra/reactivity";
import type {
  BoolControlDef,
  ControlDef,
  ControlSchema,
  Controls,
  ControlValues,
  NumberControlDef,
  SelectControlDef,
  SelectOption,
  TextControlDef,
} from "./types";

export interface NumberControlOptions {
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
}

export const ctrl = {
  text(initial: string): TextControlDef {
    return { kind: "text", initial };
  },
  bool(initial: boolean): BoolControlDef {
    return { kind: "bool", initial };
  },
  number(initial: number, options?: NumberControlOptions): NumberControlDef {
    if (__DEV__ && !Number.isFinite(initial)) {
      throw new RangeError("ctrl.number() initial value must be a finite number.");
    }
    return {
      kind: "number",
      initial,
      ...(options?.min !== undefined ? { min: options.min } : {}),
      ...(options?.max !== undefined ? { max: options.max } : {}),
      ...(options?.step !== undefined ? { step: options.step } : {}),
    };
  },
  select<const TOptions extends readonly SelectOption[]>(
    options: TOptions,
    initial: TOptions[number],
  ): SelectControlDef<TOptions> {
    if (__DEV__) {
      if (options.length === 0) {
        throw new RangeError("ctrl.select() requires at least one option.");
      }
      if (!options.some((opt) => Object.is(opt, initial))) {
        throw new RangeError("ctrl.select() initial value must be included in options.");
      }
    }
    return { kind: "select", options, initial };
  },
};

export function isControlDef(value: unknown): value is ControlDef {
  if (typeof value !== "object" || value === null) return false;
  const kind = (value as { kind?: unknown }).kind;
  return kind === "text" || kind === "bool" || kind === "number" || kind === "select";
}

export function getDefaultControlValues(schema: ControlSchema): Record<string, unknown> {
  const values: Record<string, unknown> = {};
  for (const key of Object.keys(schema)) {
    values[key] = schema[key].initial;
  }
  return values;
}

export function coerceControlValue(def: ControlDef, value: unknown): { ok: true; value: unknown } | { ok: false } {
  switch (def.kind) {
    case "text":
      return typeof value === "string" ? { ok: true, value } : { ok: false };
    case "bool":
      return typeof value === "boolean" ? { ok: true, value } : { ok: false };
    case "number":
      return typeof value === "number" && Number.isFinite(value) ? { ok: true, value } : { ok: false };
    case "select":
      return def.options.some((opt) => Object.is(opt, value)) ? { ok: true, value } : { ok: false };
  }
}

export function parseControlFromUrl(def: ControlDef, raw: string): { ok: true; value: unknown } | { ok: false } {
  switch (def.kind) {
    case "text":
      return { ok: true, value: raw };
    case "bool":
      if (raw === "1" || raw === "true") return { ok: true, value: true };
      if (raw === "0" || raw === "false") return { ok: true, value: false };
      return { ok: false };
    case "number": {
      if (raw.trim() === "") return { ok: false };
      const num = Number(raw);
      return Number.isFinite(num) ? { ok: true, value: num } : { ok: false };
    }
    case "select": {
      for (const opt of def.options) {
        if (String(opt) === raw) {
          return { ok: true, value: opt };
        }
      }
      return { ok: false };
    }
  }
}

export function serializeControlValue(def: ControlDef, value: unknown): string {
  switch (def.kind) {
    case "bool":
      return value ? "1" : "0";
    case "text":
    case "number":
    case "select":
      return String(value);
  }
}

export function resolveControlValues(
  schema: ControlSchema,
  overrides: Readonly<Record<string, unknown>> | null | undefined,
): Record<string, unknown> {
  const resolved = getDefaultControlValues(schema);
  if (!overrides) return resolved;
  for (const key of Object.keys(schema)) {
    if (!Object.hasOwn(overrides, key)) continue;
    const coerced = coerceControlValue(schema[key], overrides[key]);
    if (coerced.ok) {
      resolved[key] = coerced.value;
    }
  }
  return resolved;
}

export function diffNonDefaultControls(
  schema: ControlSchema,
  values: Readonly<Record<string, unknown>>,
): Record<string, unknown> {
  const diff: Record<string, unknown> = {};
  for (const key of Object.keys(schema)) {
    if (!Object.hasOwn(values, key)) continue;
    const coerced = coerceControlValue(schema[key], values[key]);
    if (coerced.ok && !Object.is(coerced.value, schema[key].initial)) {
      diff[key] = coerced.value;
    }
  }
  return diff;
}

export interface ControlSignalBag<V extends ControlValues = ControlValues> {
  readonly controls: Controls<V>;
  setFromHost(nextValues: Readonly<Record<string, unknown>>): void;
  getValues(): Record<string, unknown>;
  dispose(): void;
}

export function createControlSignals(
  schema: ControlSchema,
  initialValues: Readonly<Record<string, unknown>>,
  onComponentWrite?: (key: string, value: unknown) => void,
): ControlSignalBag {
  const nodes: Record<string, Owned<Writable<unknown>>> = {};
  const controls: Record<string, Writable<unknown>> = {};

  for (const key of Object.keys(schema)) {
    const def = schema[key];
    const startVal = Object.hasOwn(initialValues, key) ? initialValues[key] : def.initial;
    const coerced = coerceControlValue(def, startVal);
    const node = writable(coerced.ok ? coerced.value : def.initial);
    nodes[key] = node;
    controls[key] = withSetter(node, (next: unknown) => {
      const checked = coerceControlValue(def, next);
      if (!checked.ok) return;
      const prev = node.get();
      if (Object.is(prev, checked.value)) return;
      node.set(checked.value);
      onComponentWrite?.(key, checked.value);
    });
  }

  return {
    controls: controls as Controls<ControlValues>,
    setFromHost(nextValues) {
      batch(() => {
        for (const key of Object.keys(schema)) {
          if (!Object.hasOwn(nextValues, key)) continue;
          const checked = coerceControlValue(schema[key], nextValues[key]);
          if (checked.ok) {
            nodes[key].set(checked.value);
          }
        }
      });
    },
    getValues() {
      const result: Record<string, unknown> = {};
      for (const key of Object.keys(schema)) {
        result[key] = nodes[key].get();
      }
      return result;
    },
    dispose() {
      for (const key of Object.keys(nodes)) {
        nodes[key].dispose();
      }
    },
  };
}
