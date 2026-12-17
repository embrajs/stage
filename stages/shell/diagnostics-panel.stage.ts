import { view } from "@embra/dom";
import { computed, writable } from "@embra/reactivity";
import { ctrl, defineStage } from "@embra/stage";
import { DiagnosticsPanel } from "../../src/shell/diagnostics-panel.view";
import type { StageStatus } from "../../src/types";
import { resolvePreviewTheme, ShellPreview } from "./preview-host.view";

function makeDiagnosticsStatus(opts: {
  theme?: "light" | "dark";
  errors: number;
  leaks: number;
  tracking: "active" | "inactive" | "not-applicable";
}): StageStatus {
  return {
    stage: "button",
    scene: "Playground",
    globals: { theme: opts.theme ?? "light" },
    viewport: { width: 1024, height: 768 },
    mounted: false,
    controls: {},
    errors: Array.from({ length: opts.errors }, (_, i) => ({
      source: i === 0 ? "error" : "unhandledrejection",
      message: `Simulated error #${i + 1}`,
      stack: `Error: Simulated error #${i + 1}\n    at render (button.stage.ts:14:9)`,
    })),
    leakTracking: opts.tracking,
    leakCount: opts.tracking === "active" ? opts.leaks : null,
    leaks:
      opts.tracking === "active" && opts.leaks > 0
        ? Array.from({ length: opts.leaks }, (_, i) => ({
            kind: "scope" as const,
            name: `LeakedScope${i + 1}`,
            disposed: false,
            size: 2,
            createdAt: "Error\n    at scope (scope.ts:22:10)",
            children: [],
          }))
        : [],
  };
}

export default defineStage({
  title: "Shell/DiagnosticsPanel",
  layout: "centered",
  scenes: {
    Overview: () =>
      view((s) =>
        s.h(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(260px, 320px))",
              gap: "16px",
              alignItems: "start",
            },
          },
          s.h(
            ShellPreview({ theme: "light" }, () =>
              view((vs) =>
                vs.h(
                  DiagnosticsPanel({
                    status$: vs.use(writable(makeDiagnosticsStatus({ errors: 0, leaks: 0, tracking: "active" }))),
                  }),
                ),
              ),
            ),
          ),
          s.h(
            ShellPreview({ theme: "light" }, () =>
              view((vs) =>
                vs.h(
                  DiagnosticsPanel({
                    status$: vs.use(writable(makeDiagnosticsStatus({ errors: 1, leaks: 0, tracking: "active" }))),
                  }),
                ),
              ),
            ),
          ),
          s.h(
            ShellPreview({ theme: "dark" }, () =>
              view((vs) =>
                vs.h(
                  DiagnosticsPanel({
                    status$: vs.use(writable(makeDiagnosticsStatus({ errors: 0, leaks: 1, tracking: "active" }))),
                  }),
                ),
              ),
            ),
          ),
          s.h(
            ShellPreview({ theme: "dark" }, () =>
              view((vs) =>
                vs.h(
                  DiagnosticsPanel({
                    status$: vs.use(
                      writable(makeDiagnosticsStatus({ errors: 0, leaks: 0, tracking: "not-applicable" })),
                    ),
                  }),
                ),
              ),
            ),
          ),
        ),
      ),

    Playground: {
      controls: {
        errorCount: ctrl.number(1, { min: 0, max: 3, step: 1 }),
        leakCount: ctrl.number(1, { min: 0, max: 3, step: 1 }),
        tracking: ctrl.select(["active", "inactive", "not-applicable"] as const, "active"),
      },
      render: (controls, { globals$ }) =>
        view((s) =>
          s.h(
            ShellPreview({ theme: resolvePreviewTheme(globals$, s), width: "300px" }, () =>
              view((vs) => {
                const status$ = computed(() =>
                  makeDiagnosticsStatus({
                    errors: controls.errorCount.get(),
                    leaks: controls.leakCount.get(),
                    tracking: controls.tracking.get(),
                  }),
                );
                return vs.h(DiagnosticsPanel({ status$ }));
              }),
            ),
          ),
        ),
    },
  },
});
