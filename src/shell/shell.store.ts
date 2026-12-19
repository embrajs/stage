import { type Disposer, type OwnedScope, scope } from "@embra/disposable";
import { listen } from "@embra/dom";
import { batch, computed, derived, type Readable, writable } from "@embra/reactivity";
import { type CanvasHostHandle, registerHostBridgeChannel } from "../bridge";
import { discoverStages, runCheck } from "../check";
import { diffNonDefaultControls, resolveControlValues } from "../controls";
import { formatCopyForAgent } from "../copy-for-agent";
import {
  coerceGlobalValue,
  collectStatefulTools,
  getBaselineGlobals,
  type NormalizedViewport,
  normalizeViewportConfig,
  parseGlobalsFromRaw,
  resolveGlobals,
} from "../globals";
import { readInjectedManifest, STAGE_MANIFEST_EVENT, type StageManifestMap } from "../manifest";
import type {
  CheckOptions,
  ControlSchema,
  StageAppConfig,
  StageBrandConfig,
  StageGlobalApi,
  StageStatus,
  StageTool,
  ToolbarConfig,
  ToolShellContext,
  ViewportSize,
} from "../types";
import {
  buildCanvasUrl,
  buildInternalIframeUrl,
  buildShellUrl,
  formatPageTitle,
  type NormalizedStageCatalog,
  type ParsedStageUrl,
  parseControlsFromUrl,
  resolveBaseTitle,
} from "../url";
import { createToolUi } from "./tool-ui";
import type { ShellTheme, ShellThemeMode, StageMetaState } from "./types";

const PREFS_STORAGE_KEY = "@embra/stage:prefs";

let shellFrameCounter = 0;
function nextShellFrameId(): string {
  shellFrameCounter += 1;
  return `shell-${Date.now()}-${shellFrameCounter}`;
}

function defaultStatus(
  stage: string | null,
  scene: string | null,
  globals: Readonly<Record<string, unknown>>,
): StageStatus {
  return {
    stage,
    scene,
    globals: { ...globals },
    viewport: { width: 0, height: 0 },
    mounted: false,
    controls: {},
    errors: [],
    leakTracking: null,
    leakCount: null,
    leaks: null,
  };
}

function applyOverridesForSchema(
  schema: ControlSchema,
  incoming: Readonly<Record<string, unknown>>,
): Record<string, unknown> {
  const resolved = resolveControlValues(schema, incoming);
  return diffNonDefaultControls(schema, resolved);
}

interface StoredPrefs {
  readonly shellThemeMode: ShellThemeMode;
}

function readStoredPrefs(win: Window): StoredPrefs {
  const fallback: StoredPrefs = { shellThemeMode: "system" };
  try {
    const raw = win.localStorage?.getItem(PREFS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as { shellThemeMode?: unknown };
    const shellThemeMode: ShellThemeMode =
      parsed.shellThemeMode === "light" || parsed.shellThemeMode === "dark" || parsed.shellThemeMode === "system"
        ? parsed.shellThemeMode
        : "system";
    return { shellThemeMode };
  } catch {
    return fallback;
  }
}

function writeStoredPrefs(win: Window, prefs: StoredPrefs): void {
  try {
    win.localStorage?.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore restricted storage environments
  }
}

function collectSceneDescriptions(
  scenes: readonly { readonly name: string; readonly description?: string }[],
): Readonly<Record<string, string>> | undefined {
  let result: Record<string, string> | undefined;
  for (const sc of scenes) {
    if (sc.description) {
      if (!result) result = {};
      result[sc.name] = sc.description;
    }
  }
  return result;
}

export interface ShellStore {
  readonly scope: OwnedScope;
  readonly brand?: StageBrandConfig;
  readonly toolbar: ToolbarConfig;
  readonly activeStageId$: Readable<string | null>;
  readonly activeSceneName$: Readable<string | null>;
  readonly viewportWidth$: Readable<number | null>;
  readonly viewportHeight$: Readable<number | null>;
  readonly inspectorOpen$: Readable<boolean>;
  readonly shellThemeMode$: Readable<ShellThemeMode>;
  readonly shellTheme$: Readable<ShellTheme>;
  readonly pageTitle$: Readable<string>;
  readonly stageMetaMap$: Readable<ReadonlyMap<string, StageMetaState>>;
  readonly activeSceneDescription$: Readable<string | undefined>;
  readonly activeSchema$: Readable<ControlSchema>;
  readonly canvasStatus$: Readable<StageStatus>;
  readonly iframeSrc$: Readable<string>;
  readonly canvasUrl$: Readable<string>;
  readonly controlValues$: Readable<Record<string, unknown>>;
  readonly globals$: Readable<Record<string, unknown>>;
  readonly api: StageGlobalApi & { dispose(): void };
  selectStage(stageId: string, sceneName?: string | null): void;
  setViewport(width: number | null, height?: number | null): void;
  setViewportWidth(width: number): void;
  setMeasuredViewport(width: number, height: number): void;
  commitViewport(): void;
  setPatch(patch: Record<string, unknown> | null): Promise<StageStatus>;
  setGlobal(id: string, value: unknown): void;
  resetGlobal(id: string): void;
  getToolContext<T>(tool: StageTool<T>, compact$?: Readable<boolean>): ToolShellContext<T>;
  toggleMount(): void;
  setShellThemeMode(mode: ShellThemeMode): void;
  openInspector(): void;
  toggleInspector(): void;
  copyForAgent(): void;
  startBackgroundDiscovery(): void;
}

export function createShellStore(
  options: StageAppConfig,
  catalog: NormalizedStageCatalog,
  parsed: ParsedStageUrl,
  currentWindow: Window,
): ShellStore {
  const toolbar: ToolbarConfig = options.toolbar ?? {};
  const statefulTools = collectStatefulTools(toolbar);
  const statefulById = new Map<string, StageTool<any>>();
  for (const tool of statefulTools) {
    statefulById.set(tool.id, tool);
  }

  const initialStage = parsed.stage && catalog.byId.has(parsed.stage) ? parsed.stage : (catalog.entries[0]?.id ?? null);
  const shellScope = scope({ name: "stage:shell" });
  const storedPrefs = readStoredPrefs(currentWindow);

  const initialMeta = new Map<string, StageMetaState>();
  const injectedManifest = readInjectedManifest(currentWindow);
  if (injectedManifest) {
    for (const entry of catalog.entries) {
      const m = injectedManifest[entry.id];
      if (m) {
        initialMeta.set(entry.id, {
          title: m.title,
          ...(m.description ? { description: m.description } : {}),
          scenes: m.scenes,
        });
      }
    }
  }

  const globalViewport = normalizeViewportConfig(options.viewport);
  const hasUrlViewport = parsed.width !== null || parsed.height !== null;
  const initialGlobalOverrides = parseGlobalsFromRaw(statefulTools, parsed.globalsRaw).values;

  const activeStageId$ = shellScope.use(writable<string | null>(initialStage));
  const activeSceneName$ = shellScope.use(writable<string | null>(parsed.scene));
  const sceneViewport$ = shellScope.use(writable<NormalizedViewport>(globalViewport));
  const userViewportOverride$ = shellScope.use(
    writable<NormalizedViewport | null>(hasUrlViewport ? { width: parsed.width, height: parsed.height } : null),
  );
  const viewportWidth$ = shellScope.use(
    computed(() => {
      const override = userViewportOverride$.get();
      return override ? override.width : sceneViewport$.get().width;
    }),
  );
  const viewportHeight$ = shellScope.use(
    computed(() => {
      const override = userViewportOverride$.get();
      return override ? override.height : sceneViewport$.get().height;
    }),
  );

  const activeStageGlobals$ = shellScope.use(writable<Readonly<Record<string, unknown>> | undefined>(undefined));
  const activeSceneGlobals$ = shellScope.use(writable<Readonly<Record<string, unknown>> | undefined>(undefined));
  const baselineGlobals$ = shellScope.use(
    derived([activeStageGlobals$, activeSceneGlobals$], (stageGlobals, sceneGlobals) =>
      getBaselineGlobals(statefulTools, stageGlobals, sceneGlobals),
    ),
  );
  const userGlobalOverrides$ = shellScope.use(writable<Record<string, unknown>>(initialGlobalOverrides));
  const globals$ = shellScope.use(
    derived([baselineGlobals$, userGlobalOverrides$], (baseline, overrides) =>
      resolveGlobals(statefulTools, baseline, overrides),
    ),
  );

  const inspectorOpen$ = shellScope.use(writable<boolean>(true));
  const shellThemeMode$ = shellScope.use(writable<ShellThemeMode>(storedPrefs.shellThemeMode));
  const prefersDark$ = shellScope.use(writable<boolean>(false));
  const mediaQuery = currentWindow.matchMedia?.("(prefers-color-scheme: dark)");
  if (mediaQuery) {
    prefersDark$.set(mediaQuery.matches);
    shellScope.use(
      listen(mediaQuery, "change", (e) => {
        prefersDark$.set(e.matches);
      }),
    );
  }
  const shellTheme$ = shellScope.use(
    computed<ShellTheme>(() => {
      const mode = shellThemeMode$.get();
      if (mode === "system") return prefersDark$.get() ? "dark" : "light";
      return mode;
    }),
  );
  shellScope.use(
    shellTheme$.subscribe(
      (scheme) => {
        activeHandle?.setColorScheme?.(scheme);
      },
      { sync: true, immediate: false },
    ),
  );

  const stageMetaMap$ = shellScope.use(writable<ReadonlyMap<string, StageMetaState>>(initialMeta));
  const baseTitle = resolveBaseTitle(currentWindow.document.title, options.brand?.title);
  const pageTitle$ = shellScope.use(
    derived([activeStageId$, activeSceneName$, stageMetaMap$], (stageId, sceneName, metaMap) => {
      if (!stageId) return baseTitle;
      const rawTitle = metaMap.get(stageId)?.title || stageId;
      return formatPageTitle(rawTitle, sceneName, baseTitle);
    }),
  );
  const activeSceneDescription$ = shellScope.use(
    derived([activeStageId$, activeSceneName$, stageMetaMap$], (stageId, sceneName, metaMap) => {
      if (!stageId || !sceneName) return undefined;
      return metaMap.get(stageId)?.sceneDescriptions?.[sceneName];
    }),
  );
  const activeSchema$ = shellScope.use(writable<ControlSchema>({}));
  const overrides$ = shellScope.use(writable<Record<string, unknown>>({}));
  const measuredViewport$ = shellScope.use(writable<ViewportSize>({ width: 0, height: 0 }));
  const sessionStatus$ = shellScope.use(
    writable<StageStatus>(defaultStatus(initialStage, parsed.scene, globals$.get())),
  );
  const canvasStatus$ = shellScope.use(
    derived(
      [sessionStatus$, measuredViewport$, globals$],
      (session, measured, globals): StageStatus => ({
        ...session,
        globals,
        viewport: measured.width > 0 ? measured : session.viewport,
      }),
    ),
  );
  const iframeSrc$ = shellScope.use(writable<string>(""));

  const controlValues$ = shellScope.use(derived(sessionStatus$, (st) => st.controls));
  const canvasUrl$ = shellScope.use(
    derived(
      [activeStageId$, activeSceneName$, baselineGlobals$, globals$, activeSchema$, controlValues$],
      (stage, scene, baselineGlobals, globals, schema, controls) =>
        buildCanvasUrl(currentWindow.location.href, {
          stage,
          scene,
          tools: statefulTools,
          baselineGlobals,
          globals,
          schema,
          controls,
        }),
    ),
  );

  const toolUi = createToolUi();
  const liveLoadedStages = new Set<string>();
  let disposed = false;

  shellScope.use(
    listen(currentWindow, STAGE_MANIFEST_EVENT, (e) => {
      const nextManifest = (e as CustomEvent<StageManifestMap | undefined>).detail;
      if (!nextManifest) return;
      const curMap = stageMetaMap$.get();
      const nextMap = new Map<string, StageMetaState>();
      for (const entry of catalog.entries) {
        const m = nextManifest[entry.id];
        const prev = curMap.get(entry.id);
        if (m) {
          nextMap.set(entry.id, {
            title: m.title,
            ...(m.description ? { description: m.description } : {}),
            scenes: m.scenes,
            ...(prev?.sceneDescriptions ? { sceneDescriptions: prev.sceneDescriptions } : {}),
          });
        } else if (prev && liveLoadedStages.has(entry.id)) {
          nextMap.set(entry.id, prev);
        }
      }
      stageMetaMap$.set(nextMap);
    }),
  );

  let pendingRawUrlControls: Readonly<Record<string, string>> | null =
    Object.keys(parsed.controlsRaw).length > 0 ? parsed.controlsRaw : null;

  let activeHandle: CanvasHostHandle | null = null;
  let unregisterChannel: Disposer | null = null;
  let activeFrameId = nextShellFrameId();

  const syncUrl = (): void => {
    const status = canvasStatus$.get();
    const nextUrl = buildShellUrl(currentWindow.location.href, {
      stage: activeStageId$.get(),
      scene: activeSceneName$.get(),
      tools: statefulTools,
      baselineGlobals: baselineGlobals$.get(),
      globals: globals$.get(),
      width: viewportWidth$.get(),
      height: viewportHeight$.get(),
      schema: activeSchema$.get(),
      controls: status.controls,
    });
    try {
      currentWindow.history.replaceState(null, "", nextUrl);
    } catch {
      // Ignore restricted history environments
    }
  };

  const connectIframe = (): void => {
    unregisterChannel?.();
    activeHandle = null;
    const stageId = activeStageId$.get();
    const sceneName = activeSceneName$.get();

    if (!stageId) {
      iframeSrc$.set("about:blank");
      return;
    }

    const frameId = nextShellFrameId();
    activeFrameId = frameId;

    unregisterChannel = registerHostBridgeChannel(
      frameId,
      {
        async onCanvasReady(payload, handle) {
          if (frameId !== activeFrameId) {
            return {};
          }
          activeHandle = handle;
          liveLoadedStages.add(stageId);
          const nextMap = new Map(stageMetaMap$.get());
          const sceneDescriptions = collectSceneDescriptions(payload.scenes);
          nextMap.set(stageId, {
            title: payload.title,
            ...(payload.description ? { description: payload.description } : {}),
            scenes: payload.scenes.map((sc) => sc.name),
            ...(sceneDescriptions ? { sceneDescriptions } : {}),
          });
          let fullValues!: Record<string, unknown>;
          let resolvedGlobals!: Readonly<Record<string, unknown>>;
          batch(() => {
            stageMetaMap$.set(nextMap);
            if (payload.activeScene) {
              activeSceneName$.set(payload.activeScene);
            }
            activeSchema$.set(payload.controls);
            activeStageGlobals$.set(payload.stageGlobals);
            activeSceneGlobals$.set(payload.sceneGlobals);
            sceneViewport$.set(
              normalizeViewportConfig(payload.sceneViewport ?? payload.stageViewport ?? options.viewport),
            );

            let baseOverrides = { ...overrides$.peek() };
            if (pendingRawUrlControls) {
              baseOverrides = {
                ...parseControlsFromUrl(payload.controls, pendingRawUrlControls),
                ...baseOverrides,
              };
              pendingRawUrlControls = null;
            }

            const cleanOverrides = applyOverridesForSchema(payload.controls, baseOverrides);
            overrides$.set(cleanOverrides);
            fullValues = resolveControlValues(payload.controls, cleanOverrides);
            resolvedGlobals = globals$.get();
            sessionStatus$.set({
              ...sessionStatus$.peek(),
              stage: stageId,
              scene: payload.activeScene,
              globals: resolvedGlobals,
              controls: fullValues,
            });
          });
          syncUrl();
          return { controls: fullValues, globals: resolvedGlobals, colorScheme: shellTheme$.get() };
        },
        onControlsFromComponent(patch) {
          if (frameId !== activeFrameId) return;
          const schema = activeSchema$.get();
          const merged = { ...overrides$.get(), ...patch };
          const clean = applyOverridesForSchema(schema, merged);
          overrides$.set(clean);
          syncUrl();
        },
        onStatusChange(status) {
          if (frameId !== activeFrameId) return;
          sessionStatus$.set(status);
        },
      },
      currentWindow,
    );

    iframeSrc$.set(
      buildInternalIframeUrl(currentWindow.location.href, {
        stage: stageId,
        scene: sceneName,
        tools: statefulTools,
        baselineGlobals: baselineGlobals$.get(),
        globals: globals$.get(),
        embedded: true,
        frame: frameId,
      }),
    );
  };

  const selectStage = (stageId: string, sceneName: string | null = null): void => {
    if (activeStageId$.get() === stageId && sceneName === activeSceneName$.get()) {
      return;
    }
    pendingRawUrlControls = null;
    const meta = stageMetaMap$.get().get(stageId);
    const nextScene = sceneName ?? meta?.scenes[0] ?? null;
    batch(() => {
      overrides$.set({});
      activeSchema$.set({});
      activeStageGlobals$.set(undefined);
      activeSceneGlobals$.set(undefined);
      sceneViewport$.set(globalViewport);
      activeStageId$.set(stageId);
      activeSceneName$.set(nextScene);
      sessionStatus$.set(defaultStatus(stageId, nextScene, globals$.get()));
    });
    syncUrl();
    connectIframe();
  };

  const pushOrReloadGlobal = (tool: StageTool<any>, prevValue: unknown, nextValue: unknown): void => {
    const nextGlobals = globals$.get();
    syncUrl();
    const shouldReload =
      typeof tool.reload === "function"
        ? tool.reload(prevValue, nextValue, { colorScheme: shellTheme$.get() })
        : Boolean(tool.reload);
    if (shouldReload) {
      connectIframe();
      return;
    }
    if (activeHandle) {
      const frameSnapshot = activeFrameId;
      void activeHandle.setGlobals(nextGlobals).then((st) => {
        if (frameSnapshot === activeFrameId) {
          sessionStatus$.set(st);
        }
      });
    }
  };

  const setGlobal = (id: string, value: unknown): void => {
    const tool = statefulById.get(id);
    if (!tool) return;
    const parsedVal = coerceGlobalValue(tool, value);
    if (!parsedVal.ok) return;
    const current = globals$.get()[id];
    if (Object.is(current, parsedVal.value)) return;
    const nextOverrides = { ...userGlobalOverrides$.get() };
    const baseline = baselineGlobals$.get()[id];
    if (Object.is(parsedVal.value, baseline)) {
      delete nextOverrides[id];
    } else {
      nextOverrides[id] = parsedVal.value;
    }
    userGlobalOverrides$.set(nextOverrides);
    pushOrReloadGlobal(tool, current, parsedVal.value);
  };

  const resetGlobal = (id: string): void => {
    const tool = statefulById.get(id);
    if (!tool) return;
    const currentOverrides = userGlobalOverrides$.get();
    if (!Object.hasOwn(currentOverrides, id)) return;
    const current = globals$.get()[id];
    const nextOverrides = { ...currentOverrides };
    delete nextOverrides[id];
    userGlobalOverrides$.set(nextOverrides);
    pushOrReloadGlobal(tool, current, globals$.get()[id]);
  };

  const setViewport = (width: number | null, height?: number | null): void => {
    const nextHeight = height === undefined ? (width === null ? null : viewportHeight$.get()) : height;
    userViewportOverride$.set({ width, height: nextHeight });
    syncUrl();
  };

  const setPatch = async (patch: Record<string, unknown> | null): Promise<StageStatus> => {
    const schema = activeSchema$.get();
    if (patch === null) {
      overrides$.set({});
    } else {
      const nextOverrides = applyOverridesForSchema(schema, {
        ...overrides$.get(),
        ...patch,
      });
      overrides$.set(nextOverrides);
    }
    if (activeHandle) {
      const st = await activeHandle.setControls(patch);
      sessionStatus$.set(st);
      syncUrl();
      return st;
    }
    syncUrl();
    return canvasStatus$.get();
  };

  const defaultCompact$ = shellScope.use(writable(false));

  const getToolContext = <T>(
    tool: StageTool<T>,
    compact$: Readable<boolean> = defaultCompact$,
  ): ToolShellContext<T> => ({
    value$: derived(globals$, (g) => g[tool.id] as T),
    set: (val: T) => setGlobal(tool.id, val),
    reset: () => resetGlobal(tool.id),
    getGlobal: (id: string) => globals$.get()[id],
    setGlobal,
    viewportWidth$,
    viewportHeight$,
    setViewport,
    status$: canvasStatus$,
    compact$,
    ui: toolUi,
  });

  const persistPrefs = (): void => {
    writeStoredPrefs(currentWindow, {
      shellThemeMode: shellThemeMode$.get(),
    });
  };

  const api: StageGlobalApi & { dispose(): void } = {
    list: () => discoverStages(options, undefined, globals$.get(), options.timeoutMs, currentWindow),
    status: async () => (activeHandle ? activeHandle.status() : canvasStatus$.get()),
    set: setPatch,
    mount: async () => {
      if (!activeHandle) return canvasStatus$.get();
      const st = await activeHandle.mount();
      sessionStatus$.set(st);
      return st;
    },
    unmount: async () => {
      if (!activeHandle) return canvasStatus$.get();
      const st = await activeHandle.unmount();
      sessionStatus$.set(st);
      return st;
    },
    check: (checkOpts?: CheckOptions) => runCheck(options, checkOpts, currentWindow),
    dispose() {
      disposed = true;
      unregisterChannel?.();
      unregisterChannel = null;
      activeHandle = null;
      shellScope.dispose();
    },
  };

  connectIframe();

  return {
    scope: shellScope,
    ...(options.brand ? { brand: options.brand } : {}),
    toolbar,
    activeStageId$,
    activeSceneName$,
    viewportWidth$,
    viewportHeight$,
    inspectorOpen$,
    shellThemeMode$,
    shellTheme$,
    pageTitle$,
    stageMetaMap$,
    activeSceneDescription$,
    activeSchema$,
    canvasStatus$,
    iframeSrc$,
    canvasUrl$,
    controlValues$,
    globals$,
    api,
    selectStage,
    setViewport,
    setViewportWidth: (width: number) => {
      userViewportOverride$.set({ width, height: viewportHeight$.get() });
    },
    setMeasuredViewport: (width: number, height: number) => {
      const w = Math.round(width);
      const h = Math.round(height);
      const cur = measuredViewport$.peek();
      if (cur.width !== w || cur.height !== h) {
        measuredViewport$.set({ width: w, height: h });
      }
    },
    commitViewport: syncUrl,
    setPatch,
    setGlobal,
    resetGlobal,
    getToolContext,
    toggleMount: () => {
      if (canvasStatus$.get().mounted) {
        void api.unmount();
      } else {
        void api.mount();
      }
    },
    setShellThemeMode: (mode: ShellThemeMode) => {
      shellThemeMode$.set(mode);
      persistPrefs();
    },
    openInspector: () => inspectorOpen$.set(true),
    toggleInspector: () => inspectorOpen$.set(!inspectorOpen$.get()),
    copyForAgent: () => {
      const stageId = activeStageId$.get();
      const entry = stageId ? catalog.byId.get(stageId) : null;
      const reportText = formatCopyForAgent({
        baseHref: currentWindow.location.href,
        stageId,
        file: entry?.file ?? null,
        sceneName: activeSceneName$.get(),
        tools: statefulTools,
        baselineGlobals: baselineGlobals$.get(),
        width: viewportWidth$.get(),
        height: viewportHeight$.get(),
        schema: activeSchema$.get(),
        status: canvasStatus$.get(),
      });
      const nav = currentWindow.navigator;
      if (nav?.clipboard?.writeText) {
        void nav.clipboard.writeText(reportText).catch(() => {});
      }
    },
    startBackgroundDiscovery: () => {
      const missing = catalog.entries.filter((entry) => !stageMetaMap$.get().has(entry.id));
      if (missing.length === 0) return;
      void (async () => {
        for (const entry of missing) {
          if (disposed || liveLoadedStages.has(entry.id)) continue;
          const { stages } = await discoverStages(options, entry.id, globals$.get(), options.timeoutMs, currentWindow);
          if (disposed || stages.length === 0) continue;
          const nextMap = new Map(stageMetaMap$.get());
          for (const st of stages) {
            if (liveLoadedStages.has(st.id)) continue;
            const sceneDescriptions = collectSceneDescriptions(st.scenes);
            nextMap.set(st.id, {
              title: st.title,
              ...(st.description ? { description: st.description } : {}),
              scenes: st.scenes.map((sc) => sc.name),
              ...(sceneDescriptions ? { sceneDescriptions } : {}),
            });
          }
          stageMetaMap$.set(nextMap);
        }
      })();
    },
  };
}
