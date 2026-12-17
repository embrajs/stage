import { view } from "@embra/dom";
import { computed, type Readable, writable } from "@embra/reactivity";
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
}): StageStatus {
  return {
    stage: "button",
    scene: "Playground",
    globals: { theme: "light", bg: "default", dir: "ltr", locale: "en" },
    viewport: { width: 768, height: 540 },
    mounted: opts.mounted,
    controls: {},
    errors: Array.from({ length: opts.errors }, (_, i) => ({ source: "error", message: `Error #${i + 1}` })),
    leakTracking: opts.tracking,
    leakCount: opts.mounted ? null : opts.leaks,
    leaks: null,
  };
}

function makePreviewToolContext(
  globals$: ReturnType<typeof writable<Record<string, unknown>>>,
  viewportWidth$: ReturnType<typeof writable<number | null>>,
  status$: { get(): StageStatus; peek(): StageStatus; subscribe: any },
): (tool: StageTool<any>, compact$?: Readable<boolean>) => ToolShellContext<any> {
  const ui = createToolUi();
  const fallbackCompact$ = computed(() => false);
  return (tool, compact$ = fallbackCompact$) => ({
    value$: computed(() => globals$.get()[tool.id]),
    set: (val) => globals$.set({ ...globals$.get(), [tool.id]: val }),
    reset: () => globals$.set({ ...globals$.get(), [tool.id]: tool.initial }),
    getGlobal: (id) => globals$.get()[id],
    setGlobal: (id, val) => globals$.set({ ...globals$.get(), [id]: val }),
    viewportWidth$,
    viewportHeight$: computed(() => null),
    setViewport: (w) => viewportWidth$.set(w),
    status$: status$ as ToolShellContext["status$"],
    compact$,
    ui,
  });
}

export default defineStage({
  title: "Shell/Toolbar",
  layout: "padded",
  scenes: {
    Overview: () =>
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
                  onToggleMount: noop,
                  onCopy: noop,
                  onToggleInspector: noop,
                }),
              );
            }),
          );

        return s.h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: "16px", maxWidth: "1080px" } },
          s.h(renderBar("light", "100%", makeStatus({ mounted: false, errors: 0, leaks: 0, tracking: "active" }))),
          s.h(renderBar("dark", "720px", makeStatus({ mounted: true, errors: 1, leaks: 0, tracking: "active" }))),
          s.h(renderBar("light", "480px", makeStatus({ mounted: true, errors: 0, leaks: 0, tracking: "active" }))),
        );
      }),

    Playground: {
      controls: {
        width: ctrl.number(960, { min: 420, max: 1200, step: 20 }),
        mounted: ctrl.bool(true),
        errorCount: ctrl.number(0, { min: 0, max: 5, step: 1 }),
        leakCount: ctrl.number(0, { min: 0, max: 5, step: 1 }),
        inspectorOpen: ctrl.bool(true),
      },
      render: (controls, { globals$: stageGlobals$ }) =>
        view((outer) =>
          outer.h(
            ShellPreview({ theme: resolvePreviewTheme(stageGlobals$, outer), width: "100%" }, () =>
              view((s) => {
                const globals$ = s.use(
                  writable<Record<string, unknown>>({
                    theme: "auto",
                    bg: "default",
                    dir: "ltr",
                    locale: "en",
                  }),
                );
                const viewportWidth$ = s.use(writable<number | null>(768));
                const copied$ = s.use(writable(false));
                const status$ = computed<StageStatus>(() =>
                  makeStatus({
                    mounted: controls.mounted.get(),
                    errors: controls.errorCount.get(),
                    leaks: controls.leakCount.get(),
                    tracking: "active",
                  }),
                );
                return s.h(
                  "div",
                  { style: { width: computed(() => `${controls.width.get()}px`), maxWidth: "100%" } },
                  s.h(
                    Toolbar({
                      toolbar: SAMPLE_TOOLBAR,
                      getToolContext: makePreviewToolContext(globals$, viewportWidth$, status$),
                      status$,
                      inspectorOpen$: controls.inspectorOpen,
                      copied$,
                      canvasUrl$: s.use(writable("?canvas=1&stage=button&scene=Playground")),
                      onToggleMount: () => controls.mounted.set(!controls.mounted.get()),
                      onCopy: () => copied$.set(!copied$.get()),
                      onToggleInspector: () => controls.inspectorOpen.set(!controls.inspectorOpen.get()),
                    }),
                  ),
                );
              }),
            ),
          ),
        ),
    },
  },
});
