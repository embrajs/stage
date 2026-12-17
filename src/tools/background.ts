import { el } from "@embra/dom";
import { computed } from "@embra/reactivity";
import { defineTool, type StageTool } from "@embra/stage";

export type BackgroundPresetId = "default" | "light" | "dark" | "grid";

export interface BackgroundItem<T extends string = string> {
  readonly id: T;
  readonly label?: string;
  readonly value?: string | null;
  readonly grid?: boolean;
  readonly gridSize?: number;
}

export interface BackgroundToolOptions<T extends string = string> {
  readonly id?: string;
  readonly initial?: T;
  readonly label?: string;
  readonly priority?: number;
}

interface NormalizedBackgroundItem {
  readonly id: string;
  readonly label: string;
  readonly value?: string | null;
  readonly grid?: boolean;
  readonly gridSize?: number;
}

const DEFAULT_BACKGROUNDS: readonly BackgroundItem<BackgroundPresetId>[] = [
  { id: "default", label: "Default" },
  { id: "light", label: "Light", value: "#ffffff" },
  { id: "dark", label: "Dark", value: "#161616" },
  { id: "grid", label: "Grid", grid: true },
];

export function backgroundTool(options?: BackgroundToolOptions<BackgroundPresetId>): StageTool<BackgroundPresetId>;
export function backgroundTool<const TItems extends readonly BackgroundItem[]>(
  items: TItems,
  options?: BackgroundToolOptions<TItems[number]["id"]>,
): StageTool<TItems[number]["id"]>;
export function backgroundTool(
  itemsOrOptions?: readonly BackgroundItem[] | BackgroundToolOptions<any>,
  maybeOptions?: BackgroundToolOptions<any>,
): StageTool<any> {
  const isList = Array.isArray(itemsOrOptions);
  const rawItems: readonly BackgroundItem[] = isList ? itemsOrOptions : DEFAULT_BACKGROUNDS;
  const options: BackgroundToolOptions<string> | undefined = isList
    ? maybeOptions
    : (itemsOrOptions as BackgroundToolOptions<string> | undefined);

  const normalized: NormalizedBackgroundItem[] = rawItems.map((entry) => ({
    ...entry,
    label: entry.label ?? entry.id,
  }));

  const id = options?.id ?? "bg";
  const initial = options?.initial ?? normalized[0].id;
  const ariaLabel = options?.label ?? "Background";
  const byId = new Map<string, NormalizedBackgroundItem>();
  for (const item of normalized) {
    byId.set(item.id, item);
  }

  const isGridToggle =
    normalized.length === 2 && !normalized[0].grid && !normalized[0].value && normalized[1].grid === true;

  return defineTool<string>({
    id,
    label: ariaLabel,
    ...(options?.priority !== undefined ? { priority: options.priority } : {}),
    initial,
    parse: (raw) => {
      if (typeof raw === "string" && byId.has(raw)) {
        return { ok: true, value: raw };
      }
      return { ok: false };
    },
    apply: (value, ctx) => {
      const item = byId.get(value);
      const body = ctx.document.body;
      if (!item || !body || (!item.grid && !item.value)) return;

      const prevBackground = body.style.background;
      const prevColor = body.style.backgroundColor;
      const prevImage = body.style.backgroundImage;
      const prevSize = body.style.backgroundSize;
      const prevPosition = body.style.backgroundPosition;

      if (item.grid) {
        const size = item.gridSize ?? 16;
        const half = size / 2;
        const tint = item.value ? "rgba(128, 128, 128, 0.16)" : "rgba(0, 0, 0, 0.06)";
        body.style.backgroundColor = item.value ?? "#ffffff";
        body.style.backgroundImage =
          `linear-gradient(45deg, ${tint} 25%, transparent 25%), ` +
          `linear-gradient(-45deg, ${tint} 25%, transparent 25%), ` +
          `linear-gradient(45deg, transparent 75%, ${tint} 75%), ` +
          `linear-gradient(-45deg, transparent 75%, ${tint} 75%)`;
        body.style.backgroundSize = `${size}px ${size}px`;
        body.style.backgroundPosition = `0 0, 0 ${half}px, ${half}px -${half}px, -${half}px 0`;
      } else {
        body.style.background = item.value as string;
      }

      return () => {
        body.style.background = prevBackground;
        body.style.backgroundColor = prevColor;
        body.style.backgroundImage = prevImage;
        body.style.backgroundSize = prevSize;
        body.style.backgroundPosition = prevPosition;
      };
    },
    render: (ctx) => {
      if (isGridToggle) {
        const [offItem, onItem] = normalized;
        const pressed$ = computed(() => ctx.value$.get() === onItem.id);
        const title$ = computed(() => `${ariaLabel}: ${pressed$.get() ? onItem.label : offItem.label}`);
        return ctx.ui.toggle({
          pressed$,
          icon: el("span", { className: "st-icon i-lucide-grid-2x2", attrs: { "aria-hidden": "true" } }),
          ariaLabel,
          title: title$,
          onToggle: () => ctx.set(pressed$.get() ? offItem.id : onItem.id),
        });
      }
      return ctx.ui.select({
        value$: ctx.value$,
        options: normalized.map((item) => ({ value: item.id, label: item.label })),
        ariaLabel,
        title: ariaLabel,
        onChange: ctx.set,
      });
    },
  });
}
