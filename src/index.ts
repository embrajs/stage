/**
 * Full usage guide and AI agent reference: `node_modules/@embra/stage/llms.txt`.
 *
 * @packageDocumentation
 */

import { runCanvasMode } from "./canvas";
import { discoverStages, runCheck, runCheckMode } from "./check";
import { ctrl } from "./controls";
import { createDefineStage, isStageDefinition } from "./define";
import { defineStage, domRenderer } from "./dom-renderer";
import { defineTool } from "./globals";
import { runShellMode } from "./shell";
import type { StageApp, StageAppConfig, StageGlobalApi, StageMountTarget } from "./types";
import { normalizeStageEntries, parseStageUrl } from "./url";

export type * from "./types";
export { createDefineStage, ctrl, defineStage, defineTool, domRenderer, isStageDefinition };

function resolveMountTarget(target: StageMountTarget | undefined, doc: Document): HTMLElement | null {
  if (typeof target === "string") {
    return doc.querySelector<HTMLElement>(target);
  }
  return target ?? null;
}

export function createStageApp(config: StageAppConfig): StageApp {
  return {
    config,
    async mount(target: StageMountTarget = null, currentWindow: Window = window): Promise<StageGlobalApi> {
      const resolvedTarget = resolveMountTarget(target, currentWindow.document);
      const parsed = parseStageUrl(currentWindow.location.search);
      const catalog = normalizeStageEntries(config.stages, config.root);
      const urlGlobals = Object.keys(parsed.globalsRaw).length > 0 ? parsed.globalsRaw : undefined;

      if (parsed.mode === "check") {
        return runCheckMode(
          resolvedTarget,
          config,
          {
            stage: parsed.stage ?? undefined,
            filter: parsed.filter ?? undefined,
            globals: urlGlobals,
            width: parsed.width ?? undefined,
            height: parsed.height ?? undefined,
            timeoutMs: config.timeoutMs,
          },
          currentWindow,
        );
      }

      if (parsed.mode === "canvas") {
        return runCanvasMode(
          resolvedTarget,
          config,
          catalog,
          parsed,
          {
            list: () => discoverStages(config, undefined, urlGlobals, config.timeoutMs, currentWindow),
            check: (checkOpts) => runCheck(config, checkOpts, currentWindow),
          },
          currentWindow,
        );
      }

      return runShellMode(resolvedTarget, config, catalog, parsed, currentWindow);
    },
  };
}
