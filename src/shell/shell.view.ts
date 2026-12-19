import { scopeOne, timeout } from "@embra/disposable";
import { trackPointerDrag, trackSize, type View, view, when } from "@embra/dom";
import { derived, writable } from "@embra/reactivity";
import type { NormalizedStageEntry } from "../url";
import { ControlsPanel } from "./controls-panel.view";
import { DiagnosticsPanel } from "./diagnostics-panel.view";
import { SceneNotes } from "./scene-notes.view";
import type { ShellStore } from "./shell.store";
import { Sidebar } from "./sidebar.view";
import { Toolbar } from "./toolbar.view";

export interface ShellProps {
  readonly entries: readonly NormalizedStageEntry[];
  readonly store: ShellStore;
}

export function Shell({ entries, store }: ShellProps): View<HTMLElement> {
  return view((s) => {
    const filterQuery$ = s.use(writable<string>(""));
    const dragging$ = s.use(writable<boolean>(false));
    const copied$ = s.use(writable<boolean>(false));
    const copyTimer = s.use(scopeOne());

    const iframe = s.h("iframe", {
      className: "canvas-frame",
      title: "Stage Canvas",
      attrs: {
        src: store.iframeSrc$,
        "data-dragging": derived(dragging$, String),
      },
      style: {
        width: derived(store.viewportWidth$, (w) => (w !== null ? `${w}px` : "100%")),
        height: derived(store.viewportHeight$, (h) => (h !== null ? `${h}px` : "100%")),
      },
      setup: (node, owner) => {
        owner.use(
          trackSize(node, (entry) => {
            store.setMeasuredViewport(entry.contentRect.width, entry.contentRect.height);
          }),
        );
      },
    });

    const resizeHandle = s.h("div", {
      className: "resize-handle",
      title: "Drag to resize width",
      setup: (node, owner) => {
        let dragStartX = 0;
        let dragStartW = 0;
        owner.use(
          trackPointerDrag(node, {
            onStart(e) {
              e.preventDefault();
              dragStartX = e.clientX;
              dragStartW = iframe.getBoundingClientRect().width || store.viewportWidth$.get() || 768;
              dragging$.set(true);
            },
            onMove(e) {
              const nextW = Math.max(200, Math.round(dragStartW + (e.clientX - dragStartX)));
              store.setViewportWidth(nextW);
            },
            onEnd() {
              dragging$.set(false);
              store.commitViewport();
            },
          }),
        );
      },
    });

    return s.h(
      "div",
      {
        className: "shell",
        attrs: {
          "data-shell-theme": store.shellTheme$,
          "data-inspector": derived(store.inspectorOpen$, (open) => (open ? "open" : "closed")),
        },
      },
      s.h(
        Sidebar({
          brand: store.brand,
          entries,
          metaMap$: store.stageMetaMap$,
          activeStageId$: store.activeStageId$,
          activeSceneName$: store.activeSceneName$,
          filterQuery$,
          shellThemeMode$: store.shellThemeMode$,
          onSelectStage: store.selectStage,
          onSelectShellThemeMode: store.setShellThemeMode,
        }),
      ),
      s.h(
        Toolbar({
          toolbar: store.toolbar,
          getToolContext: store.getToolContext,
          status$: store.canvasStatus$,
          inspectorOpen$: store.inspectorOpen$,
          copied$,
          canvasUrl$: store.canvasUrl$,
          onCopy: () => {
            store.copyForAgent();
            copied$.set(true);
            copyTimer.use(timeout(() => copied$.set(false), 1200));
          },
          onOpenInspector: store.openInspector,
          onToggleInspector: store.toggleInspector,
        }),
      ),
      s.h(
        "main",
        {
          className: "canvas-area",
          attrs: { "data-full": derived(store.viewportWidth$, (w) => String(w === null)) },
        },
        s.h("div", { className: "frame-shell" }, iframe, resizeHandle),
      ),
      s.h(
        "aside",
        { className: "inspector" },
        s.h(when(store.activeSceneDescription$, (ws, description$) => ws.h(SceneNotes({ description$ })))),
        s.h(
          ControlsPanel({
            schema$: store.activeSchema$,
            values$: store.controlValues$,
            onPatch: (patch) => {
              void store.setPatch(patch);
            },
          }),
        ),
        s.h(DiagnosticsPanel({ status$: store.canvasStatus$, onToggleMount: store.toggleMount })),
      ),
    );
  });
}
