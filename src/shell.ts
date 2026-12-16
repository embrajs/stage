import { type Disposer, scope } from "@embra/disposable";
import {
  bindAttr,
  bindChecked,
  bindProp,
  bindStyle,
  bindText,
  bindValue,
  each,
  el,
  listen,
  mount,
  svg,
  trackPointerDrag,
  type ViewScope,
  view,
  when,
} from "@embra/dom";
import { computed, type Readable, withSetter, writable } from "@embra/reactivity";
import { type CanvasHostHandle, registerHostBridgeChannel } from "./bridge";
import { discoverStages, runCheck } from "./check";
import { diffNonDefaultControls, resolveControlValues } from "./controls";
import { formatCopyForAgent } from "./copy-for-agent";
import { SHELL_STYLES } from "./shell-styles";
import type { CheckOptions, ControlSchema, CreateStageOptions, StageGlobalApi, StageStatus } from "./types";
import {
  buildCanvasUrl,
  buildInternalIframeUrl,
  buildShellUrl,
  type NormalizedStageCatalog,
  type NormalizedStageEntry,
  type ParsedStageUrl,
  parseControlsFromUrl,
} from "./url";

interface StageMetaState {
  readonly title: string;
  readonly scenes: readonly string[];
}

interface TreeFolder {
  readonly name: string;
  readonly entries: readonly NormalizedStageEntry[];
}

let shellFrameCounter = 0;
function nextShellFrameId(): string {
  shellFrameCounter += 1;
  return `shell-${Date.now()}-${shellFrameCounter}`;
}

function buildFolderTree(entries: readonly NormalizedStageEntry[]): {
  readonly rootEntries: readonly NormalizedStageEntry[];
  readonly folders: readonly TreeFolder[];
} {
  const rootEntries: NormalizedStageEntry[] = [];
  const folderMap = new Map<string, NormalizedStageEntry[]>();

  for (const entry of entries) {
    const slashIdx = entry.id.indexOf("/");
    if (slashIdx === -1) {
      rootEntries.push(entry);
    } else {
      const folder = entry.id.slice(0, slashIdx);
      let list = folderMap.get(folder);
      if (!list) {
        list = [];
        folderMap.set(folder, list);
      }
      list.push(entry);
    }
  }

  const folders: TreeFolder[] = [];
  for (const [name, list] of folderMap) {
    folders.push({ name, entries: list });
  }
  return { rootEntries, folders };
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

export function runShellMode(
  options: CreateStageOptions,
  catalog: NormalizedStageCatalog,
  parsed: ParsedStageUrl,
  currentWindow: Window,
): StageGlobalApi & { dispose(): void } {
  const target = options.target;
  const doc = currentWindow.document;

  if (catalog.duplicates.length > 0) {
    const msg = catalog.duplicates
      .map((d) => `Duplicate stage ID "${d.id}" from:\n  - ${d.files.join("\n  - ")}`)
      .join("\n\n");
    if (target) {
      const shadow = target.shadowRoot ?? target.attachShadow({ mode: "open" });
      shadow.innerHTML = "";
      const style = doc.createElement("style");
      style.textContent = SHELL_STYLES;
      const errBox = doc.createElement("div");
      errBox.className = "fatal-error";
      errBox.textContent = msg;
      shadow.append(style, errBox);
    }
    throw new Error(msg);
  }

  const envs = options.envs ?? [];
  const initialStage = parsed.stage && catalog.byId.has(parsed.stage) ? parsed.stage : (catalog.entries[0]?.id ?? null);
  const initialEnv = parsed.env && envs.some((e) => e.id === parsed.env) ? parsed.env : (envs[0]?.id ?? null);

  const shellScope = scope({ name: "stage:shell" });
  const owned = <T extends { dispose(): void }>(node: T): T => shellScope.use(node);

  const activeStageId$ = owned(writable<string | null>(initialStage));
  const activeSceneName$ = owned(writable<string | null>(parsed.scene));
  const activeEnvId$ = owned(writable<string | null>(initialEnv));
  const viewportWidth$ = owned(writable<number | null>(parsed.width));
  const viewportHeight$ = owned(writable<number | null>(parsed.height));
  const inspectorOpen$ = owned(writable<boolean>(true));
  const dragging$ = owned(writable<boolean>(false));
  const copied$ = owned(writable<boolean>(false));

  const stageMetaMap$ = owned(writable<ReadonlyMap<string, StageMetaState>>(new Map()));
  const activeSchema$ = owned(writable<ControlSchema>({}));
  const overrides$ = owned(writable<Record<string, unknown>>({}));
  const canvasStatus$ = owned(writable<StageStatus>(defaultStatus(initialStage, parsed.scene, initialEnv)));

  let pendingRawUrlControls: Readonly<Record<string, string>> | null =
    Object.keys(parsed.controlsRaw).length > 0 ? parsed.controlsRaw : null;

  let activeHandle: CanvasHostHandle | null = null;
  let unregisterChannel: Disposer | null = null;
  let activeFrameId = nextShellFrameId();

  const iframeSrc$ = owned(writable<string>(""));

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

  const applyOverridesForSchema = (
    schema: ControlSchema,
    incoming: Readonly<Record<string, unknown>>,
  ): Record<string, unknown> => {
    const resolved = resolveControlValues(schema, incoming);
    return diffNonDefaultControls(schema, resolved);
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
          const nextMap = new Map(stageMetaMap$.get());
          nextMap.set(stageId, {
            title: payload.title,
            scenes: payload.scenes.map((s) => s.name),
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
      unregisterChannel?.();
      unregisterChannel = null;
      activeHandle = null;
      shellScope.dispose();
    },
  };

  currentWindow.__EMBRA_STAGE__ = api;
  connectIframe();

  if (target) {
    const shadow = target.shadowRoot ?? target.attachShadow({ mode: "open" });
    shadow.innerHTML = "";
    const styleEl = doc.createElement("style");
    styleEl.textContent = SHELL_STYLES;
    const mountHost = doc.createElement("div");
    shadow.append(styleEl, mountHost);

    const tree = buildFolderTree(catalog.entries);

    const renderStageNode = (entry: NormalizedStageEntry) =>
      view((s) => {
        const isActive$ = s.use(computed(() => activeStageId$.get() === entry.id));
        const meta$ = s.use(computed(() => stageMetaMap$.get().get(entry.id)));
        const titleText$ = s.use(computed(() => meta$.get()?.title ?? entry.id));
        const scenesList$ = s.use(computed(() => meta$.get()?.scenes ?? []));

        const stageBtn = el("button", { type: "button", className: "tree-stage-btn" });
        s.useAll([
          bindAttr(stageBtn, "data-active", s.use(computed(() => (isActive$.get() ? "true" : "false")))),
          bindText(stageBtn, titleText$),
          listen(stageBtn, "click", () => selectStage(entry.id, null)),
        ]);

        const scenesContainer = s.h(
          "div",
          { className: "tree-scenes" },
          s.h(
            each(
              scenesList$,
              (sceneName) => sceneName,
              (rs, sceneName$) => {
                const sceneBtn = el("button", { type: "button", className: "tree-scene-btn" });
                const sceneActive$ = rs.use(
                  computed(() => activeStageId$.get() === entry.id && activeSceneName$.get() === sceneName$.get()),
                );
                rs.useAll([
                  bindAttr(sceneBtn, "data-active", rs.use(computed(() => (sceneActive$.get() ? "true" : "false")))),
                  bindText(sceneBtn, sceneName$),
                  listen(sceneBtn, "click", () => selectStage(entry.id, sceneName$.get())),
                ]);
                return sceneBtn;
              },
            ),
          ),
        );

        return s.h("div", { className: "tree-stage" }, stageBtn, s.h(when(isActive$, () => scenesContainer)));
      });

    const renderControlRow = (s: ViewScope, key$: Readable<string>) => {
      const key = key$.peek();
      const schema = activeSchema$.peek();
      const def = schema[key];

      const value$ = s.use(
        computed(() => {
          const st = canvasStatus$.get();
          return Object.hasOwn(st.controls, key) ? st.controls[key] : def.initial;
        }),
      );

      if (def.kind === "bool") {
        const check = el("input", { type: "checkbox" });
        const boolBinding$ = withSetter(s.use(computed(() => Boolean(value$.get()))), (next: boolean) => {
          void setPatch({ [key]: next });
        });
        s.use(bindChecked(check, boolBinding$));
        return el("label", { className: "check-row" }, el("span", { className: "control-label" }, key), check);
      }

      if (def.kind === "select") {
        const select = el(
          "select",
          { className: "select" },
          ...def.options.map((opt, idx) => el("option", { value: String(idx) }, String(opt))),
        );
        const idxStr$ = s.use(
          computed(() => {
            const cur = value$.get();
            const idx = def.options.findIndex((opt) => Object.is(opt, cur));
            return String(Math.max(idx, 0));
          }),
        );
        const selectBinding$ = withSetter(idxStr$, (nextIdx: string) => {
          const opt = def.options[Number(nextIdx)];
          if (opt !== undefined) {
            void setPatch({ [key]: opt });
          }
        });
        s.use(bindValue(select, selectBinding$));
        return el("div", { className: "control-row" }, el("span", { className: "control-label" }, key), select);
      }

      if (def.kind === "number") {
        const numInput = el("input", {
          type: "number",
          className: "input",
          ...(def.min !== undefined ? { min: String(def.min) } : {}),
          ...(def.max !== undefined ? { max: String(def.max) } : {}),
          ...(def.step !== undefined ? { step: String(def.step) } : {}),
        });
        s.useAll([
          bindProp(numInput, "value", s.use(computed(() => String(value$.get())))),
          listen(numInput, "input", () => {
            const raw = numInput.value.trim();
            if (raw === "") return;
            const num = Number(raw);
            if (Number.isFinite(num)) {
              void setPatch({ [key]: num });
            }
          }),
        ]);

        if (def.min !== undefined && def.max !== undefined) {
          const rangeInput = el("input", {
            type: "range",
            className: "input-range",
            min: String(def.min),
            max: String(def.max),
            ...(def.step !== undefined ? { step: String(def.step) } : {}),
          });
          s.useAll([
            bindProp(rangeInput, "value", s.use(computed(() => String(value$.get())))),
            listen(rangeInput, "input", () => {
              void setPatch({ [key]: Number(rangeInput.value) });
            }),
          ]);
          return el(
            "div",
            { className: "control-row" },
            el("span", { className: "control-label" }, key),
            rangeInput,
            numInput,
          );
        }

        return el("div", { className: "control-row" }, el("span", { className: "control-label" }, key), numInput);
      }

      // text
      const textInput = el("input", { type: "text", className: "input" });
      const textBinding$ = withSetter(s.use(computed(() => String(value$.get()))), (next: string) => {
        void setPatch({ [key]: next });
      });
      s.use(bindValue(textInput, textBinding$));
      return el("div", { className: "control-row" }, el("span", { className: "control-label" }, key), textInput);
    };

    const shellView = view((s) => {
      const root = el("div", { className: "shell" });
      s.use(bindAttr(root, "data-inspector", s.use(computed(() => (inspectorOpen$.get() ? "open" : "closed")))));

      // Brand header with @embra/stage SVG mark
      const brandMark = svg(
        "svg",
        { viewBox: "0 0 100 100", "aria-hidden": "true" },
        svg("path", {
          fill: "#FB4A1B",
          d: "M12.01 67.9H87.99A42 42 0 0 1 12.01 67.9ZM23.09 17.75A42 42 0 0 1 31.35 12.37L68.5 59.5H36.5ZM9.09 59.5A42 42 0 0 1 16.49 24.68L27.68 59.5ZM39.62 9.3A42 42 0 0 1 90.91 59.5H79.2Z",
        }),
      );
      const brand = el("div", { className: "brand" }, brandMark, el("span", "@embra/stage"));

      const sidebarTree = el(
        "nav",
        { className: "tree" },
        ...tree.rootEntries.map((entry) => s.h(renderStageNode(entry))),
        ...tree.folders.map((folder) =>
          el(
            "details",
            { className: "tree-folder", open: true },
            el("summary", folder.name),
            el(
              "div",
              { className: "tree-folder-items" },
              ...folder.entries.map((entry) => s.h(renderStageNode(entry))),
            ),
          ),
        ),
      );

      const sidebar = el("aside", { className: "sidebar" }, brand, sidebarTree);

      // Toolbar
      const envSelect = el(
        "select",
        { className: "select", attrs: { "aria-label": "Environment" } },
        ...envs.map((env) => el("option", { value: env.id }, env.label)),
      );
      if (envs.length > 0) {
        s.useAll([
          bindProp(envSelect, "value", s.use(computed(() => activeEnvId$.get() as string))),
          listen(envSelect, "change", () => selectEnv(envSelect.value)),
        ]);
      }

      const presetButtons = (
        [
          { label: "Full", width: null },
          { label: "375", width: 375 },
          { label: "768", width: 768 },
          { label: "1024", width: 1024 },
        ] as const
      ).map((preset) => {
        const btn = el("button", { type: "button", className: "btn" }, preset.label);
        s.useAll([
          bindAttr(
            btn,
            "data-active",
            s.use(computed(() => (viewportWidth$.get() === preset.width ? "true" : "false"))),
          ),
          listen(btn, "click", () => setViewportPreset(preset.width)),
        ]);
        return btn;
      });

      const viewportReadout = el("span", { className: "viewport-readout" });
      s.use(
        bindText(
          viewportReadout,
          s.use(
            computed(() => {
              const vp = canvasStatus$.get().viewport;
              return vp.width > 0 ? `${vp.width}×${vp.height}` : "—";
            }),
          ),
        ),
      );

      const mountToggleBtn = el("button", { type: "button", className: "btn" });
      s.useAll([
        bindText(mountToggleBtn, s.use(computed(() => (canvasStatus$.get().mounted ? "Unmount" : "Mount")))),
        listen(mountToggleBtn, "click", () => {
          if (canvasStatus$.get().mounted) {
            void api.unmount();
          } else {
            void api.mount();
          }
        }),
      ]);

      const statusDot = el("span", { className: "status-dot" });
      const statusText = el("span");
      const statusTone$ = s.use(
        computed(() => {
          const st = canvasStatus$.get();
          const hasLeaks = st.leakTracking === "active" && st.leakCount !== null && st.leakCount > 0;
          if (st.errors.length > 0 || hasLeaks) return "fail";
          if (!st.mounted && st.leakTracking === "active" && st.leakCount === 0) return "pass";
          return "neutral";
        }),
      );
      const statusLabel$ = s.use(
        computed(() => {
          const st = canvasStatus$.get();
          if (st.errors.length > 0) return `${st.errors.length} err`;
          if (st.leakTracking === "active") {
            if (st.mounted) return "tracking";
            if (st.leakCount !== null) return st.leakCount === 0 ? "0 leaks" : `${st.leakCount} leaks`;
          }
          if (st.leakTracking === "not-applicable") return "no tracker";
          if (st.leakTracking === "inactive") return "inactive";
          return "ready";
        }),
      );
      s.useAll([bindAttr(statusDot, "data-tone", statusTone$), bindText(statusText, statusLabel$)]);
      const statusPill = el("div", { className: "status-pill" }, statusDot, statusText);

      const canvasLink = el(
        "a",
        { className: "btn btn-link", target: "_blank", rel: "noopener", title: "Open isolated Canvas" },
        "↗",
      );
      s.use(
        bindAttr(
          canvasLink,
          "href",
          s.use(
            computed(() =>
              buildCanvasUrl(currentWindow.location.href, {
                stage: activeStageId$.get(),
                scene: activeSceneName$.get(),
                env: activeEnvId$.get(),
                schema: activeSchema$.get(),
                controls: canvasStatus$.get().controls,
              }),
            ),
          ),
        ),
      );

      const copyBtn = el("button", { type: "button", className: "btn" });
      s.useAll([
        bindText(copyBtn, s.use(computed(() => (copied$.get() ? "Copied" : "Copy for Agent")))),
        listen(copyBtn, "click", () => {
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
          copied$.set(true);
          setTimeout(() => copied$.set(false), 1200);
        }),
      ]);

      const inspectorBtn = el("button", { type: "button", className: "btn" }, "Inspector");
      s.useAll([
        bindAttr(inspectorBtn, "data-active", s.use(computed(() => (inspectorOpen$.get() ? "true" : "false")))),
        listen(inspectorBtn, "click", () => inspectorOpen$.set(!inspectorOpen$.get())),
      ]);

      const toolbar = el(
        "header",
        { className: "toolbar" },
        el(
          "div",
          { className: "toolbar-group" },
          ...(envs.length > 0 ? [envSelect] : []),
          ...presetButtons,
          viewportReadout,
        ),
        el("div", { className: "toolbar-group" }, statusPill, mountToggleBtn, canvasLink, copyBtn, inspectorBtn),
      );

      // Focus Canvas iframe + drag resize handle
      const iframe = el("iframe", { className: "canvas-frame", title: "Stage Canvas" });
      s.useAll([
        bindAttr(iframe, "src", iframeSrc$),
        bindAttr(iframe, "data-dragging", s.use(computed(() => (dragging$.get() ? "true" : "false")))),
        bindStyle(
          iframe,
          "width",
          s.use(computed(() => (viewportWidth$.get() !== null ? `${viewportWidth$.get()}px` : "100%"))),
        ),
        bindStyle(
          iframe,
          "height",
          s.use(computed(() => (viewportHeight$.get() !== null ? `${viewportHeight$.get()}px` : "100%"))),
        ),
      ]);

      const resizeHandle = el("div", { className: "resize-handle", title: "Drag to resize width" });
      let dragStartX = 0;
      let dragStartW = 0;
      s.use(
        trackPointerDrag(resizeHandle, {
          onStart(e) {
            e.preventDefault();
            dragStartX = e.clientX;
            dragStartW = iframe.getBoundingClientRect().width || viewportWidth$.get() || 768;
            dragging$.set(true);
          },
          onMove(e) {
            const nextW = Math.max(200, Math.round(dragStartW + (e.clientX - dragStartX)));
            viewportWidth$.set(nextW);
          },
          onEnd() {
            dragging$.set(false);
            syncUrl();
          },
        }),
      );

      const frameShell = el("div", { className: "frame-shell" }, iframe, resizeHandle);
      const canvasArea = el("main", { className: "canvas-area" }, frameShell);
      s.use(
        bindAttr(canvasArea, "data-full", s.use(computed(() => (viewportWidth$.get() === null ? "true" : "false")))),
      );

      // Inspector
      const resetBtn = el("button", { type: "button", className: "btn" }, "Reset");
      s.use(
        listen(resetBtn, "click", () => {
          void api.set(null);
        }),
      );

      const controlKeys$ = s.use(computed(() => Object.keys(activeSchema$.get())));
      const hasControls$ = s.use(computed(() => controlKeys$.get().length > 0));

      const controlsSection = s.h(
        "section",
        { className: "panel-section" },
        el("div", { className: "panel-header" }, el("span", { className: "panel-title" }, "Controls"), resetBtn),
        s.h(
          when(
            hasControls$,
            (ws) => ws.h("div", { className: "controls-grid" }, ws.h(each(controlKeys$, (k) => k, renderControlRow))),
            () => el("p", { className: "empty-note" }, "No controls"),
          ),
        ),
      );

      const diagSummary$ = s.use(
        computed(() => {
          const st = canvasStatus$.get();
          const tracking = st.leakTracking ?? "pending";
          const count = st.leakCount === null ? "—" : String(st.leakCount);
          return `Errors: ${st.errors.length} | Leak tracking: ${tracking} | Leaks: ${count}`;
        }),
      );
      const diagSummaryEl = el("div", { className: "diag-meta" });
      s.use(bindText(diagSummaryEl, diagSummary$));

      const errorsList$ = s.use(computed(() => canvasStatus$.get().errors));
      const leaksList$ = s.use(computed(() => canvasStatus$.get().leaks ?? []));

      const diagnosticsSection = s.h(
        "section",
        { className: "panel-section" },
        el("div", { className: "panel-header" }, el("span", { className: "panel-title" }, "Diagnostics")),
        diagSummaryEl,
        s.h(
          each(
            errorsList$,
            (err) => `${err.source}:${err.message}:${err.stack ?? ""}`,
            (es, err$) => {
              const msg = el("div");
              es.use(bindText(msg, es.use(computed(() => `[${err$.get().source}] ${err$.get().message}`))));
              return es.h(
                "div",
                { className: "diag-error" },
                msg,
                es.h(
                  when(es.use(computed(() => Boolean(err$.get().stack))), (ws) => {
                    const pre = el("pre", { className: "diag-stack" });
                    ws.use(bindText(pre, ws.use(computed(() => err$.get().stack as string))));
                    return el("details", el("summary", "Stack"), pre);
                  }),
                ),
              );
            },
          ),
        ),
        s.h(
          each(
            leaksList$,
            (lk) => `${lk.kind}:${lk.name ?? ""}:${lk.createdAt ?? ""}`,
            (ls, lk$) => {
              const title = el("div");
              ls.use(
                bindText(
                  title,
                  ls.use(
                    computed(() => {
                      const l = lk$.get();
                      return `${l.name ? `${l.name} (${l.kind})` : l.kind} [size=${l.size}]`;
                    }),
                  ),
                ),
              );
              return ls.h(
                "div",
                { className: "diag-error" },
                title,
                ls.h(
                  when(ls.use(computed(() => Boolean(lk$.get().createdAt))), (ws) => {
                    const pre = el("pre", { className: "diag-stack" });
                    ws.use(bindText(pre, ws.use(computed(() => lk$.get().createdAt as string))));
                    return el("details", el("summary", "createdAt"), pre);
                  }),
                ),
              );
            },
          ),
        ),
      );

      const inspector = el("aside", { className: "inspector" }, controlsSection, diagnosticsSection);

      root.append(sidebar, toolbar, canvasArea, inspector);
      return root;
    });

    shellScope.use(mount(mountHost, shellView));
  }

  return api;
}
