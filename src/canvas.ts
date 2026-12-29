import { scope, scopeMap, writable } from "embra";
import { type LeakSnapshot, type LeakTracker, trackLeaks } from "embra/debug";
import { listen } from "embra/dom";
import {
  type CanvasHostHandle,
  type DiscoveredStageMeta,
  type DiscoveryPayload,
  type HostBridgeChannel,
  probeParentHostBridge,
} from "./bridge";
import { type ControlSignalBag, createControlSignals, getDefaultControlValues, resolveControlValues } from "./controls";
import { validateStageModule } from "./define";
import {
  cloneLeakSnapshots,
  createErrorCollector,
  probeLeakTracking,
  settle,
  toStageError,
  yieldMacrotask,
} from "./diagnostics";
import { collectStatefulTools, getBaselineGlobals, parseGlobalsFromRaw, resolveGlobals } from "./globals";
import type {
  CheckOptions,
  CheckReport,
  LeakTrackingStatus,
  NormalizedScene,
  RendererSession,
  StageAppConfig,
  StageCanvasContext,
  StageColorScheme,
  StageDefinition,
  StageError,
  StageGlobalApi,
  StageGlobals,
  StageLayout,
  StageListResult,
  StageStatus,
} from "./types";
import {
  formatPageTitle,
  matchStageFilter,
  type NormalizedStageCatalog,
  type NormalizedStageEntry,
  type ParsedStageUrl,
  parseControlsFromUrl,
  resolveBaseTitle,
} from "./url";

export interface CanvasRunDeps {
  readonly list: () => Promise<StageListResult>;
  readonly check: (options?: CheckOptions) => Promise<CheckReport>;
}

function applyLayoutStyles(container: HTMLElement, layout: StageLayout, doc: Document): void {
  if (doc.body) {
    doc.body.style.margin = "0";
  }
  container.style.boxSizing = "border-box";
  container.style.minHeight = "100vh";
  if (layout === "fullscreen") {
    container.style.padding = "0";
    container.style.width = "100%";
    container.style.display = "block";
    container.style.alignItems = "";
    container.style.justifyContent = "";
  } else if (layout === "centered") {
    container.style.padding = "16px";
    container.style.width = "100%";
    container.style.display = "flex";
    container.style.alignItems = "center";
    container.style.justifyContent = "center";
  } else {
    container.style.padding = "16px";
    container.style.width = "100%";
    container.style.display = "block";
    container.style.alignItems = "";
    container.style.justifyContent = "";
  }
}

export async function runDiscoveryInCanvas(
  catalog: NormalizedStageCatalog,
  parsed: ParsedStageUrl,
  currentWindow: Window,
  defaultLayout: StageLayout = "padded",
): Promise<void> {
  const probe = probeParentHostBridge(parsed.frame, currentWindow);
  if (!probe.ok) {
    throw new Error(probe.reason);
  }

  const stages: DiscoveredStageMeta[] = [];
  const fileErrors: DiscoveryPayload["fileErrors"][number][] = [];

  for (const entry of catalog.entries) {
    if (!matchStageFilter(entry.id, parsed.stage)) continue;
    try {
      const mod = await entry.loader();
      const validated = validateStageModule(mod, entry.file);
      if (!validated.ok) {
        fileErrors.push({
          file: entry.file,
          status: "invalid-definition",
          message: validated.errors.map((e) => e.message).join("; "),
        });
        continue;
      }
      const def = validated.stage;
      const layout: StageLayout = def.layout ?? defaultLayout;
      const scenes = Object.keys(def.scenes).map((name) => {
        const sc = def.scenes[name];
        return {
          name,
          ...(sc.description ? { description: sc.description } : {}),
          ...(sc.layout ? { layout: sc.layout } : {}),
          controls: sc.controls,
        };
      });
      stages.push({
        id: entry.id,
        file: entry.file,
        title: def.title ?? entry.id,
        ...(def.description ? { description: def.description } : {}),
        layout,
        scenes,
      });
    } catch (error) {
      const stageErr = toStageError("load", error);
      fileErrors.push({
        file: entry.file,
        status: "load-error",
        message: stageErr.message,
        ...(stageErr.stack ? { stack: stageErr.stack } : {}),
      });
    }
  }

  probe.channel.onDiscoverResult?.({ stages, fileErrors });
}

function renderCanvasError(container: HTMLElement, message: string, doc: Document): void {
  const pre = doc.createElement("pre");
  pre.setAttribute("data-stage-error", "true");
  pre.style.margin = "16px";
  pre.style.padding = "12px 14px";
  pre.style.borderRadius = "6px";
  pre.style.background = "#2a1210";
  pre.style.color = "#ffd5cc";
  pre.style.border = "1px solid #fb4a1b";
  pre.style.fontFamily = "ui-monospace, SFMono-Regular, Menlo, monospace";
  pre.style.fontSize = "12px";
  pre.style.whiteSpace = "pre-wrap";
  pre.textContent = message;
  container.textContent = "";
  container.appendChild(pre);
}

export async function runCanvasMode(
  target: HTMLElement | null,
  options: StageAppConfig,
  catalog: NormalizedStageCatalog,
  parsed: ParsedStageUrl,
  deps: CanvasRunDeps,
  currentWindow: Window,
): Promise<StageGlobalApi> {
  const defaultLayout: StageLayout = options.layout ?? "padded";
  if (parsed.discover) {
    await runDiscoveryInCanvas(catalog, parsed, currentWindow, defaultLayout);
    const noopApi: StageGlobalApi = {
      list: deps.list,
      status: async () => ({
        stage: parsed.stage,
        scene: null,
        globals: {},
        viewport: { width: currentWindow.innerWidth, height: currentWindow.innerHeight },
        mounted: false,
        controls: {},
        errors: [],
        leakTracking: null,
        leakCount: null,
        leaks: null,
      }),
      set: async () => noopApi.status(),
      mount: async () => noopApi.status(),
      unmount: async () => noopApi.status(),
      check: deps.check,
    };
    currentWindow.__EMBRA_STAGE__ = noopApi;
    return noopApi;
  }

  const doc = currentWindow.document;
  const preMountErrors: StageError[] = [];
  let bridgeChannel: HostBridgeChannel | null = null;
  const statefulTools = collectStatefulTools(options.toolbar);

  if (parsed.embedded) {
    const probe = probeParentHostBridge(parsed.frame, currentWindow);
    if (!probe.ok) {
      preMountErrors.push({ source: "bridge", message: probe.reason });
      if (target) {
        renderCanvasError(target, probe.reason, doc);
      }
    } else {
      bridgeChannel = probe.channel;
    }
  }

  let notifyStatus: (() => void) | undefined;
  const errorCollector = createErrorCollector(currentWindow, () => {
    notifyStatus?.();
  });

  // Resolve and load stage module
  let stageEntry: NormalizedStageEntry | null = null;
  let stageDef: StageDefinition | null = null;
  let activeScene: NormalizedScene | null = null;

  if (preMountErrors.length === 0) {
    if (parsed.stage !== null) {
      const dup = catalog.duplicates.find((d) => d.id === parsed.stage);
      if (dup) {
        preMountErrors.push({
          source: "load",
          message: `Duplicate stage ID "${dup.id}" from: ${dup.files.join(", ")}`,
        });
      } else {
        stageEntry = catalog.byId.get(parsed.stage) ?? null;
        if (!stageEntry) {
          preMountErrors.push({
            source: "load",
            message: `Stage "${parsed.stage}" not found.`,
          });
        }
      }
    } else if (catalog.entries.length > 0) {
      stageEntry = catalog.entries[0];
    } else {
      preMountErrors.push({
        source: "load",
        message: "No stages available.",
      });
    }
  }

  if (stageEntry && preMountErrors.length === 0) {
    try {
      const mod = await stageEntry.loader();
      const validated = validateStageModule(mod, stageEntry.file);
      if (!validated.ok) {
        preMountErrors.push(...validated.errors);
      } else {
        stageDef = validated.stage;
        const sceneNames = Object.keys(stageDef.scenes);
        if (parsed.scene !== null) {
          activeScene = Object.hasOwn(stageDef.scenes, parsed.scene) ? stageDef.scenes[parsed.scene] : null;
          if (!activeScene) {
            preMountErrors.push({
              source: "load",
              message: `Scene "${parsed.scene}" not found in stage "${stageEntry.id}".`,
            });
          }
        } else {
          activeScene = stageDef.scenes[sceneNames[0]];
        }
      }
    } catch (error) {
      preMountErrors.push(toStageError("load", error));
    }
  }

  const container = target;
  if (!container) {
    preMountErrors.push({ source: "load", message: "Missing target container element." });
  }

  const hostScope = scope();
  const baselineGlobals = getBaselineGlobals(statefulTools, stageDef?.globals, activeScene?.globals);
  let globalValues: Record<string, unknown> = { ...baselineGlobals };
  const globals$ = hostScope.use(writable<StageGlobals>({ ...baselineGlobals }));
  const mql = currentWindow.matchMedia?.("(prefers-color-scheme: dark)");
  const colorScheme$ = hostScope.use(writable<StageColorScheme>(mql?.matches ? "dark" : "light"));
  if (!bridgeChannel && mql) {
    hostScope.use(
      listen(mql, "change", (e) => {
        colorScheme$.set(e.matches ? "dark" : "light");
      }),
    );
  }
  const setupScope = hostScope.use(scope());
  const toolScopes = hostScope.use(scopeMap<string>());
  const baseCanvasCtx: Omit<StageCanvasContext, "scope"> = {
    window: currentWindow,
    document: doc,
    stage: stageEntry?.id ?? parsed.stage,
    scene: activeScene?.name ?? parsed.scene,
    colorScheme$,
  };
  const appliedValues = new Map<string, unknown>();

  const applyToolValues = async (nextValues: Readonly<Record<string, unknown>>, forceAll: boolean): Promise<void> => {
    for (const tool of statefulTools) {
      const nextVal = nextValues[tool.id];
      if (!forceAll && appliedValues.has(tool.id) && Object.is(appliedValues.get(tool.id), nextVal)) {
        continue;
      }
      try {
        toolScopes.flush(tool.id);
      } catch (error) {
        preMountErrors.push(toStageError("load", error));
      }
      appliedValues.set(tool.id, nextVal);
      if (tool.apply) {
        const toolScope = toolScopes.use(tool.id, scope());
        try {
          const disposer = await tool.apply(nextVal, { ...baseCanvasCtx, scope: toolScope });
          if (typeof disposer === "function") {
            if (toolScope.disposed) {
              disposer();
            } else {
              toolScope.use(disposer);
            }
          }
        } catch (error) {
          preMountErrors.push(toStageError("load", error));
        }
      }
    }
  };

  let mounted = false;
  let session: RendererSession | null = null;
  let controlBag: ControlSignalBag | null = null;
  let activeTracker: LeakTracker | null = null;
  let leakTracking: LeakTrackingStatus | null = null;
  let leakCount: number | null = null;
  let leaks: LeakSnapshot[] | null = null;
  let controlValues: Record<string, unknown> = activeScene ? getDefaultControlValues(activeScene.controls) : {};

  const getStatus = (): StageStatus => ({
    stage: stageEntry?.id ?? parsed.stage,
    scene: activeScene?.name ?? parsed.scene,
    globals: { ...globalValues },
    viewport: {
      width: Math.round(currentWindow.innerWidth),
      height: Math.round(currentWindow.innerHeight),
    },
    mounted,
    controls: { ...controlValues },
    errors: [...preMountErrors, ...errorCollector.getErrors()],
    leakTracking,
    leakCount,
    leaks,
  });

  notifyStatus = () => {
    bridgeChannel?.onStatusChange?.(getStatus());
  };

  const unmount = async (): Promise<StageStatus> => {
    if (!mounted && !session && !activeTracker && !controlBag) {
      return getStatus();
    }
    try {
      if (session) {
        await session.dispose();
        await session.flush?.();
      }
      await yieldMacrotask();
    } catch (error) {
      preMountErrors.push(toStageError("error", error));
    } finally {
      if (activeTracker) {
        const rawLeaks = activeTracker.leaks();
        leakCount = activeTracker.size;
        leaks = cloneLeakSnapshots(rawLeaks);
        activeTracker.stop();
        activeTracker = null;
      }
      session = null;
      controlBag?.dispose();
      controlBag = null;
      mounted = false;
      (container as HTMLElement).textContent = "";
      notifyStatus?.();
    }
    return getStatus();
  };

  const mount = async (): Promise<StageStatus> => {
    if (mounted || session || activeTracker) {
      await unmount();
    }
    if (!stageDef || !activeScene || !container || preMountErrors.length > 0) {
      if (preMountErrors.length > 0 && container && !parsed.embedded) {
        renderCanvasError(container, preMountErrors.map((e) => e.message).join("\n"), doc);
      }
      notifyStatus?.();
      return getStatus();
    }

    const layout: StageLayout = activeScene.layout ?? stageDef.layout ?? defaultLayout;
    applyLayoutStyles(container, layout, doc);
    errorCollector.clear();

    const nextTracking = probeLeakTracking(stageDef.renderer.capabilities);
    leakTracking = nextTracking;
    leakCount = null;
    leaks = null;

    controlBag = createControlSignals(activeScene.controls, controlValues, (key, value) => {
      controlValues[key] = value;
      bridgeChannel?.onControlsFromComponent?.({ [key]: value });
      notifyStatus?.();
    });

    activeTracker = nextTracking === "active" ? trackLeaks({ exclude: [hostScope] }) : null;
    let mountError: unknown = null;
    try {
      session = stageDef.renderer.mount(container, activeScene.render, {
        controls: controlBag.controls,
        globals$,
        colorScheme$,
      });
      mounted = true;
      notifyStatus?.();
      await settle(() => session?.flush?.());
    } catch (error) {
      mountError = error;
      preMountErrors.push(toStageError("error", error));
      mounted = false;
    }

    if (mountError !== null) {
      await unmount();
    } else {
      notifyStatus?.();
    }
    return getStatus();
  };

  const set = async (patch: Record<string, unknown> | null): Promise<StageStatus> => {
    if (!activeScene) {
      return getStatus();
    }
    if (patch === null) {
      controlValues = getDefaultControlValues(activeScene.controls);
    } else {
      controlValues = resolveControlValues(activeScene.controls, {
        ...controlValues,
        ...patch,
      });
    }
    if (controlBag) {
      controlBag.setFromHost(controlValues);
      await settle(() => session?.flush?.());
    }
    notifyStatus?.();
    return getStatus();
  };

  const setGlobals = async (values: Readonly<Record<string, unknown>>): Promise<StageStatus> => {
    const parsedNext = parseGlobalsFromRaw(statefulTools, values);
    for (const message of parsedNext.errors) {
      preMountErrors.push({ source: "load", message });
    }
    globalValues = resolveGlobals(statefulTools, baselineGlobals, parsedNext.values);
    globals$.set({ ...globalValues });
    await applyToolValues(globalValues, false);
    if (mounted) {
      await settle(() => session?.flush?.());
    }
    notifyStatus?.();
    return getStatus();
  };

  let resolveInit!: () => void;
  const initReady = new Promise<void>((resolve) => {
    resolveInit = resolve;
  });

  const hostHandle: CanvasHostHandle = {
    setControls: async (patch) => {
      await initReady;
      return set(patch);
    },
    setGlobals: async (values) => {
      await initReady;
      return setGlobals(values);
    },
    setColorScheme: (scheme) => {
      colorScheme$.set(scheme);
    },
    mount: async () => {
      await initReady;
      return mount();
    },
    unmount: async () => {
      await initReady;
      return unmount();
    },
    status: async () => {
      await initReady;
      return getStatus();
    },
  };

  if (bridgeChannel && currentWindow.addEventListener) {
    currentWindow.addEventListener("resize", () => notifyStatus?.());
  }

  if (!parsed.embedded && stageDef && stageEntry) {
    const baseTitle = resolveBaseTitle(doc.title, options.brand?.title);
    doc.title = formatPageTitle(stageDef.title ?? stageEntry.id, activeScene?.name ?? null, baseTitle);
  }

  let shouldAutoMount = true;
  let incomingGlobals: Readonly<Record<string, unknown>> = parsed.globalsRaw;

  if (bridgeChannel) {
    try {
      const schemaPayload =
        stageDef && stageEntry
          ? {
              title: stageDef.title ?? stageEntry.id,
              ...(stageDef.description ? { description: stageDef.description } : {}),
              layout: (stageDef.layout ?? defaultLayout) as StageLayout,
              ...(stageDef.globals ? { stageGlobals: stageDef.globals } : {}),
              ...(activeScene?.globals ? { sceneGlobals: activeScene.globals } : {}),
              ...(stageDef.viewport !== undefined ? { stageViewport: stageDef.viewport } : {}),
              ...(activeScene?.viewport !== undefined ? { sceneViewport: activeScene.viewport } : {}),
              scenes: Object.keys(stageDef.scenes).map((name) => ({
                name,
                ...(stageDef.scenes[name].description ? { description: stageDef.scenes[name].description } : {}),
                ...(stageDef.scenes[name].layout ? { layout: stageDef.scenes[name].layout } : {}),
                controls: stageDef.scenes[name].controls,
              })),
              activeScene: activeScene ? activeScene.name : null,
              controls: activeScene ? activeScene.controls : {},
            }
          : {
              title: parsed.stage ?? "Error",
              layout: defaultLayout,
              scenes: [],
              activeScene: null,
              controls: {},
            };

      const resolved = await bridgeChannel.onCanvasReady?.(schemaPayload, hostHandle);
      if (resolved?.deferMount === true) {
        shouldAutoMount = false;
      }
      if (activeScene && resolved?.controls) {
        controlValues = resolveControlValues(activeScene.controls, resolved.controls);
      }
      if (resolved?.globals) {
        incomingGlobals = resolved.globals;
      }
      if (resolved?.colorScheme) {
        colorScheme$.set(resolved.colorScheme);
      }
    } catch (error) {
      preMountErrors.push(toStageError("bridge", error));
    }
  } else if (activeScene) {
    const urlOverrides = parseControlsFromUrl(activeScene.controls, parsed.controlsRaw);
    controlValues = resolveControlValues(activeScene.controls, urlOverrides);
  }

  if (preMountErrors.length === 0) {
    const parsedGlobals = parseGlobalsFromRaw(statefulTools, incomingGlobals);
    for (const message of parsedGlobals.errors) {
      preMountErrors.push({ source: "load", message });
    }
    globalValues = resolveGlobals(statefulTools, baselineGlobals, parsedGlobals.values);
    globals$.set({ ...globalValues });
  }

  if (preMountErrors.length === 0 && options.setup) {
    try {
      const setupDisposer = await options.setup({ ...baseCanvasCtx, scope: setupScope });
      if (typeof setupDisposer === "function") {
        setupScope.use(setupDisposer);
      }
    } catch (error) {
      preMountErrors.push(toStageError("load", error));
    }
  }

  if (preMountErrors.length === 0) {
    await applyToolValues(globalValues, true);
  }
  resolveInit();

  const api: StageGlobalApi = {
    list: deps.list,
    status: async () => getStatus(),
    set,
    mount,
    unmount,
    check: deps.check,
  };
  currentWindow.__EMBRA_STAGE__ = api;

  if (shouldAutoMount && preMountErrors.length === 0 && stageDef && activeScene) {
    await mount();
  } else if (preMountErrors.length > 0) {
    if (container && !parsed.embedded) {
      renderCanvasError(container, preMountErrors.map((e) => e.message).join("\n"), doc);
    }
    notifyStatus?.();
  }

  return api;
}
