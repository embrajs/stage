import { type Disposer, type OwnedScope, scope } from "@embra/disposable";
import { computed, type Readable, writable } from "@embra/reactivity";
import { type CanvasHostHandle, registerHostBridgeChannel } from "../bridge";
import { discoverStages, runCheck } from "../check";
import { diffNonDefaultControls, resolveControlValues } from "../controls";
import { formatCopyForAgent } from "../copy-for-agent";
import type { CheckOptions, ControlSchema, CreateStageOptions, StageEnv, StageGlobalApi, StageStatus } from "../types";
import {
  buildCanvasUrl,
  buildInternalIframeUrl,
  buildShellUrl,
  type NormalizedStageCatalog,
  type ParsedStageUrl,
  parseControlsFromUrl,
} from "../url";
import type { CanvasBackdrop, ShellTheme, StageMetaState } from "./types";

let shellFrameCounter = 0;
function nextShellFrameId(): string {
  shellFrameCounter += 1;
  return `shell-${Date.now()}-${shellFrameCounter}`;
}

function defaultStatus(stage: string | null, scene: string | null, env: string | null): StageStatus {
  return {
    stage,
    scene,
    env,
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

export interface ShellStore {
  readonly scope: OwnedScope;
  readonly envs: readonly StageEnv[];
  readonly activeStageId$: Readable<string | null>;
  readonly activeSceneName$: Readable<string | null>;
  readonly activeEnvId$: Readable<string | null>;
  readonly viewportWidth$: Readable<number | null>;
  readonly viewportHeight$: Readable<number | null>;
  readonly inspectorOpen$: Readable<boolean>;
  readonly shellTheme$: Readable<ShellTheme>;
  readonly backdrop$: Readable<CanvasBackdrop>;
  readonly stageMetaMap$: Readable<ReadonlyMap<string, StageMetaState>>;
  readonly activeSchema$: Readable<ControlSchema>;
  readonly canvasStatus$: Readable<StageStatus>;
  readonly iframeSrc$: Readable<string>;
  readonly canvasUrl$: Readable<string>;
  readonly controlValues$: Readable<Record<string, unknown>>;
  readonly api: StageGlobalApi & { dispose(): void };
  selectStage(stageId: string, sceneName?: string | null): void;
  selectEnv(envId: string): void;
  setViewportPreset(width: number | null): void;
  setViewportWidth(width: number): void;
  commitViewport(): void;
  setPatch(patch: Record<string, unknown> | null): Promise<StageStatus>;
  toggleMount(): void;
  setBackdrop(next: CanvasBackdrop): void;
  toggleTheme(): void;
  toggleInspector(): void;
  copyForAgent(): void;
  startBackgroundDiscovery(): void;
}

export function createShellStore(
  options: CreateStageOptions,
  catalog: NormalizedStageCatalog,
  parsed: ParsedStageUrl,
  currentWindow: Window,
): ShellStore {
  const envs = options.envs ?? [];
  const initialStage = parsed.stage && catalog.byId.has(parsed.stage) ? parsed.stage : (catalog.entries[0]?.id ?? null);
  const initialEnv = parsed.env && envs.some((e) => e.id === parsed.env) ? parsed.env : (envs[0]?.id ?? null);

  const shellScope = scope({ name: "stage:shell" });

  const initialMeta = new Map<string, StageMetaState>();
  if (options.manifest) {
    for (const entry of catalog.entries) {
      const m = options.manifest[entry.id];
      if (m && (m.title !== undefined || m.scenes !== undefined)) {
        initialMeta.set(entry.id, {
          title: m.title ?? "",
          scenes: m.scenes ?? [],
        });
      }
    }
  }

  const activeStageId$ = shellScope.use(writable<string | null>(initialStage));
  const activeSceneName$ = shellScope.use(writable<string | null>(parsed.scene));
  const activeEnvId$ = shellScope.use(writable<string | null>(initialEnv));
  const viewportWidth$ = shellScope.use(writable<number | null>(parsed.width));
  const viewportHeight$ = shellScope.use(writable<number | null>(parsed.height));
  const inspectorOpen$ = shellScope.use(writable<boolean>(true));
  const shellTheme$ = shellScope.use(writable<ShellTheme>("light"));
  const backdrop$ = shellScope.use(writable<CanvasBackdrop>("auto"));

  const stageMetaMap$ = shellScope.use(writable<ReadonlyMap<string, StageMetaState>>(initialMeta));
  const activeSchema$ = shellScope.use(writable<ControlSchema>({}));
  const overrides$ = shellScope.use(writable<Record<string, unknown>>({}));
  const canvasStatus$ = shellScope.use(writable<StageStatus>(defaultStatus(initialStage, parsed.scene, initialEnv)));
  const iframeSrc$ = shellScope.use(writable<string>(""));

  const canvasUrl$ = shellScope.use(
    computed(() =>
      buildCanvasUrl(currentWindow.location.href, {
        stage: activeStageId$.get(),
        scene: activeSceneName$.get(),
        env: activeEnvId$.get(),
        schema: activeSchema$.get(),
        controls: canvasStatus$.get().controls,
      }),
    ),
  );
  const controlValues$ = shellScope.use(computed(() => canvasStatus$.get().controls));

  const liveLoadedStages = new Set<string>();
  let disposed = false;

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
      env: activeEnvId$.get(),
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
    const envId = activeEnvId$.get();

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
          nextMap.set(stageId, {
            title: payload.title,
            scenes: payload.scenes.map((sc) => sc.name),
          });
          stageMetaMap$.set(nextMap);

          if (payload.activeScene) {
            activeSceneName$.set(payload.activeScene);
          }
          activeSchema$.set(payload.controls);

          let baseOverrides = { ...overrides$.get() };
          if (pendingRawUrlControls) {
            baseOverrides = {
              ...parseControlsFromUrl(payload.controls, pendingRawUrlControls),
              ...baseOverrides,
            };
            pendingRawUrlControls = null;
          }

          const cleanOverrides = applyOverridesForSchema(payload.controls, baseOverrides);
          overrides$.set(cleanOverrides);
          const fullValues = resolveControlValues(payload.controls, cleanOverrides);
          canvasStatus$.set({
            ...canvasStatus$.get(),
            stage: stageId,
            scene: payload.activeScene,
            env: envId,
            controls: fullValues,
          });
          syncUrl();
          return fullValues;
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
          canvasStatus$.set(status);
        },
      },
      currentWindow,
    );

    iframeSrc$.set(
      buildInternalIframeUrl(currentWindow.location.href, {
        stage: stageId,
        scene: sceneName,
        env: envId,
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
    overrides$.set({});
    activeSchema$.set({});
    activeStageId$.set(stageId);
    const meta = stageMetaMap$.get().get(stageId);
    activeSceneName$.set(sceneName ?? meta?.scenes[0] ?? null);
    canvasStatus$.set(defaultStatus(stageId, activeSceneName$.get(), activeEnvId$.get()));
    syncUrl();
    connectIframe();
  };

  const selectEnv = (envId: string): void => {
    if (activeEnvId$.get() === envId) return;
    activeEnvId$.set(envId);
    syncUrl();
    connectIframe();
  };

  const setViewportPreset = (width: number | null): void => {
    viewportWidth$.set(width);
    if (width === null) {
      viewportHeight$.set(null);
    }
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
      canvasStatus$.set(st);
      syncUrl();
      return st;
    }
    syncUrl();
    return canvasStatus$.get();
  };

  const api: StageGlobalApi & { dispose(): void } = {
    list: () => discoverStages(options, undefined, activeEnvId$.get(), options.timeoutMs, currentWindow),
    status: async () => (activeHandle ? activeHandle.status() : canvasStatus$.get()),
    set: setPatch,
    mount: async () => {
      if (!activeHandle) return canvasStatus$.get();
      const st = await activeHandle.mount();
      canvasStatus$.set(st);
      return st;
    },
    unmount: async () => {
      if (!activeHandle) return canvasStatus$.get();
      const st = await activeHandle.unmount();
      canvasStatus$.set(st);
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
    envs,
    activeStageId$,
    activeSceneName$,
    activeEnvId$,
    viewportWidth$,
    viewportHeight$,
    inspectorOpen$,
    shellTheme$,
    backdrop$,
    stageMetaMap$,
    activeSchema$,
    canvasStatus$,
    iframeSrc$,
    canvasUrl$,
    controlValues$,
    api,
    selectStage,
    selectEnv,
    setViewportPreset,
    setViewportWidth: (width: number) => viewportWidth$.set(width),
    commitViewport: syncUrl,
    setPatch,
    toggleMount: () => {
      if (canvasStatus$.get().mounted) {
        void api.unmount();
      } else {
        void api.mount();
      }
    },
    setBackdrop: (next: CanvasBackdrop) => backdrop$.set(next),
    toggleTheme: () => shellTheme$.set(shellTheme$.get() === "light" ? "dark" : "light"),
    toggleInspector: () => inspectorOpen$.set(!inspectorOpen$.get()),
    copyForAgent: () => {
      const stageId = activeStageId$.get();
      const entry = stageId ? catalog.byId.get(stageId) : null;
      const reportText = formatCopyForAgent({
        baseHref: currentWindow.location.href,
        stageId,
        file: entry?.file ?? null,
        sceneName: activeSceneName$.get(),
        envId: activeEnvId$.get(),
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
      const needsDiscovery = catalog.entries.some((entry) => {
        const m = options.manifest?.[entry.id];
        return !m?.title || !m?.scenes;
      });
      if (!needsDiscovery) return;
      void (async () => {
        const { stages } = await discoverStages(options, undefined, initialEnv, options.timeoutMs, currentWindow);
        if (disposed || stages.length === 0) return;
        const nextMap = new Map(stageMetaMap$.get());
        for (const st of stages) {
          if (liveLoadedStages.has(st.id)) continue;
          nextMap.set(st.id, {
            title: st.title,
            scenes: st.scenes.map((sc) => sc.name),
          });
        }
        stageMetaMap$.set(nextMap);
      })();
    },
  };
}
