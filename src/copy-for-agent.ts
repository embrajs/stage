import { diffNonDefaultControls } from "./controls";
import type { ControlSchema, StageStatus, StageTool } from "./types";
import { buildCanvasUrl, buildShellUrl } from "./url";

export interface CopyForAgentContext {
  readonly baseHref: string;
  readonly stageId: string | null;
  readonly file: string | null;
  readonly sceneName: string | null;
  readonly tools?: readonly StageTool<any>[];
  readonly baselineGlobals?: Readonly<Record<string, unknown>>;
  readonly width: number | null;
  readonly height: number | null;
  readonly schema: ControlSchema;
  readonly status: StageStatus;
}

export function formatCopyForAgent(ctx: CopyForAgentContext): string {
  const nonDefault = diffNonDefaultControls(ctx.schema, ctx.status.controls);
  const measuredW = ctx.status.viewport.width;
  const measuredH = ctx.status.viewport.height;
  const shellW = ctx.width ?? (measuredW > 0 ? measuredW : null);
  const shellH = ctx.height ?? (measuredH > 0 ? measuredH : null);

  const shellUrl = buildShellUrl(ctx.baseHref, {
    stage: ctx.stageId,
    scene: ctx.sceneName,
    tools: ctx.tools,
    baselineGlobals: ctx.baselineGlobals,
    globals: ctx.status.globals,
    width: shellW,
    height: shellH,
    schema: ctx.schema,
    controls: ctx.status.controls,
  });

  const canvasUrl = buildCanvasUrl(ctx.baseHref, {
    stage: ctx.stageId,
    scene: ctx.sceneName,
    tools: ctx.tools,
    baselineGlobals: ctx.baselineGlobals,
    globals: ctx.status.globals,
    schema: ctx.schema,
    controls: ctx.status.controls,
  });

  const sceneId = ctx.stageId && ctx.sceneName ? `${ctx.stageId}/${ctx.sceneName}` : (ctx.stageId ?? "(none)");
  const lines: string[] = [
    `Stage/Scene: ${sceneId}`,
    `File: ${ctx.file ?? "(unknown)"}`,
    `Globals: ${Object.keys(ctx.status.globals).length > 0 ? JSON.stringify(ctx.status.globals) : "{}"}`,
    `Viewport: ${measuredW}x${measuredH}`,
    `Mounted: ${ctx.status.mounted ? "yes" : "no"}`,
    `Controls (non-default): ${Object.keys(nonDefault).length > 0 ? JSON.stringify(nonDefault) : "{}"}`,
    `Errors: ${ctx.status.errors.length}`,
  ];

  for (const err of ctx.status.errors) {
    lines.push(`  - [${err.source}] ${err.message}`);
  }

  lines.push(`Leak Tracking: ${ctx.status.leakTracking ?? "pending"} | Leak Count: ${ctx.status.leakCount ?? "null"}`);
  lines.push(`Shell URL: ${shellUrl}`);
  lines.push(`Canvas URL: ${canvasUrl}`);
  return lines.join("\n");
}
