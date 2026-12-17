import { trackPointerDrag, type View, view } from "@embra/dom";
import { computed, writable } from "@embra/reactivity";
import type { NormalizedStageEntry } from "../url";
import { ControlsPanel } from "./controls-panel.view";
import { DiagnosticsPanel } from "./diagnostics-panel.view";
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

    const iframe = s.h("iframe", {
      className: "canvas-frame",
      title: "Stage Canvas",
      attrs: {
        src: store.iframeSrc$,
        "data-dragging": computed(() => (dragging$.get() ? "true" : "false")),
      },
      style: {
        width: computed(() => (store.viewportWidth$.get() !== null ? `${store.viewportWidth$.get()}px` : "100%")),
        height: computed(() => (store.viewportHeight$.get() !== null ? `${store.viewportHeight$.get()}px` : "100%")),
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
          "data-inspector": computed(() => (store.inspectorOpen$.get() ? "open" : "closed")),
        },
      },
      s.h(
        Sidebar({
          entries,
          metaMap$: store.stageMetaMap$,
          activeStageId$: store.activeStageId$,
          activeSceneName$: store.activeSceneName$,
          filterQuery$,
          backdrop$: store.backdrop$,
          shellThemeMode$: store.shellThemeMode$,
          onSelectStage: store.selectStage,
          onSelectBackdrop: store.setBackdrop,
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
          onToggleMount: store.toggleMount,
          onCopy: () => {
            store.copyForAgent();
            copied$.set(true);
            setTimeout(() => copied$.set(false), 1200);
          },
          onToggleInspector: store.toggleInspector,
        }),
      ),
      s.h(
        "main",
        {
          className: "canvas-area",
          attrs: { "data-full": computed(() => (store.viewportWidth$.get() === null ? "true" : "false")) },
        },
        s.h(
          "div",
          {
            className: "frame-shell",
            attrs: { "data-backdrop": store.backdrop$ },
          },
          iframe,
          resizeHandle,
        ),
      ),
      s.h(
        "aside",
        { className: "inspector" },
        s.h(
          ControlsPanel({
            schema$: store.activeSchema$,
            values$: store.controlValues$,
            onPatch: (patch) => {
              void store.setPatch(patch);
            },
          }),
        ),
        s.h(DiagnosticsPanel({ status$: store.canvasStatus$ })),
      ),
    );
  });
}
