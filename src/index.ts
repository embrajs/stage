import { runCanvasMode } from "./canvas";
import { discoverStages, runCheck, runCheckMode } from "./check";
import { ctrl } from "./controls";
import { createDefineStage, isStageDefinition } from "./define";
import { defineStage, domRenderer } from "./dom-renderer";
import { runShellMode } from "./shell";
import type { CreateStageOptions, StageGlobalApi } from "./types";
import { normalizeStageEntries, parseStageUrl } from "./url";

export type * from "./types";
export { createDefineStage, ctrl, defineStage, domRenderer, isStageDefinition };

export async function createStage(
  options: CreateStageOptions,
  currentWindow: Window = window,
): Promise<StageGlobalApi> {
  const parsed = parseStageUrl(currentWindow.location.search);
  const catalog = normalizeStageEntries(options.stages, options.root);

  if (parsed.mode === "check") {
    return runCheckMode(
      options,
      {
        stage: parsed.stage ?? undefined,
        filter: parsed.filter ?? undefined,
        env: parsed.env ?? undefined,
        width: parsed.width ?? undefined,
        height: parsed.height ?? undefined,
        timeoutMs: options.timeoutMs,
      },
      currentWindow,
    );
  }

  if (parsed.mode === "canvas") {
    const defaultEnvId = options.envs && options.envs.length > 0 ? options.envs[0].id : null;
    return runCanvasMode(
      options,
      catalog,
      parsed,
      {
        list: () => discoverStages(options, undefined, parsed.env ?? defaultEnvId, options.timeoutMs, currentWindow),
        check: (checkOpts) => runCheck(options, checkOpts, currentWindow),
      },
      currentWindow,
    );
  }

  return runShellMode(options, catalog, parsed, currentWindow);
}
