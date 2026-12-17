import { runCanvasMode } from "./canvas";
import { discoverStages, runCheck, runCheckMode } from "./check";
import { ctrl } from "./controls";
import { createDefineStage, isStageDefinition } from "./define";
import { defineStage, domRenderer } from "./dom-renderer";
import { defineTool } from "./globals";
import { runShellMode } from "./shell";
import type { CreateStageOptions, StageGlobalApi } from "./types";
import { normalizeStageEntries, parseStageUrl } from "./url";

export type * from "./types";
export { createDefineStage, ctrl, defineStage, defineTool, domRenderer, isStageDefinition };

export async function createStage(
  options: CreateStageOptions,
  currentWindow: Window = window,
): Promise<StageGlobalApi> {
  const parsed = parseStageUrl(currentWindow.location.search);
  const catalog = normalizeStageEntries(options.stages, options.root);
  const urlGlobals = Object.keys(parsed.globalsRaw).length > 0 ? parsed.globalsRaw : undefined;

  if (parsed.mode === "check") {
    return runCheckMode(
      options,
      {
        stage: parsed.stage ?? undefined,
        filter: parsed.filter ?? undefined,
        globals: urlGlobals,
        width: parsed.width ?? undefined,
        height: parsed.height ?? undefined,
        timeoutMs: options.timeoutMs,
      },
      currentWindow,
    );
  }

  if (parsed.mode === "canvas") {
    return runCanvasMode(
      options,
      catalog,
      parsed,
      {
        list: () => discoverStages(options, undefined, urlGlobals, options.timeoutMs, currentWindow),
        check: (checkOpts) => runCheck(options, checkOpts, currentWindow),
      },
      currentWindow,
    );
  }

  return runShellMode(options, catalog, parsed, currentWindow);
}
