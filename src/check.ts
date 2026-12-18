import { type CanvasHostHandle, type DiscoveredStageMeta, registerHostBridgeChannel } from "./bridge";
import { toStageError } from "./diagnostics";
import { collectStatefulTools, normalizeViewportConfig } from "./globals";
import type {
  CheckOptions,
  CheckReport,
  FileError,
  LeakTrackingStatus,
  SceneCheckResult,
  SceneCheckStatus,
  StageAppConfig,
  StageError,
  StageGlobalApi,
  StageListEntry,
  StageListResult,
  StageStatus,
  StageTool,
} from "./types";
import { buildCanvasUrl, buildInternalIframeUrl, matchStageFilter, normalizeStageEntries } from "./url";

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_CHECK_WIDTH = 1024;
const DEFAULT_CHECK_HEIGHT = 768;

let frameCounter = 0;
function nextFrameId(prefix: string): string {
  frameCounter += 1;
  return `${prefix}-${Date.now()}-${frameCounter}`;
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${timeoutMs}ms`));
    }, timeoutMs);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

function createRunnerIframe(doc: Document, url: string, width: number, height: number): HTMLIFrameElement {
  const iframe = doc.createElement("iframe");
  iframe.setAttribute("data-stage-runner", "true");
  iframe.style.width = `${width}px`;
  iframe.style.height = `${height}px`;
  iframe.style.border = "0";
  iframe.style.position = "fixed";
  iframe.style.left = "0";
  iframe.style.top = "0";
  iframe.style.opacity = "0.01";
  iframe.style.pointerEvents = "none";
  iframe.style.zIndex = "2147483646";
  iframe.src = url;
  doc.body.appendChild(iframe);
  return iframe;
}

function toStageListEntry(
  meta: DiscoveredStageMeta,
  baseHref: string,
  tools: readonly StageTool<any>[],
  globals: Readonly<Record<string, unknown>> | undefined,
): StageListEntry {
  return {
    id: meta.id,
    file: meta.file,
    title: meta.title,
    ...(meta.description ? { description: meta.description } : {}),
    layout: meta.layout,
    scenes: meta.scenes.map((sc) => ({
      name: sc.name,
      ...(sc.description ? { description: sc.description } : {}),
      ...(sc.layout ? { layout: sc.layout } : {}),
      controls: sc.controls,
      url: buildCanvasUrl(baseHref, {
        stage: meta.id,
        scene: sc.name,
        tools,
        globals,
      }),
    })),
  };
}

export async function discoverStages(
  options: StageAppConfig,
  stageFilter?: string,
  globals?: Readonly<Record<string, unknown>>,
  timeoutMs: number = options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
  currentWindow: Window = window,
): Promise<StageListResult> {
  const catalog = normalizeStageEntries(options.stages, options.root);
  const statefulTools = collectStatefulTools(options.toolbar);
  const stages: StageListEntry[] = [];
  const fileErrors: FileError[] = [];
  const baseHref = currentWindow.location.href;

  for (const dup of catalog.duplicates) {
    if (!matchStageFilter(dup.id, stageFilter)) continue;
    fileErrors.push({
      file: dup.files[0],
      files: dup.files,
      status: "invalid-definition",
      errors: [
        {
          source: "load",
          message: `Duplicate stage ID "${dup.id}" resolved from: ${dup.files.join(", ")}`,
        },
      ],
    });
  }

  for (const entry of catalog.entries) {
    if (!matchStageFilter(entry.id, stageFilter)) continue;

    const frameId = nextFrameId("discover");
    let resolveDiscover!: () => void;
    let rejectDiscover!: (reason?: unknown) => void;
    const discoverDone = new Promise<void>((res, rej) => {
      resolveDiscover = () => res();
      rejectDiscover = rej;
    });

    const unregister = registerHostBridgeChannel(
      frameId,
      {
        onDiscoverResult(payload) {
          for (const meta of payload.stages) {
            stages.push(toStageListEntry(meta, baseHref, statefulTools, globals));
          }
          for (const err of payload.fileErrors) {
            fileErrors.push({
              file: err.file,
              status: err.status,
              errors: [
                {
                  source: "load",
                  message: err.message,
                  ...(err.stack ? { stack: err.stack } : {}),
                },
              ],
            });
          }
          resolveDiscover();
        },
      },
      currentWindow,
    );

    const url = buildInternalIframeUrl(baseHref, {
      stage: entry.id,
      discover: true,
      frame: frameId,
    });
    const iframe = createRunnerIframe(currentWindow.document, url, 320, 240);
    iframe.addEventListener(
      "error",
      () => {
        rejectDiscover(new Error(`Failed to load discovery frame for "${entry.file}"`));
      },
      { once: true },
    );

    try {
      await withTimeout(discoverDone, timeoutMs, `Discovery for "${entry.file}"`);
    } catch (error) {
      const stageErr = toStageError(
        error instanceof Error && error.message.includes("timed out") ? "timeout" : "load",
        error,
      );
      fileErrors.push({
        file: entry.file,
        status: stageErr.source === "timeout" ? "timeout" : "load-error",
        errors: [stageErr],
      });
    } finally {
      unregister();
      iframe.remove();
    }
  }

  return { stages, fileErrors };
}

interface MatchedSceneTask {
  readonly id: string;
  readonly stageId: string;
  readonly sceneName: string;
}

export async function runCheck(
  options: StageAppConfig,
  checkOpts: CheckOptions = {},
  currentWindow: Window = window,
): Promise<CheckReport> {
  const timeoutMs = checkOpts.timeoutMs ?? options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const defaultVp = normalizeViewportConfig(options.viewport);
  const width =
    checkOpts.width && checkOpts.width > 0 ? Math.round(checkOpts.width) : (defaultVp.width ?? DEFAULT_CHECK_WIDTH);
  const height =
    checkOpts.height && checkOpts.height > 0
      ? Math.round(checkOpts.height)
      : (defaultVp.height ?? DEFAULT_CHECK_HEIGHT);
  const statefulTools = collectStatefulTools(options.toolbar);
  const baseHref = currentWindow.location.href;

  const { stages, fileErrors } = await discoverStages(
    options,
    checkOpts.stage,
    checkOpts.globals,
    timeoutMs,
    currentWindow,
  );

  const matchedTasks: MatchedSceneTask[] = [];
  for (const st of stages) {
    for (const sc of st.scenes) {
      const id = `${st.id}/${sc.name}`;
      if (!checkOpts.filter || id.includes(checkOpts.filter)) {
        matchedTasks.push({ id, stageId: st.id, sceneName: sc.name });
      }
    }
  }

  const sceneResults: SceneCheckResult[] = [];
  let executed = 0;

  for (const task of matchedTasks) {
    const startedAt = performance.now();
    const sceneUrl = buildCanvasUrl(baseHref, {
      stage: task.stageId,
      scene: task.sceneName,
      tools: statefulTools,
      globals: checkOpts.globals,
    });
    const frameId = nextFrameId("check");

    let resolveReady!: (handle: CanvasHostHandle) => void;
    let rejectReady!: (reason?: unknown) => void;
    const readyPromise = new Promise<CanvasHostHandle>((res, rej) => {
      resolveReady = res;
      rejectReady = rej;
    });

    const unregister = registerHostBridgeChannel(
      frameId,
      {
        async onCanvasReady(_payload, handle) {
          resolveReady(handle);
          return {
            ...(checkOpts.globals ? { globals: checkOpts.globals } : {}),
            deferMount: true,
          };
        },
      },
      currentWindow,
    );

    const iframeUrl = buildInternalIframeUrl(baseHref, {
      stage: task.stageId,
      scene: task.sceneName,
      tools: statefulTools,
      globals: checkOpts.globals,
      embedded: true,
      frame: frameId,
    });
    const iframe = createRunnerIframe(currentWindow.document, iframeUrl, width, height);
    iframe.addEventListener(
      "error",
      () => {
        rejectReady(new Error(`Failed to load scene frame for "${task.id}"`));
      },
      { once: true },
    );

    let status: SceneCheckStatus = "incomplete";
    let errors: StageError[] = [];
    let leakTracking: LeakTrackingStatus | null = null;
    let leakCount: number | null = null;
    let leaks: SceneCheckResult["leaks"] = null;
    let enteredMount = false;

    try {
      const handle = await withTimeout(readyPromise, timeoutMs, `Load "${task.id}"`);
      const preStatus = await withTimeout(handle.status(), timeoutMs, `Status "${task.id}"`);

      if (preStatus.errors.length > 0) {
        status = "load-error";
        errors = [...preStatus.errors];
      } else {
        enteredMount = true;
        executed += 1;
        await withTimeout(handle.mount(), timeoutMs, `Mount "${task.id}"`);
        const finalStatus: StageStatus = await withTimeout(handle.unmount(), timeoutMs, `Unmount "${task.id}"`);

        errors = [...finalStatus.errors];
        leakTracking = finalStatus.leakTracking;
        leakCount = finalStatus.leakCount;
        leaks = finalStatus.leaks;

        const hasLeaks = leakTracking === "active" && leakCount !== null && leakCount > 0;
        if (errors.length > 0 || hasLeaks) {
          status = "fail";
        } else if (leakTracking === "not-applicable" || (leakTracking === "active" && leakCount === 0)) {
          status = "pass";
        } else {
          status = "incomplete";
        }
      }
    } catch (error) {
      const stageErr = toStageError(
        error instanceof Error && error.message.includes("timed out") ? "timeout" : "load",
        error,
      );
      errors = [stageErr];
      if (stageErr.source === "timeout") {
        status = "timeout";
      } else {
        status = enteredMount ? "fail" : "load-error";
      }
      leakCount = null;
      leaks = null;
    } finally {
      unregister();
      iframe.remove();
    }

    sceneResults.push({
      id: task.id,
      status,
      durationMs: Math.round(performance.now() - startedAt),
      url: sceneUrl,
      viewport: { width, height },
      errors,
      leakTracking,
      leakCount,
      leaks,
    });
  }

  const matched = sceneResults.length;
  let passed = 0;
  let failed = 0;
  let incomplete = 0;
  for (const r of sceneResults) {
    if (r.status === "pass") {
      passed += 1;
    } else if (r.status === "incomplete") {
      incomplete += 1;
    } else {
      failed += 1;
    }
  }

  const ok = fileErrors.length === 0 && matched > 0 && matched === executed && executed === passed;

  return {
    ok,
    matched,
    executed,
    passed,
    failed,
    incomplete,
    fileErrors,
    scenes: sceneResults,
  };
}

export async function runCheckMode(
  target: HTMLElement | null,
  options: StageAppConfig,
  checkOpts: CheckOptions,
  currentWindow: Window = window,
): Promise<StageGlobalApi> {
  const defaultVp = normalizeViewportConfig(options.viewport);
  const api: StageGlobalApi = {
    list: () => discoverStages(options, undefined, checkOpts.globals, options.timeoutMs, currentWindow),
    status: async () => ({
      stage: checkOpts.stage ?? null,
      scene: null,
      globals: { ...checkOpts.globals },
      viewport: {
        width: checkOpts.width ?? defaultVp.width ?? DEFAULT_CHECK_WIDTH,
        height: checkOpts.height ?? defaultVp.height ?? DEFAULT_CHECK_HEIGHT,
      },
      mounted: false,
      controls: {},
      errors: [],
      leakTracking: null,
      leakCount: null,
      leaks: null,
    }),
    set: async () => api.status(),
    mount: async () => api.status(),
    unmount: async () => api.status(),
    check: (overrideOpts) => runCheck(options, { ...checkOpts, ...overrideOpts }, currentWindow),
  };
  currentWindow.__EMBRA_STAGE__ = api;

  const report = await runCheck(options, checkOpts, currentWindow);
  const host = target ?? currentWindow.document.body;
  const existing = currentWindow.document.getElementById("stage-report");
  if (existing) {
    existing.remove();
  }
  const pre = currentWindow.document.createElement("pre");
  pre.id = "stage-report";
  pre.setAttribute("data-stage-check", "done");
  pre.textContent = JSON.stringify(report, null, 2);
  host.appendChild(pre);

  return api;
}
