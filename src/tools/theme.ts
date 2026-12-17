import { el, match } from "@embra/dom";
import { computed } from "@embra/reactivity";
import { defineTool, type SetupResult, type StageTool, type ToolCanvasContext } from "@embra/stage";

export type ThemeValue = "light" | "dark";

export interface ThemeItem<T extends string = string> {
  readonly id: T;
  readonly label?: string;
  readonly load?: () => Promise<unknown>;
  readonly attrs?: Readonly<Record<string, string>>;
  readonly className?: string;
  readonly colorScheme?: "light" | "dark" | null;
  readonly apply?: (ctx: ToolCanvasContext) => SetupResult;
}

export type ThemeInput<T extends string = string> = T | ThemeItem<T>;

export type ThemeIdOf<TInput> = TInput extends string ? TInput : TInput extends ThemeItem<infer TId> ? TId : never;

export interface ThemeToolOptions<T extends string = ThemeValue> {
  readonly id?: string;
  readonly initial?: T;
  readonly label?: string;
  readonly priority?: number;
  readonly attr?: string | null;
  readonly classPrefix?: string;
  readonly colorScheme?: boolean;
  readonly apply?: (value: T, ctx: ToolCanvasContext) => SetupResult;
}

interface NormalizedThemeItem {
  readonly id: string;
  readonly label: string;
  readonly load?: () => Promise<unknown>;
  readonly attrs?: Readonly<Record<string, string>>;
  readonly className?: string;
  readonly colorScheme?: "light" | "dark" | null;
  readonly apply?: (ctx: ToolCanvasContext) => SetupResult;
}

const DEFAULT_THEMES: readonly ThemeItem<ThemeValue>[] = [
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

export function themeTool(options?: ThemeToolOptions<ThemeValue>): StageTool<ThemeValue>;
export function themeTool<const TItems extends readonly ThemeInput[]>(
  themes: TItems,
  options?: ThemeToolOptions<ThemeIdOf<TItems[number]>>,
): StageTool<ThemeIdOf<TItems[number]>>;
export function themeTool(
  themesOrOptions?: readonly ThemeInput[] | ThemeToolOptions<any>,
  maybeOptions?: ThemeToolOptions<any>,
): StageTool<any> {
  const isList = Array.isArray(themesOrOptions);
  const rawItems: readonly ThemeInput[] = isList ? themesOrOptions : DEFAULT_THEMES;
  const options: ThemeToolOptions<string> | undefined = isList
    ? maybeOptions
    : (themesOrOptions as ThemeToolOptions<string> | undefined);

  const normalized: NormalizedThemeItem[] = rawItems.map((entry) =>
    typeof entry === "string"
      ? { id: entry, label: entry }
      : {
          ...entry,
          label: entry.label ?? entry.id,
        },
  );

  const id = options?.id ?? "theme";
  const initial = options?.initial ?? normalized[0].id;
  const ariaLabel = options?.label ?? "Theme";
  const attr = options?.attr === undefined ? "data-theme" : options.attr;
  const classPrefix = options?.classPrefix;
  const syncColorScheme = options?.colorScheme ?? true;
  const byId = new Map<string, NormalizedThemeItem>();
  for (const item of normalized) {
    byId.set(item.id, item);
  }
  const hasLoad = normalized.some((item) => item.load !== undefined);

  return defineTool<string>({
    id,
    label: ariaLabel,
    ...(options?.priority !== undefined ? { priority: options.priority } : {}),
    initial,
    ...(hasLoad
      ? {
          reload: (from: string, to: string) => {
            const prev = byId.get(from);
            const next = byId.get(to);
            return prev?.load !== undefined && prev.load !== next?.load;
          },
        }
      : {}),
    parse: (raw) => {
      if (typeof raw === "string" && byId.has(raw)) {
        return { ok: true, value: raw };
      }
      return { ok: false };
    },
    apply: async (value, ctx) => {
      const item = byId.get(value);
      if (!item) return;
      const html = ctx.document.documentElement;
      if (attr !== null) {
        html.setAttribute(attr, value);
      }
      const prevAttrs: Array<[string, string | null]> = [];
      if (item.attrs) {
        for (const [k, v] of Object.entries(item.attrs)) {
          prevAttrs.push([k, html.getAttribute(k)]);
          html.setAttribute(k, v);
        }
      }
      const addedClasses: string[] = [];
      if (classPrefix !== undefined) {
        addedClasses.push(`${classPrefix}${value}`);
      }
      if (item.className) {
        const trimmed = item.className.trim();
        if (trimmed) {
          addedClasses.push(...trimmed.split(/\s+/));
        }
      }
      for (const cls of addedClasses) {
        html.classList.add(cls);
      }
      const resolvedScheme =
        item.colorScheme !== undefined
          ? item.colorScheme
          : syncColorScheme && (value === "light" || value === "dark")
            ? value
            : null;
      const prevColorScheme = html.style.colorScheme;
      if (resolvedScheme !== null) {
        html.style.colorScheme = resolvedScheme;
      }
      if (item.load) {
        await item.load();
      }
      const itemCleanup = await item.apply?.(ctx);
      const userCleanup = await options?.apply?.(value, ctx);
      return () => {
        userCleanup?.();
        itemCleanup?.();
        if (resolvedScheme !== null) {
          html.style.colorScheme = prevColorScheme;
        }
        for (const cls of addedClasses) {
          html.classList.remove(cls);
        }
        for (let i = prevAttrs.length - 1; i >= 0; i--) {
          const [k, prev] = prevAttrs[i];
          if (prev === null) {
            html.removeAttribute(k);
          } else {
            html.setAttribute(k, prev);
          }
        }
        if (attr !== null && html.getAttribute(attr) === value) {
          html.removeAttribute(attr);
        }
      };
    },
    render: (ctx) => {
      if (normalized.length === 2 && normalized[0].id === "light" && normalized[1].id === "dark") {
        const pressed$ = computed(() => ctx.value$.get() === "dark");
        const title$ = computed(() => `${ariaLabel}: ${ctx.value$.get()}`);
        return ctx.ui.toggle({
          pressed$,
          icon: match(ctx.value$, (_ms, val) =>
            el("span", {
              className: val === "dark" ? "st-icon i-lucide-moon" : "st-icon i-lucide-sun",
              attrs: { "aria-hidden": "true" },
            }),
          ),
          ariaLabel,
          title: title$,
          onToggle: () => ctx.set(ctx.value$.get() === "light" ? "dark" : "light"),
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
