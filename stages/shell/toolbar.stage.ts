import { view } from "@embra/dom";
import { computed, writable } from "@embra/reactivity";
import { ctrl, defineStage } from "@embra/stage";
import { Toolbar } from "../../src/shell/toolbar.view";
import type { CanvasBackdrop } from "../../src/shell/types";
import type { StageEnv, StageStatus } from "../../src/types";
import { ShellPreview } from "./preview-host.view";

const SAMPLE_ENVS: readonly StageEnv[] = [
  { id: "unstyled", label: "Unstyled" },
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

function makeStatus(opts: {
  mounted: boolean;
  errors: number;
  leaks: number;
  tracking: StageStatus["leakTracking"];
}): StageStatus {
  return {
    stage: "button",
    scene: "Playground",
    env: "light",
    viewport: { width: 768, height: 540 },
    mounted: opts.mounted,
    controls: {},
    errors: Array.from({ length: opts.errors }, (_, i) => ({ source: "error", message: `Error #${i + 1}` })),
    leakTracking: opts.tracking,
    leakCount: opts.mounted ? null : opts.leaks,
    leaks: null,
  };
}

export default defineStage({
  title: "Shell/Toolbar",
  layout: "padded",
  scenes: {
    Overview: () =>
      view((s) => {
        const noop = () => {};
        const renderBar = (theme: "light" | "dark", backdrop: CanvasBackdrop, st: StageStatus) =>
          ShellPreview({ theme, width: "100%" }, () =>
            view((vs) =>
              vs.h(
                Toolbar({
                  envs: SAMPLE_ENVS,
                  activeEnvId$: vs.use(writable<string | null>(theme === "dark" ? "dark" : "light")),
                  viewportWidth$: vs.use(writable<number | null>(theme === "dark" ? 375 : null)),
                  status$: vs.use(writable(st)),
                  backdrop$: vs.use(writable<CanvasBackdrop>(backdrop)),
                  shellTheme$: vs.use(writable(theme)),
                  inspectorOpen$: vs.use(writable(true)),
                  copied$: vs.use(writable(false)),
                  canvasUrl$: vs.use(writable("?canvas=1&stage=button&scene=Playground")),
                  onSelectEnv: noop,
                  onSelectPreset: noop,
                  onToggleMount: noop,
                  onSelectBackdrop: noop,
                  onToggleTheme: noop,
                  onCopy: noop,
                  onToggleInspector: noop,
                }),
              ),
            ),
          );

        return s.h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: "16px", maxWidth: "960px" } },
          s.h(renderBar("light", "auto", makeStatus({ mounted: false, errors: 0, leaks: 0, tracking: "active" }))),
          s.h(renderBar("dark", "grid", makeStatus({ mounted: true, errors: 1, leaks: 0, tracking: "active" }))),
        );
      }),

    Playground: {
      controls: {
        theme: ctrl.select(["light", "dark"] as const, "light"),
        backdrop: ctrl.select(["auto", "light", "dark", "grid"] as const, "auto"),
        mounted: ctrl.bool(true),
        errorCount: ctrl.number(0, { min: 0, max: 5, step: 1 }),
        leakCount: ctrl.number(0, { min: 0, max: 5, step: 1 }),
        inspectorOpen: ctrl.bool(true),
      },
      render: (controls) =>
        ShellPreview({ theme: controls.theme, width: "100%" }, () =>
          view((s) => {
            const activeEnvId$ = s.use(writable<string | null>("light"));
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
              Toolbar({
                envs: SAMPLE_ENVS,
                activeEnvId$,
                viewportWidth$,
                status$,
                backdrop$: controls.backdrop,
                shellTheme$: controls.theme,
                inspectorOpen$: controls.inspectorOpen,
                copied$,
                canvasUrl$: s.use(writable("?canvas=1&stage=button&scene=Playground")),
                onSelectEnv: (env) => activeEnvId$.set(env),
                onSelectPreset: (w) => viewportWidth$.set(w),
                onToggleMount: () => controls.mounted.set(!controls.mounted.get()),
                onSelectBackdrop: (b) => controls.backdrop.set(b),
                onToggleTheme: () => controls.theme.set(controls.theme.get() === "light" ? "dark" : "light"),
                onCopy: () => copied$.set(!copied$.get()),
                onToggleInspector: () => controls.inspectorOpen.set(!controls.inspectorOpen.get()),
              }),
            );
          }),
        ),
    },
  },
});
