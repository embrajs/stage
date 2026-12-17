import { bindValue, each, el, type View, type ViewScope, view, when } from "@embra/dom";
import { computed, derived, type Readable, type Writable, writable } from "@embra/reactivity";
import logoSvg from "../../assets/logo.svg?raw";
import type { StageBrandConfig } from "../types";
import type { NormalizedStageEntry } from "../url";
import type { ShellThemeMode, StageMetaState, TreeFolder, TreeStageItem } from "./types";

const DEFAULT_BRAND_TITLE = "Embra Stages";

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
  readonly brand?: StageBrandConfig;
  readonly entries: readonly NormalizedStageEntry[];
  readonly metaMap$: Readable<ReadonlyMap<string, StageMetaState>>;
  readonly activeStageId$: Readable<string | null>;
  readonly activeSceneName$: Readable<string | null>;
  readonly filterQuery$: Writable<string>;
  readonly shellThemeMode$: Readable<ShellThemeMode>;
  readonly onSelectStage: (stageId: string, sceneName: string | null) => void;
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

function createBrandElement(brand?: StageBrandConfig): HTMLElement {
  const title = brand?.title ?? DEFAULT_BRAND_TITLE;
  const children: Node[] = [];
  if (brand?.logo !== null) {
    const mark = el("span", { className: "brand-mark", attrs: { "aria-hidden": "true" } });
    if (brand?.logo === undefined) {
      mark.innerHTML = logoSvg;
    } else if (typeof brand.logo === "string") {
      mark.append(el("img", { className: "brand-logo", src: brand.logo, alt: "" }));
    } else if (typeof brand.logo === "function") {
      mark.append(brand.logo());
    } else {
      mark.append(brand.logo);
    }
    children.push(mark);
  }
  children.push(el("span", { className: "brand-title" }, title));
  if (brand?.href) {
    return el("a", { className: "brand", href: brand.href }, ...children);
  }
  return el("div", { className: "brand" }, ...children);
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

    const brandEl = createBrandElement(props.brand);
    const creditMark = el("span", { className: "stage-credit-mark", attrs: { "aria-hidden": "true" } });
    creditMark.innerHTML = logoSvg;
    const settingsOpen$ = s.use(writable(false));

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

    const tree$ = derived([filteredEntries$, props.metaMap$], buildFolderTree);
    const rootStages$ = derived(tree$, (t) => t.rootStages);
    const folders$ = derived(tree$, (t) => t.folders);
    const hasMatches$ = derived(filteredEntries$, (entries) => entries.length > 0);

    const renderStageNode = (item$: Readable<TreeStageItem>) =>
      view((ns) => {
        const entry = item$.peek().entry;
        const isActive$ = derived(props.activeStageId$, (id) => id === entry.id);
        const labelText$ = derived(item$, (item) => item.label);
        const scenesList$ = derived(props.metaMap$, (map) => map.get(entry.id)?.scenes ?? []);
        const hasScenes$ = derived(scenesList$, (scenes) => scenes.length > 0);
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
                "data-active": derived(isActive$, (v) => (v ? "true" : "false")),
                "data-has-scenes": derived(hasScenes$, (v) => (v ? "true" : "false")),
                "data-open": derived(isOpen$, (v) => (v ? "true" : "false")),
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
            el("span", {
              className: "tree-stage-chevron st-icon i-lucide-chevron-right",
              attrs: { "aria-hidden": "true" },
            }),
            el("span", {
              className: "tree-stage-icon st-icon i-lucide-box",
              attrs: { "aria-hidden": "true" },
            }),
            ns.h("span", { className: "tree-stage-label" }, labelText$),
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
                        el("span", {
                          className: "tree-scene-icon st-icon i-lucide-bookmark",
                          attrs: { "aria-hidden": "true" },
                        }),
                        rs.h("span", { className: "tree-scene-label" }, sceneName$),
                      ),
                  ),
                ),
              ),
            ),
          ),
        );
      });

    const renderFolder = (fs: ViewScope, folder$: Readable<TreeFolder>) => {
      const folderStages$ = derived(folder$, (f) => f.stages);
      const subFolders$ = derived(folder$, (f) => f.folders);
      return fs.h(
        "details",
        { className: "tree-folder", open: true },
        fs.h(
          "summary",
          fs.h(
            "span",
            { className: "tree-folder-label" },
            derived(folder$, (f) => f.name),
          ),
          el("span", {
            className: "tree-folder-chevron st-icon i-lucide-chevron-right",
            attrs: { "aria-hidden": "true" },
          }),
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

    const settingsMenu = s.h(
      "div",
      {
        className: "sidebar-settings-menu",
        attrs: { popover: "auto" },
        on: {
          toggle: (e) => {
            settingsOpen$.set((e as ToggleEvent).newState === "open");
          },
        },
      },
      s.h(
        "div",
        { className: "overflow-row" },
        el("span", { className: "overflow-label" }, "Theme"),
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
                  "data-active": derived(props.shellThemeMode$, (mode) => (mode === item.mode ? "true" : "false")),
                },
                on: { click: () => props.onSelectShellThemeMode(item.mode) },
              },
              el("span", { className: `st-icon ${item.iconClass}`, attrs: { "aria-hidden": "true" } }),
            ),
          ),
        ),
      ),
    );

    const footerEl = s.h("footer", { className: "sidebar-footer" });
    const settingsOpenStr$ = derived(settingsOpen$, (open) => (open ? "true" : "false"));
    const settingsBtn = s.h(
      "button",
      {
        type: "button",
        className: "btn btn-icon",
        attrs: {
          title: "Settings",
          "aria-label": "Settings",
          "aria-haspopup": "true",
          "aria-expanded": settingsOpenStr$,
          "data-active": settingsOpenStr$,
        },
        on: {
          click: () => {
            const btnRect = settingsBtn.getBoundingClientRect();
            const footerRect = footerEl.getBoundingClientRect();
            const win = settingsBtn.ownerDocument.defaultView;
            const viewportH = win ? win.innerHeight : 0;
            settingsMenu.style.left = `${Math.max(8, Math.round(footerRect.left + 12))}px`;
            settingsMenu.style.bottom = `${Math.max(8, Math.round(viewportH - btnRect.top + 6))}px`;
            settingsMenu.style.width = `${Math.max(184, Math.round(footerRect.width - 24))}px`;
            if (typeof settingsMenu.togglePopover === "function") {
              settingsMenu.togglePopover();
            } else {
              const nextOpen = !settingsOpen$.peek();
              settingsMenu.toggleAttribute("data-open", nextOpen);
              settingsOpen$.set(nextOpen);
            }
          },
        },
      },
      el("span", { className: "st-icon i-lucide-settings", attrs: { "aria-hidden": "true" } }),
    );
    footerEl.append(
      el(
        "a",
        {
          className: "stage-credit",
          href: "https://github.com/embrajs/stage",
          attrs: { target: "_blank", rel: "noopener noreferrer" },
        },
        creditMark,
        el("span", "embrajs/stage"),
      ),
      settingsBtn,
      settingsMenu,
    );

    return s.h(
      "aside",
      { className: "sidebar" },
      brandEl,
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
      footerEl,
    );
  });
}
