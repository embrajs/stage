export type ToolbarSlotName = "start" | "center" | "end";

export interface ToolbarLayoutItem {
  readonly index: number;
  readonly slot: ToolbarSlotName;
  readonly group: number;
  readonly priority: number;
  readonly normalWidth: number;
  readonly compactWidth: number;
}

export interface ToolbarLayoutInput {
  readonly availableWidth: number;
  readonly items: readonly ToolbarLayoutItem[];
  readonly coreFullWidth: number;
  readonly coreCompactWidth: number;
  readonly overflowButtonWidth: number;
  readonly itemGap: number;
  readonly slotGap: number;
  readonly sepWidth: number;
}

export interface ToolbarLayoutResult {
  readonly compact: boolean;
  readonly overflowed: ReadonlySet<number>;
}

const EMPTY_SET: ReadonlySet<number> = new Set();

const SLOT_KEEP_RANK: Record<ToolbarSlotName, number> = {
  center: 0,
  start: 1,
  end: 2,
};

function compareKeepOrder(a: ToolbarLayoutItem, b: ToolbarLayoutItem): number {
  if (a.priority !== b.priority) {
    return b.priority - a.priority;
  }
  const slotDiff = SLOT_KEEP_RANK[a.slot] - SLOT_KEEP_RANK[b.slot];
  if (slotDiff !== 0) {
    return slotDiff;
  }
  return a.index - b.index;
}

function measureSlotItemsWidth(
  items: readonly ToolbarLayoutItem[],
  slot: ToolbarSlotName,
  visibleSet: ReadonlySet<number>,
  useCompact: boolean,
  itemGap: number,
  sepWidth: number,
): number {
  let width = 0;
  let visibleGroups = 0;
  let activeGroup = -1;
  let groupCount = 0;

  for (const item of items) {
    if (item.slot !== slot || !visibleSet.has(item.index)) continue;
    const itemWidth = useCompact ? item.compactWidth : item.normalWidth;
    if (item.group !== activeGroup) {
      activeGroup = item.group;
      visibleGroups += 1;
      groupCount = 1;
      width += itemWidth;
    } else {
      groupCount += 1;
      width += itemGap + itemWidth;
    }
  }

  if (visibleGroups > 1) {
    width += (visibleGroups - 1) * (sepWidth + itemGap * 2);
  }
  return groupCount > 0 ? width : 0;
}

function measureInlineTotal(
  items: readonly ToolbarLayoutItem[],
  visibleSet: ReadonlySet<number>,
  useCompact: boolean,
  coreWidth: number,
  hasOverflowBtn: boolean,
  input: ToolbarLayoutInput,
): number {
  const { itemGap, slotGap, sepWidth, overflowButtonWidth } = input;
  const startWidth = measureSlotItemsWidth(items, "start", visibleSet, useCompact, itemGap, sepWidth);
  const centerWidth = measureSlotItemsWidth(items, "center", visibleSet, useCompact, itemGap, sepWidth);
  const endUserWidth = measureSlotItemsWidth(items, "end", visibleSet, useCompact, itemGap, sepWidth);

  let endWidth = coreWidth;
  if (endUserWidth > 0 || hasOverflowBtn) {
    endWidth += sepWidth + itemGap * 2;
  }
  if (endUserWidth > 0) {
    endWidth += endUserWidth;
  }
  if (hasOverflowBtn) {
    endWidth += overflowButtonWidth + (endUserWidth > 0 ? itemGap : 0);
  }

  return startWidth + centerWidth + endWidth + slotGap * 2;
}

export function computeToolbarLayout(input: ToolbarLayoutInput): ToolbarLayoutResult {
  const { availableWidth, items, coreFullWidth, coreCompactWidth } = input;
  if (availableWidth <= 0) {
    return { compact: false, overflowed: EMPTY_SET };
  }

  const allVisible = new Set<number>();
  for (const item of items) {
    allVisible.add(item.index);
  }

  if (measureInlineTotal(items, allVisible, false, coreFullWidth, false, input) <= availableWidth) {
    return { compact: false, overflowed: EMPTY_SET };
  }

  if (measureInlineTotal(items, allVisible, true, coreCompactWidth, false, input) <= availableWidth) {
    return { compact: true, overflowed: EMPTY_SET };
  }

  const kept = new Set<number>();
  const sorted = [...items].sort(compareKeepOrder);
  for (const item of sorted) {
    kept.add(item.index);
    const hasOverflow = kept.size < items.length;
    if (measureInlineTotal(items, kept, true, coreCompactWidth, hasOverflow, input) > availableWidth) {
      kept.delete(item.index);
    }
  }

  const overflowed = new Set<number>();
  for (const item of items) {
    if (!kept.has(item.index)) {
      overflowed.add(item.index);
    }
  }

  return { compact: true, overflowed };
}
