import { cls, el, isView, listen, match, trackSize, type View, view } from "@embra/dom";
import { computed, flush, type Readable, writable } from "@embra/reactivity";
import { normalizeSlotGroups } from "../globals";
import type { StageStatus, StageTool, ToolbarConfig, ToolbarSlotEntry, ToolShellContext } from "../types";
import { computeToolbarLayout, type ToolbarLayoutItem, type ToolbarSlotName } from "./toolbar-layout";

export interface ToolbarProps {
  readonly toolbar?: ToolbarConfig;
  readonly getToolContext: (tool: StageTool<any>, compact$?: Readable<boolean>) => ToolShellContext<any>;
  readonly status$: Readable<StageStatus>;
  readonly inspectorOpen$: Readable<boolean>;
  readonly copied$: Readable<boolean>;
  readonly canvasUrl$: Readable<string>;
  readonly onToggleMount: () => void;
  readonly onCopy: () => void;
  readonly onToggleInspector: () => void;
}

interface ToolItemRecord {
  readonly index: number;
  readonly slot: ToolbarSlotName;
  readonly group: number;
  readonly priority: number;
  readonly el: HTMLDivElement;
  readonly groupEl: HTMLDivElement;
  readonly popoverRowEl: HTMLDivElement;
  readonly popoverControlEl: HTMLDivElement;
  normalWidth: number;
  compactWidth: number;
}

interface SlotGroupRecord {
  readonly groupEl: HTMLDivElement;
  readonly sepEl: HTMLSpanElement | null;
  readonly items: ToolItemRecord[];
}

const ITEM_GAP = 4;
const SLOT_GAP = 8;
const SEP_WIDTH = 9;
const OVERFLOW_BTN_WIDTH = 28;

function closePopover(popoverEl: HTMLElement): void {
  if (typeof popoverEl.hidePopover === "function") {
    try {
      popoverEl.hidePopover();
    } catch {
      // Ignore if already closed
    }
  } else {
    popoverEl.removeAttribute("data-open");
  }
}

export function Toolbar(props: ToolbarProps): View<HTMLElement> {
  return view((s) => {
    const compact$ = s.use(writable(false));
    const overflowCount$ = s.use(writable(0));
    const overflowOpen$ = s.use(writable(false));
    const mounted$ = computed(() => props.status$.get().mounted);

    const statusTone$ = computed(() => {
      const st = props.status$.get();
      const hasLeaks = st.leakTracking === "active" && st.leakCount !== null && st.leakCount > 0;
      if (st.errors.length > 0 || hasLeaks) return "fail";
      if (!st.mounted && st.leakTracking === "active" && st.leakCount === 0) return "pass";
      return "neutral";
    });

    const statusLabel$ = computed(() => {
      const st = props.status$.get();
      if (st.errors.length > 0) return `${st.errors.length} err`;
      if (st.leakTracking === "active") {
        if (st.mounted) return "tracking";
        if (st.leakCount !== null) return st.leakCount === 0 ? "0 leaks" : `${st.leakCount} leaks`;
      }
      if (st.leakTracking === "not-applicable") return "no tracker";
      if (st.leakTracking === "inactive") return "inactive";
      return "ready";
    });

    const copyLabel$ = computed(() => (props.copied$.get() ? "Copied" : "Copy for Agent"));

    const records: ToolItemRecord[] = [];
    const slotGroupMap: Record<ToolbarSlotName, SlotGroupRecord[]> = {
      start: [],
      center: [],
      end: [],
    };
    const popoverRows: HTMLDivElement[] = [];

    const buildSlot = (slotName: ToolbarSlotName, entries: readonly ToolbarSlotEntry[] | undefined): Node[] => {
      const groups = normalizeSlotGroups(entries);
      const slotNodes: Node[] = [];
      let groupIndex = 0;

      for (const group of groups) {
        const groupItems: ToolItemRecord[] = [];
        const groupEl = el("div", { className: "toolbar-group" });

        for (const tool of group) {
          const rendered = tool.render(props.getToolContext(tool, compact$));
          if (!rendered) continue;
          const itemEl = s.h(
            "div",
            { className: "toolbar-item", attrs: { "data-tool-id": tool.id } },
            isView(rendered) ? s.h(rendered) : rendered,
          );
          const popoverControlEl = el("div", { className: "overflow-control" });
          const popoverRowEl = el(
            "div",
            { className: "overflow-row", hidden: true },
            el("span", { className: "overflow-label" }, tool.label ?? tool.id),
            popoverControlEl,
          );
          const rec: ToolItemRecord = {
            index: records.length,
            slot: slotName,
            group: groupIndex,
            priority: tool.priority ?? 0,
            el: itemEl,
            groupEl,
            popoverRowEl,
            popoverControlEl,
            normalWidth: 0,
            compactWidth: 0,
          };
          records.push(rec);
          groupItems.push(rec);
          groupEl.appendChild(itemEl);
          popoverRows.push(popoverRowEl);
        }

        if (groupItems.length === 0) continue;
        const sepEl = slotGroupMap[slotName].length > 0 ? el("span", { className: "toolbar-sep" }) : null;
        if (sepEl) slotNodes.push(sepEl);
        slotNodes.push(groupEl);
        slotGroupMap[slotName].push({ groupEl, sepEl, items: groupItems });
        groupIndex += 1;
      }

      return slotNodes;
    };

    const startNodes = buildSlot("start", props.toolbar?.start);
    const centerNodes = buildSlot("center", props.toolbar?.center);
    const endUserNodes = buildSlot("end", props.toolbar?.end);

    const overflowMenu = s.h(
      "div",
      {
        className: "toolbar-overflow-menu",
        attrs: { popover: "auto", role: "menu", "aria-label": "More tools" },
        setup: (node, owner) => {
          owner.use(
            listen(node, "toggle", (e) => {
              overflowOpen$.set((e as ToggleEvent).newState === "open");
            }),
          );
        },
      },
      ...popoverRows,
    );

    const overflowBtn = s.h(
      "button",
      {
        type: "button",
        className: "btn btn-icon",
        hidden: computed(() => overflowCount$.get() === 0),
        attrs: {
          "aria-label": "More tools",
          title: "More tools",
          "aria-haspopup": "menu",
          "aria-expanded": computed(() => (overflowOpen$.get() ? "true" : "false")),
          "data-active": computed(() => (overflowOpen$.get() ? "true" : "false")),
        },
        on: {
          click: () => {
            const rect = overflowBtn.getBoundingClientRect();
            const win = overflowBtn.ownerDocument.defaultView;
            const viewportW = win ? win.innerWidth : 1024;
            overflowMenu.style.top = `${Math.round(rect.bottom + 4)}px`;
            overflowMenu.style.right = `${Math.max(8, Math.round(viewportW - rect.right))}px`;
            if (typeof overflowMenu.togglePopover === "function") {
              overflowMenu.togglePopover();
            } else {
              const nextOpen = !overflowOpen$.peek();
              overflowMenu.toggleAttribute("data-open", nextOpen);
              overflowOpen$.set(nextOpen);
            }
          },
        },
      },
      el("span", { className: "st-icon i-lucide-ellipsis", attrs: { "aria-hidden": "true" } }),
    );

    const endCoreSep = el("span", {
      className: "toolbar-sep",
      hidden: endUserNodes.length === 0,
    });

    const coreEl = s.h(
      "div",
      { className: "toolbar-core" },
      s.h(
        "div",
        { className: "toolbar-group" },
        s.h(
          "div",
          { className: "status-pill" },
          s.h("span", { className: "status-dot", attrs: { "data-tone": statusTone$ } }),
          s.h("span", statusLabel$),
        ),
        s.h(
          "button",
          {
            type: "button",
            className: "btn btn-icon",
            attrs: {
              "aria-label": computed(() => (mounted$.get() ? "Unmount" : "Mount")),
              title: computed(() => (mounted$.get() ? "Unmount" : "Mount")),
            },
            on: { click: props.onToggleMount },
          },
          s.h(
            match(mounted$, (_ms, mounted) =>
              el("span", {
                className: mounted ? "st-icon i-lucide-power" : "st-icon i-lucide-play",
                attrs: { "aria-hidden": "true" },
              }),
            ),
          ),
        ),
      ),
      el("span", { className: "toolbar-sep" }),
      s.h(
        "div",
        { className: "toolbar-group" },
        s.h(
          "a",
          {
            className: "btn btn-icon",
            attrs: {
              href: props.canvasUrl$,
              target: "_blank",
              rel: "noopener",
              title: "Open isolated Canvas",
              "aria-label": "Open isolated Canvas",
            },
          },
          el("span", { className: "st-icon i-lucide-arrow-up-right", attrs: { "aria-hidden": "true" } }),
        ),
        s.h(
          "button",
          {
            type: "button",
            className: cls("btn", { "btn-icon": compact$ }),
            attrs: {
              title: copyLabel$,
              "aria-label": copyLabel$,
            },
            on: { click: props.onCopy },
          },
          s.h(
            match(props.copied$, (_ms, copied) =>
              el("span", {
                className: copied ? "st-icon i-lucide-check" : "st-icon i-lucide-copy",
                attrs: { "aria-hidden": "true" },
              }),
            ),
          ),
          s.h("span", { hidden: compact$ }, copyLabel$),
        ),
        s.h(
          "button",
          {
            type: "button",
            className: "btn btn-icon",
            attrs: {
              "aria-label": "Toggle inspector",
              title: "Toggle inspector",
              "data-active": computed(() => (props.inspectorOpen$.get() ? "true" : "false")),
            },
            on: { click: props.onToggleInspector },
          },
          el("span", { className: "st-icon i-lucide-panel-right", attrs: { "aria-hidden": "true" } }),
        ),
      ),
    );

    let coreFullWidth = 0;
    let coreCompactWidth = 0;
    let compactMeasured = false;

    const measureCurrentWidths = (asCompact: boolean): void => {
      const cw = Math.ceil(coreEl.getBoundingClientRect().width);
      if (cw > 0) {
        if (asCompact) {
          coreCompactWidth = cw;
        } else {
          coreFullWidth = cw;
        }
      }
      for (const rec of records) {
        if (rec.el.parentNode !== rec.groupEl) continue;
        const w = Math.ceil(rec.el.getBoundingClientRect().width);
        if (w <= 0) continue;
        if (asCompact) {
          rec.compactWidth = w;
        } else {
          rec.normalWidth = w;
        }
      }
    };

    const toLayoutItems = (): ToolbarLayoutItem[] =>
      records.map((rec) => ({
        index: rec.index,
        slot: rec.slot,
        group: rec.group,
        priority: rec.priority,
        normalWidth: rec.normalWidth,
        compactWidth: rec.compactWidth > 0 ? rec.compactWidth : rec.normalWidth,
      }));

    const recompute = (availableWidth: number): void => {
      if (availableWidth <= 0) return;

      measureCurrentWidths(compact$.peek());

      const buildInput = () => ({
        availableWidth,
        items: toLayoutItems(),
        coreFullWidth,
        coreCompactWidth: coreCompactWidth > 0 ? coreCompactWidth : coreFullWidth,
        overflowButtonWidth: OVERFLOW_BTN_WIDTH,
        itemGap: ITEM_GAP,
        slotGap: SLOT_GAP,
        sepWidth: SEP_WIDTH,
      });

      let result = computeToolbarLayout(buildInput());

      if (result.compact && !compactMeasured) {
        compact$.set(true);
        flush();
        measureCurrentWidths(true);
        compactMeasured = true;
        result = computeToolbarLayout(buildInput());
      }

      compact$.set(result.compact);
      overflowCount$.set(result.overflowed.size);

      for (const rec of records) {
        if (result.overflowed.has(rec.index)) {
          if (rec.el.parentNode !== rec.popoverControlEl) {
            rec.popoverControlEl.appendChild(rec.el);
          }
          rec.popoverRowEl.hidden = false;
        } else {
          rec.groupEl.appendChild(rec.el);
          rec.popoverRowEl.hidden = true;
        }
      }

      for (const slotName of ["start", "center", "end"] as const) {
        let visibleGroupCount = 0;
        for (const group of slotGroupMap[slotName]) {
          const hasVisibleItem = group.items.some((rec) => !result.overflowed.has(rec.index));
          group.groupEl.hidden = !hasVisibleItem;
          if (group.sepEl) {
            group.sepEl.hidden = !hasVisibleItem || visibleGroupCount === 0;
          }
          if (hasVisibleItem) {
            visibleGroupCount += 1;
          }
        }
      }

      const endHasVisibleUserGroup = slotGroupMap.end.some((g) => !g.groupEl.hidden);
      endCoreSep.hidden = !endHasVisibleUserGroup && result.overflowed.size === 0;

      if (result.overflowed.size === 0 && overflowOpen$.peek()) {
        closePopover(overflowMenu);
        overflowOpen$.set(false);
      }
    };

    return s.h(
      "header",
      {
        className: "toolbar",
        setup: (node, owner) => {
          if (typeof ResizeObserver !== "undefined") {
            owner.use(
              trackSize(node, (entry) => {
                recompute(Math.floor(entry.contentRect.width));
              }),
            );
          }
        },
      },
      s.h("div", { className: "toolbar-slot toolbar-slot-start" }, ...startNodes),
      s.h("div", { className: "toolbar-slot toolbar-slot-center" }, ...centerNodes),
      s.h("div", { className: "toolbar-slot toolbar-slot-end" }, ...endUserNodes, overflowBtn, endCoreSep, coreEl),
      overflowMenu,
    );
  });
}
