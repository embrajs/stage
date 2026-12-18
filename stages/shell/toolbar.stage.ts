import { listen, view } from "@embra/dom";
import { derived, type Readable, type Writable, writable } from "@embra/reactivity";
import {
  ctrl,
  defineStage,
  type StageStatus,
  type StageTool,
  type ToolbarConfig,
  type ToolShellContext,
} from "@embra/stage";
import { backgroundTool, dirTool, localeTool, themeTool, viewportTool } from "@embra/stage/tools";
import { createToolUi } from "../../src/shell/tool-ui";
import { Toolbar } from "../../src/shell/toolbar.view";
import { resolvePreviewTheme, ShellPreview } from "./preview-host.view";

const SAMPLE_TOOLBAR: ToolbarConfig = {
  start: [
    [
      themeTool([
        { id: "auto", label: "Auto", icon: "eclipse", light: "light", dark: "dark" },
        { id: "light", label: "Light", icon: "sun" },
        { id: "dark", label: "Dark", icon: "moon" },
        { id: "unstyled", label: "Unstyled", icon: "ban" },
      ]),
      backgroundTool([
        { id: "default", label: "Default" },
        { id: "grid", label: "Grid", grid: true },
      ]),
    ],
    [
      dirTool(),
      localeTool({
        options: [
          { value: "en", label: "EN" },
          { value: "zh", label: "中文" },
        ],
      }),
    ],
  ],
  center: [viewportTool()],
};

function makeStatus(opts: {
  mounted: boolean;
  errors: number;
  leaks: number;
  tracking: StageStatus["leakTracking"];
  width?: number;
  height?: number;
}): StageStatus {
  return {
    stage: "button",
    scene: "Playground",
    globals: { theme: "light", bg: "default", dir: "ltr", locale: "en" },
    viewport: { width: opts.width ?? 768, height: opts.height ?? 540 },
    mounted: opts.mounted,
    controls: {},
    errors: Array.from({ length: opts.errors }, (_, i) => ({ source: "error", message: `Error #${i + 1}` })),
    leakTracking: opts.tracking,
    leakCount: opts.mounted ? null : opts.leaks,
    leaks: null,
  };
}

const FALSE$: Readable<boolean> = writable(false);
const NULL_HEIGHT$: Readable<number | null> = writable<number | null>(null);

function makePreviewToolContext(
  globals$: ReturnType<typeof writable<Record<string, unknown>>>,
  viewportWidth$: ReturnType<typeof writable<number | null>>,
  status$: Readable<StageStatus>,
): (tool: StageTool<any>, compact$?: Readable<boolean>) => ToolShellContext<any> {
  const ui = createToolUi();
  return (tool, compact$ = FALSE$) => ({
    value$: derived(globals$, (g) => g[tool.id]),
    set: (val) => globals$.set({ ...globals$.get(), [tool.id]: val }),
    reset: () => globals$.set({ ...globals$.get(), [tool.id]: tool.initial }),
    getGlobal: (id) => globals$.get()[id],
    setGlobal: (id, val) => globals$.set({ ...globals$.get(), [id]: val }),
    viewportWidth$,
    viewportHeight$: NULL_HEIGHT$,
    setViewport: (w) => viewportWidth$.set(w),
    status$,
    compact$,
    ui,
  });
}

function renderViewportBoundToolbar(opts: {
  theme$: Readable<"light" | "dark">;
  mounted$: Readable<boolean>;
  errorCount$: Readable<number>;
  leakCount$: Readable<number>;
  inspectorOpen$: Writable<boolean>;
}) {
  return ShellPreview({ theme: opts.theme$, width: "100%", borderRadius: "0" }, () =>
    view((s) => {
      const globals$ = s.use(
        writable<Record<string, unknown>>({
          theme: "auto",
          bg: "default",
          dir: "ltr",
          locale: "en",
        }),
      );
      const viewportWidth$ = s.use(writable<number | null>(null));
      const copied$ = s.use(writable(false));
      const measured$ = s.use(
        writable({
          width: Math.round(window.innerWidth),
          height: Math.round(window.innerHeight),
        }),
      );
      s.use(
        listen(window, "resize", () => {
          measured$.set({
            width: Math.round(window.innerWidth),
            height: Math.round(window.innerHeight),
          });
        }),
      );
      const status$ = derived(
        [opts.mounted$, opts.errorCount$, opts.leakCount$, measured$],
        (mounted, errors, leaks, measured) =>
          makeStatus({
            mounted,
            errors,
            leaks,
            tracking: "active",
            width: measured.width,
            height: measured.height,
          }),
      );
      return s.h(
        Toolbar({
          toolbar: SAMPLE_TOOLBAR,
          getToolContext: makePreviewToolContext(globals$, viewportWidth$, status$),
          status$,
          inspectorOpen$: opts.inspectorOpen$,
          copied$,
          canvasUrl$: s.use(writable("?canvas=1&stage=button&scene=Playground")),
          onCopy: () => copied$.set(!copied$.get()),
          onOpenInspector: () => opts.inspectorOpen$.set(true),
          onToggleInspector: () => opts.inspectorOpen$.set(!opts.inspectorOpen$.get()),
        }),
      );
    }),
  );
}

export default defineStage({
  title: "Shell/Toolbar",
  description:
    "Responsive workbench top bar with two-tier collapse: full segmented viewport (Stage 0), compact select (Stage 1), and Priority-Plus Top Layer overflow menu (Stage 2).",
  layout: "fullscreen",
  scenes: {
    Overview: {
      description:
        "Static comparison of all three responsive tiers (1040px full, 580px compact dark, 440px overflow light with unmounted leak badge).",
      layout: "padded",
      render: () =>
        view((s) => {
          const noop = () => {};
          const renderBar = (theme: "light" | "dark", width: string, st: StageStatus) =>
            ShellPreview({ theme, width }, () =>
              view((vs) => {
                const globals$ = vs.use(
                  writable<Record<string, unknown>>({
                    theme,
                    bg: "default",
                    dir: "ltr",
                    locale: "en",
                  }),
                );
                const viewportWidth$ = vs.use(writable<number | null>(theme === "dark" ? 375 : null));
                const status$ = vs.use(writable(st));
                return vs.h(
                  Toolbar({
                    toolbar: SAMPLE_TOOLBAR,
                    getToolContext: makePreviewToolContext(globals$, viewportWidth$, status$),
                    status$,
                    inspectorOpen$: vs.use(writable(true)),
                    copied$: vs.use(writable(false)),
                    canvasUrl$: vs.use(writable("?canvas=1&stage=button&scene=Playground")),
                    onCopy: noop,
                    onOpenInspector: noop,
                    onToggleInspector: noop,
                  }),
                );
              }),
            );

          return s.h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: "16px", maxWidth: "1040px" } },
            s.h(
              renderBar(
                "light",
                "100%",
                makeStatus({ mounted: true, errors: 0, leaks: 0, tracking: "active", width: 1040 }),
              ),
            ),
            s.h(
              renderBar(
                "dark",
                "580px",
                makeStatus({ mounted: true, errors: 0, leaks: 0, tracking: "active", width: 580 }),
              ),
            ),
            s.h(
              renderBar(
                "light",
                "440px",
                makeStatus({ mounted: false, errors: 1, leaks: 0, tracking: "active", width: 440 }),
              ),
            ),
          );
        }),
    },

    Playground: {
      description:
        "Fills 100% of the real canvas iframe. Use the workbench viewport presets (Full / 375 / 768 / 1024) or drag the canvas resize handle to exercise live responsive collapse and overflow.",
      controls: {
        mounted: ctrl.bool(true),
        errorCount: ctrl.number(0, { min: 0, max: 5, step: 1 }),
        leakCount: ctrl.number(0, { min: 0, max: 5, step: 1 }),
        inspectorOpen: ctrl.bool(true),
      },
      render: (controls, ctx) =>
        renderViewportBoundToolbar({
          theme$: resolvePreviewTheme(ctx),
          mounted$: controls.mounted,
          errorCount$: controls.errorCount,
          leakCount$: controls.leakCount,
          inspectorOpen$: controls.inspectorOpen,
        }),
    },

    CompactViewport: {
      description:
        "Pinned to viewport: 580 to verify Stage 1 compact viewport <select> without overflow or slot overlap.",
      viewport: 580,
      render: (_controls, ctx) =>
        view((s) =>
          s.h(
            renderViewportBoundToolbar({
              theme$: resolvePreviewTheme(ctx),
              mounted$: s.use(writable(true)),
              errorCount$: s.use(writable(0)),
              leakCount$: s.use(writable(0)),
              inspectorOpen$: s.use(writable(true)),
            }),
          ),
        ),
    },

    OverflowViewport: {
      description:
        "Pinned to viewport: 440 to verify Stage 2 Priority-Plus overflow popover (⋯) and interactive controls inside the Top Layer menu.",
      viewport: 440,
      render: (_controls, ctx) =>
        view((s) =>
          s.h(
            renderViewportBoundToolbar({
              theme$: resolvePreviewTheme(ctx),
              mounted$: s.use(writable(false)),
              errorCount$: s.use(writable(1)),
              leakCount$: s.use(writable(2)),
              inspectorOpen$: s.use(writable(true)),
            }),
          ),
        ),
    },
  },
});
