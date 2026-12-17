import { view } from "@embra/dom";
import { derived, writable } from "@embra/reactivity";
import { ctrl, defineStage } from "@embra/stage";
import { DiagnosticsPanel } from "../../src/shell/diagnostics-panel.view";
import type { StageStatus } from "../../src/types";
import { resolvePreviewTheme, ShellPreview } from "./preview-host.view";

function makeDiagnosticsStatus(opts: {
  theme?: "light" | "dark";
  mounted?: boolean;
  errors: number;
  leaks: number;
  tracking: "active" | "inactive" | "not-applicable";
}): StageStatus {
  const mounted = opts.mounted ?? false;
  return {
    stage: "button",
    scene: "Playground",
    globals: { theme: opts.theme ?? "light" },
    viewport: { width: 1024, height: 768 },
    mounted,
    controls: {},
    errors: Array.from({ length: opts.errors }, (_, i) => ({
      source: i === 0 ? "error" : "unhandledrejection",
      message: `Simulated error #${i + 1}`,
      stack: `Error: Simulated error #${i + 1}\n    at render (button.stage.ts:14:9)`,
    })),
    leakTracking: opts.tracking,
    leakCount: !mounted && opts.tracking === "active" ? opts.leaks : null,
    leaks:
      !mounted && opts.tracking === "active" && opts.leaks > 0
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
      view((s) => {
        const noop = () => {};
        return s.h(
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
                    status$: vs.use(
                      writable(makeDiagnosticsStatus({ mounted: true, errors: 0, leaks: 0, tracking: "active" })),
                    ),
                    onToggleMount: noop,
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
                    onToggleMount: noop,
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
                    onToggleMount: noop,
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
                    onToggleMount: noop,
                  }),
                ),
              ),
            ),
          ),
        );
      }),

    Playground: {
      controls: {
        mounted: ctrl.bool(false),
        errorCount: ctrl.number(1, { min: 0, max: 3, step: 1 }),
        leakCount: ctrl.number(1, { min: 0, max: 3, step: 1 }),
        tracking: ctrl.select(["active", "inactive", "not-applicable"] as const, "active"),
      },
      render: (controls, ctx) =>
        ShellPreview({ theme: resolvePreviewTheme(ctx), width: "300px" }, () =>
          view((vs) => {
            const status$ = derived(
              [controls.mounted, controls.errorCount, controls.leakCount, controls.tracking],
              (mounted, errors, leaks, tracking) => makeDiagnosticsStatus({ mounted, errors, leaks, tracking }),
            );
            return vs.h(
              DiagnosticsPanel({
                status$,
                onToggleMount: () => controls.mounted.set(!controls.mounted.get()),
              }),
            );
          }),
        ),
    },
  },
});
