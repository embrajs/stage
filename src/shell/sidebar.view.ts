import { bindAttr, bindValue, each, el, listen, match, type View, type ViewScope, view, when } from "@embra/dom";
import { computed, derived, type Readable, type Writable, writable } from "@embra/reactivity";
import { HoverGroup, Tooltip, VirtualTree } from "@embra/ui";
import type { FlatTreeNode, TreeItem } from "@embra/ui/primitives";
import logoSvg from "../../assets/logo.svg?raw";
import type { StageBrandConfig } from "../types";
import type { NormalizedStageEntry } from "../url";
import type { ShellThemeMode, StageMetaState } from "./types";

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

interface SidebarFolderNode {
  readonly kind: "folder";
  readonly name: string;
  readonly indentLevel: number;
  readonly isFirst: boolean;
}

interface SidebarStageNode {
  readonly kind: "stage";
  readonly stageId: string;
  readonly label: string;
  readonly description?: string;
  readonly hasScenes: boolean;
  readonly indentLevel: number;
}

interface SidebarSceneNode {
  readonly kind: "scene";
  readonly stageId: string;
  readonly sceneName: string;
  readonly indentLevel: number;
  readonly isFirst: boolean;
  readonly isLast: boolean;
}

type SidebarTreeNode = SidebarFolderNode | SidebarStageNode | SidebarSceneNode;

interface StageBuilder {
  readonly entry: NormalizedStageEntry;
  readonly label: string;
  readonly meta: StageMetaState;
}

interface FolderBuilder {
  readonly key: string;
  name: string;
  hasTitleName: boolean;
  readonly folders: Map<string, FolderBuilder>;
  readonly stages: StageBuilder[];
}

function buildStageTreeItem(
  stage: StageBuilder,
  indentLevel: number,
  activeStageId: string | null,
): TreeItem<SidebarTreeNode> {
  const { entry, label, meta } = stage;
  const scenes = meta.scenes;
  const hasScenes = scenes.length > 0;
  return {
    key: `stage:${entry.id}`,
    data: {
      kind: "stage",
      stageId: entry.id,
      label,
      description: meta.description,
      hasScenes,
      indentLevel,
    },
    collapsible: hasScenes,
    collapsed: hasScenes && entry.id !== activeStageId,
    children: hasScenes
      ? scenes.map((sceneName, i) => ({
          key: `scene:${entry.id}/${sceneName}`,
          data: {
            kind: "scene",
            stageId: entry.id,
            sceneName,
            indentLevel,
            isFirst: i === 0,
            isLast: i === scenes.length - 1,
          },
        }))
      : undefined,
  };
}

function buildFolderTreeItem(
  builder: FolderBuilder,
  indentLevel: number,
  isFirst: boolean,
  activeStageId: string | null,
): TreeItem<SidebarTreeNode> {
  const children: TreeItem<SidebarTreeNode>[] = [];
  for (const stage of builder.stages) {
    children.push(buildStageTreeItem(stage, indentLevel, activeStageId));
  }
  for (const sub of builder.folders.values()) {
    children.push(buildFolderTreeItem(sub, indentLevel + 1, false, activeStageId));
  }
  return {
    key: `folder:${builder.key}`,
    data: {
      kind: "folder",
      name: builder.name,
      indentLevel,
      isFirst,
    },
    collapsible: true,
    collapsed: false,
    children,
  };
}

function buildSidebarTreeItems(
  entries: readonly NormalizedStageEntry[],
  metaMap: ReadonlyMap<string, StageMetaState>,
  activeStageId: string | null,
): readonly TreeItem<SidebarTreeNode>[] {
  const rootStages: StageBuilder[] = [];
  const rootFolders = new Map<string, FolderBuilder>();

  for (const entry of entries) {
    const meta = metaMap.get(entry.id);
    if (!meta) continue;
    const hasTitle = Boolean(meta.title);
    const segments = (meta.title || entry.id).split("/").filter(Boolean);
    const label = segments.pop() as string;

    if (segments.length === 0) {
      rootStages.push({ entry, label, meta });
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

    targetFolder.stages.push({ entry, label, meta });
  }

  const items: TreeItem<SidebarTreeNode>[] = [];
  for (const stage of rootStages) {
    items.push(buildStageTreeItem(stage, 0, activeStageId));
  }
  let isFirstFolder = items.length === 0;
  for (const folder of rootFolders.values()) {
    items.push(buildFolderTreeItem(folder, 0, isFirstFolder, activeStageId));
    isFirstFolder = false;
  }
  return items;
}

function getSidebarRowHeight(node: FlatTreeNode<SidebarTreeNode>): number {
  const data = node.data;
  if (data.kind === "folder") {
    if (data.indentLevel > 0) return 30;
    return data.isFirst ? 26 : 38;
  }
  if (data.kind === "stage") return 30;
  return 26 + (data.isFirst ? 2 : 0) + (data.isLast ? 4 : 1);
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

interface SearchResultItem {
  readonly key: string;
  readonly kind: "stage" | "scene";
  readonly stageId: string;
  readonly sceneName: string | null;
  readonly label: string;
  readonly path: string;
  readonly query: string;
  readonly rank: number;
}

function buildSearchResults(
  entries: readonly NormalizedStageEntry[],
  metaMap: ReadonlyMap<string, StageMetaState>,
  query: string,
): readonly SearchResultItem[] {
  const results: SearchResultItem[] = [];
  for (const entry of entries) {
    const meta = metaMap.get(entry.id);
    if (!meta) continue;
    const rawTitle = meta.title || entry.id;
    const segments = rawTitle.split("/").filter(Boolean);
    const stageLabel = segments[segments.length - 1];
    const folderPath = segments.slice(0, -1).join(" / ");
    const fullStagePath = segments.join(" / ");

    const labelIdx = stageLabel.toLowerCase().indexOf(query);
    if (labelIdx !== -1 || rawTitle.toLowerCase().includes(query)) {
      results.push({
        key: entry.id,
        kind: "stage",
        stageId: entry.id,
        sceneName: null,
        label: stageLabel,
        path: folderPath,
        query,
        rank: labelIdx === 0 ? 0 : labelIdx > 0 ? 1 : 2,
      });
    }

    for (const scene of meta.scenes) {
      const sceneIdx = scene.toLowerCase().indexOf(query);
      if (sceneIdx !== -1) {
        results.push({
          key: `${entry.id}/${scene}`,
          kind: "scene",
          stageId: entry.id,
          sceneName: scene,
          label: scene,
          path: fullStagePath,
          query,
          rank: sceneIdx === 0 ? 0 : 1,
        });
      }
    }
  }
  results.sort((a, b) => a.rank - b.rank);
  return results;
}

function HighlightedText(source$: Readable<{ readonly text: string; readonly query: string }>) {
  return match(source$, (_ms, { text, query }) => {
    const frag = document.createDocumentFragment();
    const lower = text.toLowerCase();
    const len = query.length;
    let pos = 0;
    let idx = lower.indexOf(query, pos);
    while (idx !== -1) {
      if (idx > pos) {
        frag.append(text.slice(pos, idx));
      }
      frag.append(el("mark", { className: "search-mark" }, text.slice(idx, idx + len)));
      pos = idx + len;
      idx = lower.indexOf(query, pos);
    }
    if (pos < text.length) {
      frag.append(text.slice(pos));
    }
    return frag;
  });
}

export function Sidebar(props: SidebarProps): View<HTMLElement> {
  return view((s) => {
    const brandEl = createBrandElement(props.brand);
    const creditMark = el("span", { className: "stage-credit-mark", attrs: { "aria-hidden": "true" } });
    creditMark.innerHTML = logoSvg;
    const settingsOpen$ = s.use(writable(false));
    const infoTooltipGroup = s.use(HoverGroup({ openDelay: 180, closeDelay: 160, warmupTimeout: 300 }));

    const normalizedQuery$ = derived(props.filterQuery$, (q) => q.trim().toLowerCase());
    const isFiltering$ = derived(normalizedQuery$, (q) => q.length > 0);
    const hasFilterText$ = derived(props.filterQuery$, (q) => q.length > 0);

    const treeItems$ = derived(props.metaMap$, (metaMap) =>
      buildSidebarTreeItems(props.entries, metaMap, props.activeStageId$.peek()),
    );

    const searchResults$ = derived([normalizedQuery$, props.metaMap$], (query, metaMap) =>
      query ? buildSearchResults(props.entries, metaMap, query) : [],
    );
    const searchPanelMode$ = computed<"idle" | "results" | "empty">(() => {
      if (!isFiltering$.get()) return "idle";
      return searchResults$.get().length > 0 ? "results" : "empty";
    });

    const activateStage = (stage: SidebarStageNode, toggle: () => void) => {
      if (props.activeStageId$.peek() === stage.stageId && stage.hasScenes) {
        toggle();
        return;
      }
      props.onSelectStage(stage.stageId, null);
    };

    const activateNode = (node: FlatTreeNode<SidebarTreeNode>, toggle: () => void) => {
      const data = node.data;
      if (data.kind === "folder") {
        toggle();
      } else if (data.kind === "stage") {
        activateStage(data, toggle);
      } else {
        props.onSelectStage(data.stageId, data.sceneName);
      }
    };

    const tree = s.use(
      VirtualTree<SidebarTreeNode>({
        items$: treeItems$,
        itemHeight: getSidebarRowHeight,
        selectionMode: "none",
        paddingTop: 6,
        paddingBottom: 12,
        initialHeight: 600,
        scrollbarSize: 8,
        ariaLabel: "Stages",
        className: "sidebar-tree",
        getRowAttrs: (node) => ({
          "aria-label": node.data.kind === "stage" ? node.data.label : undefined,
        }),
        onActivate: (node, event) => {
          if (event.type === "keydown") {
            activateNode(node, () => tree.toggle(node.key));
          }
        },
        getTemplateId: (node) => node.data.kind,
        templates: {
          folder: (rs, { node$, toggle }) => {
            const folder$ = derived(node$, (n) => n.data as SidebarFolderNode);
            return rs.h(
              "div",
              {
                className: "tree-folder-row",
                attrs: {
                  "data-nested": derived(folder$, (f) => String(f.indentLevel > 0)),
                  "data-first": derived(folder$, (f) => String(f.isFirst)),
                  "data-collapsed": derived(node$, (n) => String(n.collapsed)),
                },
                style: {
                  paddingLeft: derived(folder$, (f) => (f.indentLevel > 0 ? `${f.indentLevel * 12}px` : "")),
                },
              },
              rs.h(
                "div",
                {
                  className: "tree-folder-head",
                  on: { click: () => toggle() },
                },
                rs.h(
                  "span",
                  { className: "tree-folder-label" },
                  derived(folder$, (f) => f.name),
                ),
                el("span", {
                  className: "tree-folder-chevron st-icon i-lucide-chevron-right",
                  attrs: { "aria-hidden": "true" },
                }),
              ),
            );
          },
          stage: (rs, { node$, index$, toggle }) => {
            const stage$ = derived(node$, (n) => n.data as SidebarStageNode);
            const isActive$ = derived([stage$, props.activeStageId$], (st, activeId) => activeId === st.stageId);
            const isOpen$ = derived(node$, (n) => n.collapsible && !n.collapsed);
            const isActiveStr$ = derived(isActive$, String);
            const isOpenStr$ = derived(isOpen$, String);
            const labelText$ = derived(stage$, (st) => st.label);
            const infoStageId$ = derived([stage$, index$], (st, idx) =>
              idx >= 0 && st.description ? st.stageId : null,
            );

            return rs.h(
              "div",
              {
                className: "tree-stage",
                style: {
                  paddingLeft: derived(stage$, (st) => (st.indentLevel > 0 ? `${st.indentLevel * 12}px` : "")),
                },
              },
              rs.h(
                "div",
                {
                  className: "tree-stage-row",
                  attrs: {
                    "data-active": isActiveStr$,
                    "data-open": isOpenStr$,
                  },
                },
                rs.h(
                  "div",
                  {
                    className: "tree-stage-btn",
                    attrs: {
                      "data-active": isActiveStr$,
                      "data-has-scenes": derived(stage$, (st) => String(st.hasScenes)),
                      "data-open": isOpenStr$,
                    },
                    on: {
                      click: () => activateStage(stage$.peek(), toggle),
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
                  rs.h("span", { className: "tree-stage-label" }, labelText$),
                ),
                rs.h(
                  match(infoStageId$, (ms, infoStageId) => {
                    if (!infoStageId) return null;
                    return ms.h(
                      "button",
                      {
                        type: "button",
                        tabIndex: -1,
                        className: "tree-stage-info",
                        attrs: {
                          "aria-label": derived(labelText$, (label) => `${label} description`),
                        },
                        setup: (node, owner) => {
                          const tip = owner.use(
                            Tooltip(node, {
                              content: (ts) =>
                                ts.h(
                                  "p",
                                  { className: "stage-info-desc" },
                                  derived(stage$, (st) => st.description),
                                ),
                              side: "right",
                              align: "center",
                              offset: 10,
                              interactive: true,
                              group: infoTooltipGroup,
                              className: "stage-info-tooltip",
                            }),
                          );
                          owner.use(bindAttr(node, "data-open", owner.use(derived(tip.open$, String))));
                          owner.use(
                            listen(node, "click", (e) => {
                              e.stopPropagation();
                              tip.open();
                            }),
                          );
                        },
                      },
                      el("span", { className: "st-icon i-lucide-info", attrs: { "aria-hidden": "true" } }),
                    );
                  }),
                ),
              ),
            );
          },
          scene: (rs, { node$ }) => {
            const scene$ = derived(node$, (n) => n.data as SidebarSceneNode);
            const isActive$ = derived(
              [scene$, props.activeStageId$, props.activeSceneName$],
              (sc, activeStageId, activeSceneName) => activeStageId === sc.stageId && activeSceneName === sc.sceneName,
            );

            return rs.h(
              "div",
              {
                className: "tree-scene-wrap",
                attrs: {
                  "data-first": derived(scene$, (sc) => String(sc.isFirst)),
                  "data-last": derived(scene$, (sc) => String(sc.isLast)),
                },
                style: {
                  paddingLeft: derived(scene$, (sc) => (sc.indentLevel > 0 ? `${sc.indentLevel * 12}px` : "")),
                },
              },
              rs.h(
                "div",
                { className: "tree-scene-rail" },
                rs.h(
                  "div",
                  {
                    className: "tree-scene-btn",
                    attrs: {
                      "data-active": derived(isActive$, String),
                    },
                    on: {
                      click: () => {
                        const sc = scene$.peek();
                        props.onSelectStage(sc.stageId, sc.sceneName);
                      },
                    },
                  },
                  el("span", {
                    className: "tree-scene-icon st-icon i-lucide-bookmark",
                    attrs: { "aria-hidden": "true" },
                  }),
                  rs.h(
                    "span",
                    { className: "tree-scene-label" },
                    derived(scene$, (sc) => sc.sceneName),
                  ),
                ),
              ),
            );
          },
        },
      }),
    );

    s.use(
      props.activeStageId$.subscribe(
        (id) => {
          const key = `stage:${id}`;
          tree.model.reveal(key);
          tree.expand(key);
          tree.list.reveal(tree.model.getIndex(key), "auto");
        },
        { sync: true, immediate: false },
      ),
    );

    const renderSearchResult = (rs: ViewScope, item$: Readable<SearchResultItem>) => {
      const initial = item$.peek();
      const labelHighlight$ = derived(item$, (item) => ({ text: item.label, query: item.query }));
      const pathHighlight$ = derived(item$, (item) => (item.path ? { text: item.path, query: item.query } : null));
      const isActive$ = computed(() => {
        const cur = item$.get();
        if (props.activeStageId$.get() !== cur.stageId) return false;
        return cur.kind === "stage" || props.activeSceneName$.get() === cur.sceneName;
      });
      const iconClass = initial.kind === "scene" ? "i-lucide-bookmark" : "i-lucide-box";

      return rs.h(
        "button",
        {
          type: "button",
          className: "search-result-btn",
          attrs: {
            "data-kind": initial.kind,
            "data-active": derived(isActive$, String),
          },
          on: {
            click: () => {
              const cur = item$.peek();
              props.onSelectStage(cur.stageId, cur.sceneName);
            },
          },
        },
        el("span", { className: `search-result-icon st-icon ${iconClass}`, attrs: { "aria-hidden": "true" } }),
        rs.h(
          "span",
          { className: "search-result-body" },
          rs.h("span", { className: "search-result-label" }, rs.h(HighlightedText(labelHighlight$))),
          rs.h(
            when(pathHighlight$, (ws, p$) =>
              ws.h("span", { className: "search-result-path" }, ws.h(HighlightedText(p$))),
            ),
          ),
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
                  "data-active": derived(props.shellThemeMode$, (mode) => String(mode === item.mode)),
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
    const settingsOpenStr$ = derived(settingsOpen$, String);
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

    const filterInput = s.h("input", {
      type: "search",
      className: "filter-input",
      placeholder: "Filter stages...",
      attrs: { "aria-label": "Filter stages" },
      on: {
        keydown: (e) => {
          if (e.key === "Escape" && props.filterQuery$.peek()) {
            e.preventDefault();
            props.filterQuery$.set("");
          }
        },
      },
      setup: (node, owner) => owner.use(bindValue(node, props.filterQuery$)),
    });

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
        filterInput,
        s.h(
          when(hasFilterText$, (ws) =>
            ws.h(
              "button",
              {
                type: "button",
                className: "search-clear",
                attrs: { "aria-label": "Clear filter", title: "Clear filter" },
                on: {
                  click: () => {
                    props.filterQuery$.set("");
                    filterInput.focus();
                  },
                },
              },
              el("span", { className: "st-icon i-lucide-x", attrs: { "aria-hidden": "true" } }),
            ),
          ),
        ),
      ),
      s.h(
        "nav",
        { className: "tree" },
        s.h("div", { className: "tree-list", hidden: isFiltering$ }, tree.el),
        s.h(
          match(searchPanelMode$, (ms, mode) => {
            if (mode === "results") {
              return ms.h(
                "div",
                { className: "search-results" },
                ms.h(each(searchResults$, (item) => item.key, renderSearchResult)),
              );
            }
            if (mode === "empty") {
              return el("p", { className: "tree-empty" }, "No matching stages");
            }
            return null;
          }),
        ),
      ),
      footerEl,
    );
  });
}
