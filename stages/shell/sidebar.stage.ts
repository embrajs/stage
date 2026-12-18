import { view } from "@embra/dom";
import { computed, derived, writable } from "@embra/reactivity";
import { ctrl, defineStage, type StageBrandConfig } from "@embra/stage";
import { Sidebar } from "../../src/shell/sidebar.view";
import type { ShellTheme, ShellThemeMode, StageMetaState } from "../../src/shell/types";
import type { NormalizedStageEntry } from "../../src/url";
import { resolvePreviewTheme, ShellPreview } from "./preview-host.view";

const STAGE_IDS = [
  "button",
  "design/atoms/icon",
  "primitives/sash",
  "primitives/grid",
  "shell/sidebar",
  "shell/toolbar",
] as const;

type SampleStageId = (typeof STAGE_IDS)[number];

const SAMPLE_ENTRIES: readonly NormalizedStageEntry[] = STAGE_IDS.map((id) => ({
  id,
  file: `./stages/${id}.stage.ts`,
  loader: async () => ({ default: {} }),
}));

const SAMPLE_META = new Map<string, StageMetaState>([
  [
    "button",
    {
      title: "Components/Button",
      description: "Primary interactive trigger supporting size, disabled, and loading states.",
      scenes: ["Overview", "Playground", "Disabled"],
    },
  ],
  [
    "design/atoms/icon",
    {
      title: "Design/Atoms/Icon",
      description: "Monochrome CSS mask icon primitive aligned to the 14px baseline.",
      scenes: ["Overview"],
    },
  ],
  [
    "primitives/sash",
    {
      title: "Primitives/Sash",
      description: "Draggable hairline divider for resizing split panes along horizontal or vertical axes.",
      scenes: ["Overview", "Playground"],
    },
  ],
  ["primitives/grid", { title: "Primitives/Grid", scenes: ["Overview", "Resize"] }],
  [
    "shell/sidebar",
    {
      title: "Shell/Sidebar",
      description: "Stage navigation rail with folder tree, flat search results, and shell theme switcher.",
      scenes: ["Overview", "Playground", "SearchResults"],
    },
  ],
  [
    "shell/toolbar",
    {
      title: "Shell/ResponsivePriorityToolbar",
      description: "Long stage name verifying ellipsis truncation never collides with the info tooltip button.",
      scenes: ["Overview", "Playground", "CompactViewport", "OverflowViewport"],
    },
  ],
]);

function makeStaticSidebar(opts: {
  theme: ShellTheme;
  activeStage: SampleStageId;
  activeScene: string;
  filter?: string;
  brand?: StageBrandConfig;
}) {
  return ShellPreview({ theme: opts.theme, width: "224px", height: "420px" }, () =>
    view((s) => {
      const metaMap$ = s.use(writable<ReadonlyMap<string, StageMetaState>>(SAMPLE_META));
      const activeStageId$ = s.use(writable<string | null>(opts.activeStage));
      const activeSceneName$ = s.use(writable<string | null>(opts.activeScene));
      const filterQuery$ = s.use(writable(opts.filter ?? ""));
      const shellThemeMode$ = s.use(writable<ShellThemeMode>(opts.theme));
      return s.h(
        Sidebar({
          brand: opts.brand,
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
  description:
    "Navigation rail displaying grouped stages, expandable scene trees, on-demand stage description tooltips, flat search results, and shell appearance settings.",
  layout: "centered",
  scenes: {
    Overview: {
      description:
        "Light and dark sidebars including nested folders (Design/Atoms/Icon), long truncating stage labels with info icons, and custom text-only branding.",
      render: () =>
        view((s) =>
          s.h(
            "div",
            { style: { display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "flex-start" } },
            s.h(makeStaticSidebar({ theme: "light", activeStage: "primitives/sash", activeScene: "Playground" })),
            s.h(
              makeStaticSidebar({
                theme: "dark",
                activeStage: "shell/toolbar",
                activeScene: "Overview",
                brand: { title: "@embra/ui", logo: null },
              }),
            ),
          ),
        ),
    },

    Playground: {
      description: "Interactive sidebar wired to controls and top-bar theme switching.",
      controls: {
        filter: ctrl.text(""),
        activeStage: ctrl.select(STAGE_IDS, "primitives/sash"),
      },
      render: (controls, ctx) =>
        view((s) => {
          const shellThemeMode$ = s.use(writable<ShellThemeMode>("system"));
          const stageTheme$ = resolvePreviewTheme(ctx);
          const previewTheme$ = computed<ShellTheme>(() => {
            const mode = shellThemeMode$.get();
            return mode !== "system" ? mode : stageTheme$.get();
          });
          return s.h(
            ShellPreview({ theme: previewTheme$, width: "224px", height: "440px" }, () =>
              view((vs) => {
                const metaMap$ = vs.use(writable<ReadonlyMap<string, StageMetaState>>(SAMPLE_META));
                const activeSceneName$ = vs.use(writable<string | null>("Overview"));
                const activeStageId$ = derived(controls.activeStage, (id): string | null => id);
                return vs.h(
                  Sidebar({
                    entries: SAMPLE_ENTRIES,
                    metaMap$,
                    activeStageId$,
                    activeSceneName$,
                    filterQuery$: controls.filter,
                    shellThemeMode$,
                    onSelectStage: (stageId, sceneName) => {
                      if (STAGE_IDS.includes(stageId as SampleStageId)) {
                        controls.activeStage.set(stageId as SampleStageId);
                      }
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

    SearchResults: {
      description:
        "Flat search results panel covering mixed stage/scene substring highlighting, dark contrast, and the empty-match fallback message.",
      render: () =>
        view((s) =>
          s.h(
            "div",
            { style: { display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "flex-start" } },
            s.h(
              makeStaticSidebar({
                theme: "light",
                activeStage: "primitives/sash",
                activeScene: "Playground",
                filter: "s",
              }),
            ),
            s.h(
              makeStaticSidebar({
                theme: "dark",
                activeStage: "shell/sidebar",
                activeScene: "Overview",
                filter: "over",
              }),
            ),
            s.h(
              makeStaticSidebar({
                theme: "light",
                activeStage: "button",
                activeScene: "Overview",
                filter: "zzzz",
              }),
            ),
          ),
        ),
    },
  },
});
