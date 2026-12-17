import { bindValue, each, el, type View, type ViewScope, view, when } from "@embra/dom";
import { computed, type Readable, type Writable, writable } from "@embra/reactivity";
import logoSvg from "../../assets/logo.svg?raw";
import type { NormalizedStageEntry } from "../url";
import type { CanvasBackdrop, ShellThemeMode, StageMetaState, TreeFolder, TreeStageItem } from "./types";

const BACKDROP_OPTIONS: readonly { readonly value: CanvasBackdrop; readonly label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "grid", label: "Grid" },
];

const SHELL_THEME_MODES: readonly {
  readonly mode: ShellThemeMode;
  readonly label: string;
  readonly iconClass: string;
}[] = [
  { mode: "system", label: "System theme", iconClass: "i-lucide-monitor" },
  { mode: "light", label: "Light theme", iconClass: "i-lucide-sun" },
  { mode: "dark", label: "Dark theme", iconClass: "i-lucide-moon" },
];

export interface SidebarProps {
  readonly entries: readonly NormalizedStageEntry[];
  readonly metaMap$: Readable<ReadonlyMap<string, StageMetaState>>;
  readonly activeStageId$: Readable<string | null>;
  readonly activeSceneName$: Readable<string | null>;
  readonly filterQuery$: Writable<string>;
  readonly backdrop$: Readable<CanvasBackdrop>;
  readonly shellThemeMode$: Readable<ShellThemeMode>;
  readonly onSelectStage: (stageId: string, sceneName: string | null) => void;
  readonly onSelectBackdrop: (backdrop: CanvasBackdrop) => void;
  readonly onSelectShellThemeMode: (mode: ShellThemeMode) => void;
}

interface FolderBuilder {
  readonly key: string;
  name: string;
  hasTitleName: boolean;
  readonly folders: Map<string, FolderBuilder>;
  readonly stages: TreeStageItem[];
}

function finalizeFolder(builder: FolderBuilder): TreeFolder {
  return {
    key: builder.key,
    name: builder.name,
    folders: Array.from(builder.folders.values(), finalizeFolder),
    stages: builder.stages,
  };
}

function buildFolderTree(
  entries: readonly NormalizedStageEntry[],
  metaMap: ReadonlyMap<string, StageMetaState>,
): {
  readonly rootStages: readonly TreeStageItem[];
  readonly folders: readonly TreeFolder[];
} {
  const rootStages: TreeStageItem[] = [];
  const rootFolders = new Map<string, FolderBuilder>();

  for (const entry of entries) {
    const meta = metaMap.get(entry.id);
    const titleSegments = meta?.title ? meta.title.split("/").filter(Boolean) : [];
    const hasTitle = titleSegments.length > 0;
    const segments = hasTitle ? titleSegments : entry.id.split("/").filter(Boolean);
    const label = segments.pop() as string;

    if (segments.length === 0) {
      rootStages.push({ entry, label });
      continue;
    }

    let currentMap = rootFolders;
    let currentKey = "";
    let targetFolder!: FolderBuilder;

    for (const seg of segments) {
      const segKey = seg.toLowerCase();
      currentKey = currentKey ? `${currentKey}/${segKey}` : segKey;
      let folder = currentMap.get(segKey);
      if (!folder) {
        folder = {
          key: currentKey,
          name: seg,
          hasTitleName: hasTitle,
          folders: new Map(),
          stages: [],
        };
        currentMap.set(segKey, folder);
      } else if (hasTitle && !folder.hasTitleName) {
        folder.name = seg;
        folder.hasTitleName = true;
      }
      targetFolder = folder;
      currentMap = folder.folders;
    }

    targetFolder.stages.push({ entry, label });
  }

  return {
    rootStages,
    folders: Array.from(rootFolders.values(), finalizeFolder),
  };
}

export function Sidebar(props: SidebarProps): View<HTMLElement> {
  return view((s) => {
    const initialActive = props.activeStageId$.peek();
    const expandedStages$ = s.use(writable<ReadonlySet<string>>(initialActive ? new Set([initialActive]) : new Set()));
    s.use(
      props.activeStageId$.subscribe(
        (id) => {
          if (id && !expandedStages$.peek().has(id)) {
            const next = new Set(expandedStages$.peek());
            next.add(id);
            expandedStages$.set(next);
          }
        },
        { sync: true, immediate: false },
      ),
    );

    const brandMark = el("span", { className: "brand-mark", attrs: { "aria-hidden": "true" } });
    brandMark.innerHTML = logoSvg;

    const filteredEntries$ = computed(() => {
      const query = props.filterQuery$.get().trim().toLowerCase();
      if (!query) return props.entries;
      const metaMap = props.metaMap$.get();
      return props.entries.filter((entry) => {
        if (entry.id.toLowerCase().includes(query)) return true;
        const meta = metaMap.get(entry.id);
        if (!meta) return false;
        if (meta.title.toLowerCase().includes(query)) return true;
        return meta.scenes.some((scene) => scene.toLowerCase().includes(query));
      });
    });

    const tree$ = computed(() => buildFolderTree(filteredEntries$.get(), props.metaMap$.get()));
    const rootStages$ = computed(() => tree$.get().rootStages);
    const folders$ = computed(() => tree$.get().folders);
    const hasMatches$ = computed(() => filteredEntries$.get().length > 0);

    const renderStageNode = (item$: Readable<TreeStageItem>) =>
      view((ns) => {
        const entry = item$.peek().entry;
        const isActive$ = computed(() => props.activeStageId$.get() === entry.id);
        const labelText$ = computed(() => item$.get().label);
        const scenesList$ = computed(() => props.metaMap$.get().get(entry.id)?.scenes ?? []);
        const hasScenes$ = computed(() => scenesList$.get().length > 0);
        const isOpen$ = computed(() => hasScenes$.get() && expandedStages$.get().has(entry.id));

        return ns.h(
          "div",
          { className: "tree-stage" },
          ns.h(
            "button",
            {
              type: "button",
              className: "tree-stage-btn",
              attrs: {
                "data-active": computed(() => (isActive$.get() ? "true" : "false")),
                "data-has-scenes": computed(() => (hasScenes$.get() ? "true" : "false")),
                "data-open": computed(() => (isOpen$.get() ? "true" : "false")),
              },
              on: {
                click: () => {
                  if (props.activeStageId$.get() === entry.id && hasScenes$.get()) {
                    const next = new Set(expandedStages$.peek());
                    if (next.has(entry.id)) {
                      next.delete(entry.id);
                    } else {
                      next.add(entry.id);
                    }
                    expandedStages$.set(next);
                    return;
                  }
                  props.onSelectStage(entry.id, null);
                },
              },
            },
            labelText$,
          ),
          ns.h(
            when(isOpen$, (ws) =>
              ws.h(
                "div",
                { className: "tree-scenes" },
                ws.h(
                  each(
                    scenesList$,
                    (sceneName) => sceneName,
                    (rs, sceneName$) =>
                      rs.h(
                        "button",
                        {
                          type: "button",
                          className: "tree-scene-btn",
                          attrs: {
                            "data-active": computed(() =>
                              props.activeStageId$.get() === entry.id &&
                              props.activeSceneName$.get() === sceneName$.get()
                                ? "true"
                                : "false",
                            ),
                          },
                          on: { click: () => props.onSelectStage(entry.id, sceneName$.get()) },
                        },
                        sceneName$,
                      ),
                  ),
                ),
              ),
            ),
          ),
        );
      });

    const renderFolder = (fs: ViewScope, folder$: Readable<TreeFolder>) => {
      const folderStages$ = computed(() => folder$.get().stages);
      const subFolders$ = computed(() => folder$.get().folders);
      return fs.h(
        "details",
        { className: "tree-folder", open: true },
        fs.h(
          "summary",
          computed(() => folder$.get().name),
        ),
        fs.h(
          "div",
          { className: "tree-folder-items" },
          fs.h(
            each(
              folderStages$,
              (item) => item.entry.id,
              (rs, item$) => rs.h(renderStageNode(item$)),
            ),
          ),
          fs.h(each(subFolders$, (sub) => sub.key, renderFolder)),
        ),
      );
    };

    return s.h(
      "aside",
      { className: "sidebar" },
      el("div", { className: "brand" }, brandMark, el("span", "@embra/stage")),
      s.h(
        "div",
        { className: "sidebar-search" },
        el(
          "span",
          { className: "search-icon" },
          el("span", { className: "st-icon i-lucide-search", attrs: { "aria-hidden": "true" } }),
        ),
        s.h("input", {
          type: "search",
          className: "filter-input",
          placeholder: "Filter stages...",
          attrs: { "aria-label": "Filter stages" },
          setup: (node, owner) => owner.use(bindValue(node, props.filterQuery$)),
        }),
      ),
      s.h(
        "nav",
        { className: "tree" },
        s.h(
          when(
            hasMatches$,
            (ws) =>
              ws.h(
                "div",
                ws.h(
                  each(
                    rootStages$,
                    (item) => item.entry.id,
                    (rs, item$) => rs.h(renderStageNode(item$)),
                  ),
                ),
                ws.h(each(folders$, (folder) => folder.key, renderFolder)),
              ),
            () => el("p", { className: "tree-empty" }, "No matching stages"),
          ),
        ),
      ),
      s.h(
        "footer",
        { className: "sidebar-footer" },
        s.h(
          "div",
          { className: "select-wrap" },
          s.h(
            "select",
            {
              className: "select",
              attrs: { "aria-label": "Canvas backdrop", title: "Canvas backdrop" },
              value: props.backdrop$,
              on: {
                change: (e) => props.onSelectBackdrop((e.currentTarget as HTMLSelectElement).value as CanvasBackdrop),
              },
            },
            ...BACKDROP_OPTIONS.map((opt) => el("option", { value: opt.value }, opt.label)),
          ),
          el(
            "span",
            { className: "select-chevron" },
            el("span", { className: "st-icon i-lucide-chevron-down", attrs: { "aria-hidden": "true" } }),
          ),
        ),
        s.h(
          "div",
          { className: "segmented", attrs: { role: "group", "aria-label": "Shell theme" } },
          ...SHELL_THEME_MODES.map((item) =>
            s.h(
              "button",
              {
                type: "button",
                className: "btn",
                attrs: {
                  title: item.label,
                  "aria-label": item.label,
                  "data-active": computed(() => (props.shellThemeMode$.get() === item.mode ? "true" : "false")),
                },
                on: { click: () => props.onSelectShellThemeMode(item.mode) },
              },
              el("span", { className: `st-icon ${item.iconClass}`, attrs: { "aria-hidden": "true" } }),
            ),
          ),
        ),
      ),
    );
  });
}
