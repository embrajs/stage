import type { StageTool, ToolbarConfig, ToolbarSlotEntry, ViewportConfig } from "./types";

export function defineTool<T = undefined>(tool: StageTool<T>): StageTool<T> {
  return tool;
}

export interface NormalizedViewport {
  readonly width: number | null;
  readonly height: number | null;
}

function toPositiveDim(value: number | null | undefined): number | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return null;
  }
  return Math.round(value);
}

export function normalizeViewportConfig(viewport?: ViewportConfig | null): NormalizedViewport {
  if (viewport === undefined || viewport === null) {
    return { width: null, height: null };
  }
  if (typeof viewport === "number") {
    return { width: toPositiveDim(viewport), height: null };
  }
  return {
    width: toPositiveDim(viewport.width),
    height: toPositiveDim(viewport.height),
  };
}

export function isValidViewportConfig(viewport: unknown): viewport is ViewportConfig {
  if (typeof viewport === "number") {
    return Number.isFinite(viewport) && viewport > 0;
  }
  if (typeof viewport !== "object" || viewport === null) {
    return false;
  }
  const obj = viewport as { width?: unknown; height?: unknown };
  const validDim = (d: unknown) =>
    d === undefined || d === null || (typeof d === "number" && Number.isFinite(d) && d > 0);
  return validDim(obj.width) && validDim(obj.height);
}

export function normalizeSlotGroups(entries?: readonly ToolbarSlotEntry[]): StageTool<any>[][] {
  if (!entries || entries.length === 0) return [];
  const groups: StageTool<any>[][] = [];
  let flatGroup: StageTool<any>[] | null = null;
  for (const entry of entries) {
    if (Array.isArray(entry)) {
      flatGroup = null;
      if (entry.length > 0) {
        groups.push([...entry]);
      }
    } else {
      if (!flatGroup) {
        flatGroup = [];
        groups.push(flatGroup);
      }
      flatGroup.push(entry as StageTool<any>);
    }
  }
  return groups;
}

export function collectStatefulTools(toolbar?: ToolbarConfig): readonly StageTool<any>[] {
  if (!toolbar) return [];
  const result: StageTool<any>[] = [];
  const seen = new Set<string>();
  const slots = [toolbar.start, toolbar.center, toolbar.end];
  for (const entries of slots) {
    for (const group of normalizeSlotGroups(entries)) {
      for (const tool of group) {
        if (tool.initial === undefined) continue;
        if (seen.has(tool.id)) {
          throw new Error(`Duplicate stateful toolbar tool ID "${tool.id}".`);
        }
        seen.add(tool.id);
        result.push(tool);
      }
    }
  }
  return result;
}

export function coerceGlobalValue<T>(
  tool: StageTool<T>,
  raw: unknown,
): { readonly ok: true; readonly value: T } | { readonly ok: false } {
  if (tool.parse) {
    return tool.parse(raw);
  }
  if (typeof raw === "string") {
    return { ok: true, value: raw as T };
  }
  if (Object.is(raw, tool.initial)) {
    return { ok: true, value: tool.initial as T };
  }
  return { ok: false };
}

export function serializeGlobalValue<T>(tool: StageTool<T>, value: T): string {
  return tool.serialize ? tool.serialize(value) : String(value);
}

export function getBaselineGlobals(
  tools: readonly StageTool<any>[],
  stageGlobals?: Readonly<Record<string, unknown>>,
  sceneGlobals?: Readonly<Record<string, unknown>>,
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const tool of tools) {
    let val: unknown = tool.initial;
    if (stageGlobals && Object.hasOwn(stageGlobals, tool.id)) {
      const parsed = coerceGlobalValue(tool, stageGlobals[tool.id]);
      if (parsed.ok) val = parsed.value;
    }
    if (sceneGlobals && Object.hasOwn(sceneGlobals, tool.id)) {
      const parsed = coerceGlobalValue(tool, sceneGlobals[tool.id]);
      if (parsed.ok) val = parsed.value;
    }
    result[tool.id] = val;
  }
  return result;
}

export function parseGlobalsFromRaw(
  tools: readonly StageTool<any>[],
  raw: Readonly<Record<string, unknown>>,
): { readonly values: Record<string, unknown>; readonly errors: readonly string[] } {
  const values: Record<string, unknown> = {};
  const errors: string[] = [];
  const byId = new Map<string, StageTool<any>>();
  for (const tool of tools) {
    byId.set(tool.id, tool);
  }
  for (const key of Object.keys(raw)) {
    const tool = byId.get(key);
    if (!tool) continue;
    const parsed = coerceGlobalValue(tool, raw[key]);
    if (parsed.ok) {
      values[key] = parsed.value;
    } else {
      errors.push(`Invalid value "${String(raw[key])}" for global "${key}".`);
    }
  }
  return { values, errors };
}

export function resolveGlobals(
  tools: readonly StageTool<any>[],
  baseline: Readonly<Record<string, unknown>>,
  overrides?: Readonly<Record<string, unknown>>,
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const tool of tools) {
    const base = Object.hasOwn(baseline, tool.id) ? baseline[tool.id] : tool.initial;
    if (overrides && Object.hasOwn(overrides, tool.id)) {
      const parsed = coerceGlobalValue(tool, overrides[tool.id]);
      result[tool.id] = parsed.ok ? parsed.value : base;
    } else {
      result[tool.id] = base;
    }
  }
  return result;
}

export function diffNonDefaultGlobals(
  tools: readonly StageTool<any>[],
  baseline: Readonly<Record<string, unknown>>,
  values: Readonly<Record<string, unknown>>,
): Record<string, unknown> {
  const diff: Record<string, unknown> = {};
  for (const tool of tools) {
    if (!Object.hasOwn(values, tool.id)) continue;
    const base = Object.hasOwn(baseline, tool.id) ? baseline[tool.id] : tool.initial;
    if (!Object.is(values[tool.id], base)) {
      diff[tool.id] = values[tool.id];
    }
  }
  return diff;
}
