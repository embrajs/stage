import { view } from "@embra/dom";
import { computed, writable } from "@embra/reactivity";
import { ctrl, defineStage, type StageBrandConfig } from "@embra/stage";
import { Sidebar } from "../../src/shell/sidebar.view";
import type { ShellTheme, ShellThemeMode, StageMetaState } from "../../src/shell/types";
import type { NormalizedStageEntry } from "../../src/url";
import { resolvePreviewTheme, ShellPreview } from "./preview-host.view";

const SAMPLE_ENTRIES: readonly NormalizedStageEntry[] = [
  { id: "button", file: "./stages/button.stage.ts", loader: async () => ({ default: {} }) },
  { id: "primitives/sash", file: "./stages/primitives/sash.stage.ts", loader: async () => ({ default: {} }) },
  { id: "primitives/grid", file: "./stages/primitives/grid.stage.ts", loader: async () => ({ default: {} }) },
  { id: "shell/sidebar", file: "./stages/shell/sidebar.stage.ts", loader: async () => ({ default: {} }) },
  { id: "shell/toolbar", file: "./stages/shell/toolbar.stage.ts", loader: async () => ({ default: {} }) },
];

const SAMPLE_META = new Map<string, StageMetaState>([
  ["button", { title: "Components/Button", scenes: ["Overview", "Playground", "Disabled"] }],
  ["primitives/sash", { title: "Primitives/Sash", scenes: ["Overview", "Playground"] }],
  ["primitives/grid", { title: "Primitives/Grid", scenes: ["Overview", "Resize"] }],
  ["shell/sidebar", { title: "Shell/Sidebar", scenes: ["Overview", "Playground"] }],
  ["shell/toolbar", { title: "Shell/Toolbar", scenes: ["Overview", "Playground"] }],
]);

function makeStaticSidebar(theme: ShellTheme, activeStage: string, activeScene: string, brand?: StageBrandConfig) {
  return ShellPreview({ theme, width: "224px", height: "380px" }, () =>
    view((s) => {
      const metaMap$ = s.use(writable<ReadonlyMap<string, StageMetaState>>(SAMPLE_META));
      const activeStageId$ = s.use(writable<string | null>(activeStage));
      const activeSceneName$ = s.use(writable<string | null>(activeScene));
      const filterQuery$ = s.use(writable(""));
      const shellThemeMode$ = s.use(writable<ShellThemeMode>(theme));
      return s.h(
        Sidebar({
          brand,
          entries: SAMPLE_ENTRIES,
          metaMap$,
          activeStageId$,
          activeSceneName$,
          filterQuery$,
          shellThemeMode$,
          onSelectStage: (stageId, sceneName) => {
            activeStageId$.set(stageId);
            activeSceneName$.set(sceneName ?? SAMPLE_META.get(stageId)?.scenes[0] ?? null);
          },
          onSelectShellThemeMode: (mode) => shellThemeMode$.set(mode),
        }),
      );
    }),
  );
}

export default defineStage({
  title: "Shell/Sidebar",
  layout: "centered",
  scenes: {
    Overview: () =>
      view((s) =>
        s.h(
          "div",
          { style: { display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "flex-start" } },
          s.h(makeStaticSidebar("light", "primitives/sash", "Playground")),
          s.h(makeStaticSidebar("dark", "shell/sidebar", "Overview", { title: "@embra/ui", logo: null })),
        ),
      ),

    Playground: {
      controls: {
        filter: ctrl.text(""),
        activeStage: ctrl.select(
          ["button", "primitives/sash", "primitives/grid", "shell/sidebar", "shell/toolbar"] as const,
          "primitives/sash",
        ),
      },
      render: (controls, { globals$ }) =>
        view((s) => {
          const shellThemeMode$ = s.use(writable<ShellThemeMode>("system"));
          const stageTheme$ = resolvePreviewTheme(globals$, s);
          const previewTheme$ = computed<ShellTheme>(() => {
            const mode = shellThemeMode$.get();
            return mode !== "system" ? mode : stageTheme$.get();
          });
          return s.h(
            ShellPreview({ theme: previewTheme$, width: "240px", height: "400px" }, () =>
              view((vs) => {
                const metaMap$ = vs.use(writable<ReadonlyMap<string, StageMetaState>>(SAMPLE_META));
                const activeSceneName$ = vs.use(writable<string | null>("Overview"));
                const activeStageId$ = computed(() => controls.activeStage.get() as string | null);
                return vs.h(
                  Sidebar({
                    entries: SAMPLE_ENTRIES,
                    metaMap$,
                    activeStageId$,
                    activeSceneName$,
                    filterQuery$: controls.filter,
                    shellThemeMode$,
                    onSelectStage: (stageId, sceneName) => {
                      controls.activeStage.set(stageId as (typeof SAMPLE_ENTRIES)[number]["id"] & never);
                      activeSceneName$.set(sceneName ?? SAMPLE_META.get(stageId)?.scenes[0] ?? null);
                    },
                    onSelectShellThemeMode: (mode) => shellThemeMode$.set(mode),
                  }),
                );
              }),
            ),
          );
        }),
    },
  },
});
