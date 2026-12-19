import { parseControlFromUrl, serializeControlValue } from "./controls";
import { serializeGlobalValue } from "./globals";
import type { ControlSchema, StageLoader, StageTool } from "./types";

export interface NormalizedStageEntry {
  readonly id: string;
  readonly file: string;
  readonly loader: StageLoader;
}

export interface DuplicateStageGroup {
  readonly id: string;
  readonly files: readonly string[];
}

export interface NormalizedStageCatalog {
  readonly entries: readonly NormalizedStageEntry[];
  readonly byId: ReadonlyMap<string, NormalizedStageEntry>;
  readonly duplicates: readonly DuplicateStageGroup[];
}

function normalizePathPrefix(raw: string): string {
  return raw
    .replace(/\\/g, "/")
    .replace(/^\.\//, "")
    .replace(/^\/+|\/+$/g, "");
}

export function normalizeStageId(filePath: string, root?: string): string {
  let path = filePath.replace(/\\/g, "/").replace(/^\.\//, "").replace(/^\/+/, "");
  if (root !== undefined && root !== "") {
    const cleanRoot = normalizePathPrefix(root);
    if (cleanRoot !== "" && path.startsWith(`${cleanRoot}/`)) {
      path = path.slice(cleanRoot.length + 1);
    }
  }
  return path.replace(/\.stage\.(ts|tsx)$/, "");
}

export function normalizeStageEntries(
  stages: Readonly<Record<string, StageLoader>>,
  root?: string,
): NormalizedStageCatalog {
  const grouped = new Map<string, Array<{ file: string; loader: StageLoader }>>();
  for (const file of Object.keys(stages)) {
    const id = normalizeStageId(file, root);
    let list = grouped.get(id);
    if (!list) {
      list = [];
      grouped.set(id, list);
    }
    list.push({ file, loader: stages[file] });
  }

  const entries: NormalizedStageEntry[] = [];
  const byId = new Map<string, NormalizedStageEntry>();
  const duplicates: DuplicateStageGroup[] = [];

  for (const [id, list] of grouped) {
    if (list.length > 1) {
      duplicates.push({
        id,
        files: list.map((item) => item.file),
      });
    } else {
      const entry: NormalizedStageEntry = {
        id,
        file: list[0].file,
        loader: list[0].loader,
      };
      entries.push(entry);
      byId.set(id, entry);
    }
  }

  entries.sort((a, b) => a.id.localeCompare(b.id));

  return { entries, byId, duplicates };
}

export function matchStageFilter(stageId: string, stageParam?: string | null): boolean {
  if (!stageParam) return true;
  if (stageParam.endsWith("/")) {
    return stageId.startsWith(stageParam);
  }
  return stageId === stageParam;
}

export type StageMode = "shell" | "canvas" | "check";

export interface ParsedStageUrl {
  readonly mode: StageMode;
  readonly discover: boolean;
  readonly embedded: boolean;
  readonly frame: string | null;
  readonly stage: string | null;
  readonly scene: string | null;
  readonly filter: string | null;
  readonly width: number | null;
  readonly height: number | null;
  readonly globalsRaw: Readonly<Record<string, string>>;
  readonly controlsRaw: Readonly<Record<string, string>>;
}

function parsePositiveInt(raw: string | null): number | null {
  if (!raw) return null;
  const num = Number(raw);
  if (!Number.isFinite(num) || num <= 0) return null;
  return Math.round(num);
}

export function parseStageUrl(search: string): ParsedStageUrl {
  const params = new URLSearchParams(search);
  const mode: StageMode = params.get("check") === "1" ? "check" : params.get("canvas") === "1" ? "canvas" : "shell";

  const globalsRaw: Record<string, string> = Object.create(null);
  const controlsRaw: Record<string, string> = Object.create(null);
  for (const [key, value] of params.entries()) {
    if (key.startsWith("g.") && key.length > 2) {
      globalsRaw[key.slice(2)] = value;
    } else if (key.startsWith("c.") && key.length > 2) {
      controlsRaw[key.slice(2)] = value;
    }
  }

  return {
    mode,
    discover: params.get("discover") === "1",
    embedded: params.get("embedded") === "1",
    frame: params.get("frame"),
    stage: params.get("stage"),
    scene: params.get("scene"),
    filter: params.get("filter"),
    width: parsePositiveInt(params.get("w")),
    height: parsePositiveInt(params.get("h")),
    globalsRaw,
    controlsRaw,
  };
}

export function parseControlsFromUrl(
  schema: ControlSchema,
  controlsRaw: Readonly<Record<string, string>>,
): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(schema)) {
    if (!Object.hasOwn(controlsRaw, key)) continue;
    const parsed = parseControlFromUrl(schema[key], controlsRaw[key]);
    if (parsed.ok) {
      result[key] = parsed.value;
    }
  }
  return result;
}

const STAGE_MANAGED_KEYS = ["canvas", "check", "discover", "embedded", "frame", "stage", "scene", "filter", "w", "h"];

function clearStageParams(url: URL): void {
  for (const key of STAGE_MANAGED_KEYS) {
    url.searchParams.delete(key);
  }
  const toDelete: string[] = [];
  for (const key of url.searchParams.keys()) {
    if (key.startsWith("c.") || key.startsWith("g.")) {
      toDelete.push(key);
    }
  }
  for (const key of toDelete) {
    url.searchParams.delete(key);
  }
}

function appendGlobalParams(
  url: URL,
  tools: readonly StageTool<any>[] | undefined,
  globals: Readonly<Record<string, unknown>> | undefined,
  baselineGlobals: Readonly<Record<string, unknown>> | undefined,
): void {
  if (!globals) return;
  if (tools && tools.length > 0) {
    for (const tool of tools) {
      if (!Object.hasOwn(globals, tool.id)) continue;
      const base = baselineGlobals && Object.hasOwn(baselineGlobals, tool.id) ? baselineGlobals[tool.id] : tool.initial;
      if (!Object.is(globals[tool.id], base)) {
        url.searchParams.set(`g.${tool.id}`, serializeGlobalValue(tool, globals[tool.id]));
      }
    }
    return;
  }
  for (const key of Object.keys(globals)) {
    const val = globals[key];
    if (val !== undefined) {
      url.searchParams.set(`g.${key}`, String(val));
    }
  }
}

function appendControlParams(
  url: URL,
  schema: ControlSchema | undefined,
  controls: Readonly<Record<string, unknown>> | undefined,
): void {
  if (!schema || !controls) return;
  for (const key of Object.keys(schema)) {
    if (!Object.hasOwn(controls, key)) continue;
    const def = schema[key];
    const value = controls[key];
    if (!Object.is(value, def.initial)) {
      url.searchParams.set(`c.${key}`, serializeControlValue(def, value));
    }
  }
}

export interface ShellUrlParams {
  readonly stage?: string | null;
  readonly scene?: string | null;
  readonly tools?: readonly StageTool<any>[];
  readonly baselineGlobals?: Readonly<Record<string, unknown>>;
  readonly globals?: Readonly<Record<string, unknown>>;
  readonly width?: number | null;
  readonly height?: number | null;
  readonly schema?: ControlSchema;
  readonly controls?: Readonly<Record<string, unknown>>;
}

export function buildShellUrl(baseHref: string, params: ShellUrlParams): string {
  const url = new URL(baseHref);
  clearStageParams(url);
  if (params.stage) url.searchParams.set("stage", params.stage);
  if (params.scene) url.searchParams.set("scene", params.scene);
  appendGlobalParams(url, params.tools, params.globals, params.baselineGlobals);
  if (params.width && params.width > 0) url.searchParams.set("w", String(Math.round(params.width)));
  if (params.height && params.height > 0) url.searchParams.set("h", String(Math.round(params.height)));
  appendControlParams(url, params.schema, params.controls);
  return url.toString();
}

export interface CanvasUrlParams {
  readonly stage?: string | null;
  readonly scene?: string | null;
  readonly tools?: readonly StageTool<any>[];
  readonly baselineGlobals?: Readonly<Record<string, unknown>>;
  readonly globals?: Readonly<Record<string, unknown>>;
  readonly schema?: ControlSchema;
  readonly controls?: Readonly<Record<string, unknown>>;
}

export function buildCanvasUrl(baseHref: string, params: CanvasUrlParams): string {
  const url = new URL(baseHref);
  clearStageParams(url);
  url.searchParams.set("canvas", "1");
  if (params.stage) url.searchParams.set("stage", params.stage);
  if (params.scene) url.searchParams.set("scene", params.scene);
  appendGlobalParams(url, params.tools, params.globals, params.baselineGlobals);
  appendControlParams(url, params.schema, params.controls);
  return url.toString();
}

export interface InternalIframeUrlParams extends CanvasUrlParams {
  readonly embedded?: boolean;
  readonly discover?: boolean;
  readonly frame: string;
}

export function buildInternalIframeUrl(baseHref: string, params: InternalIframeUrlParams): string {
  const url = new URL(buildCanvasUrl(baseHref, params));
  if (params.embedded) url.searchParams.set("embedded", "1");
  if (params.discover) url.searchParams.set("discover", "1");
  url.searchParams.set("frame", params.frame);
  return url.toString();
}

export interface CheckUrlParams {
  readonly stage?: string | null;
  readonly filter?: string | null;
  readonly tools?: readonly StageTool<any>[];
  readonly globals?: Readonly<Record<string, unknown>>;
  readonly width?: number | null;
  readonly height?: number | null;
}

export function buildCheckUrl(baseHref: string, params: CheckUrlParams): string {
  const url = new URL(baseHref);
  clearStageParams(url);
  url.searchParams.set("check", "1");
  if (params.stage) url.searchParams.set("stage", params.stage);
  if (params.filter) url.searchParams.set("filter", params.filter);
  appendGlobalParams(url, params.tools, params.globals, undefined);
  if (params.width && params.width > 0) url.searchParams.set("w", String(Math.round(params.width)));
  if (params.height && params.height > 0) url.searchParams.set("h", String(Math.round(params.height)));
  return url.toString();
}

export function resolveBaseTitle(docTitle: string, brandTitle?: string): string {
  return docTitle.trim() || brandTitle || "Embra Stages";
}

export function formatPageTitle(stageTitle: string | null, sceneName: string | null, baseTitle: string): string {
  if (!stageTitle) return baseTitle;
  const stageLabel = stageTitle.split("/").filter(Boolean).pop() as string;
  const subject = sceneName ? `${stageLabel} / ${sceneName}` : stageLabel;
  return `${subject} · ${baseTitle}`;
}
