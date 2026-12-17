import type { Disposer } from "@embra/disposable";
import { listen } from "@embra/dom";
import { computed } from "@embra/reactivity";
import { defineTool, type SetupResult, type StageIcon, type StageTool, type ToolCanvasContext } from "@embra/stage";

export type ThemeValue = "light" | "dark";

export interface ThemeItem<T extends string = string> {
  readonly id: T;
  readonly label?: string;
  readonly icon?: StageIcon | null;
  readonly load?: () => Promise<unknown>;
  readonly attrs?: Readonly<Record<string, string>>;
  readonly className?: string;
  readonly colorScheme?: "light" | "dark" | null;
  readonly apply?: (ctx: ToolCanvasContext) => SetupResult;
}

export interface ThemeAutoItem<T extends string = string, TTarget extends string = string> {
  readonly id: T;
  readonly label?: string;
  readonly icon?: StageIcon | null;
  readonly light: TTarget;
  readonly dark: TTarget;
}

export type ThemeInput<T extends string = string> = T | ThemeItem<T> | ThemeAutoItem<T>;

export type ThemeIdOf<TInput> = TInput extends string
  ? TInput
  : TInput extends { readonly id: infer TId extends string }
    ? TId
    : never;

export interface ThemeToolOptions<T extends string = ThemeValue> {
  readonly id?: string;
  readonly initial?: T;
  readonly label?: string;
  readonly icon?: StageIcon | null;
  readonly priority?: number;
  readonly attr?: string | null;
  readonly classPrefix?: string;
  readonly colorScheme?: boolean;
  readonly auto?: boolean;
  readonly apply?: (value: T, ctx: ToolCanvasContext) => SetupResult;
}

interface NormalizedConcreteTheme {
  readonly kind: "theme";
  readonly id: string;
  readonly label: string;
  readonly icon?: StageIcon | null;
  readonly load?: () => Promise<unknown>;
  readonly attrs?: Readonly<Record<string, string>>;
  readonly className?: string;
  readonly colorScheme?: "light" | "dark" | null;
  readonly apply?: (ctx: ToolCanvasContext) => SetupResult;
}

interface NormalizedAutoTheme {
  readonly kind: "auto";
  readonly id: string;
  readonly label: string;
  readonly icon?: StageIcon | null;
  readonly light: string;
  readonly dark: string;
}

type NormalizedThemeEntry = NormalizedConcreteTheme | NormalizedAutoTheme;

const DEFAULT_THEMES: readonly ThemeItem<ThemeValue>[] = [
  { id: "light", label: "Light", icon: "sun" },
  { id: "dark", label: "Dark", icon: "moon" },
];

const DEFAULT_THEMES_WITH_AUTO: readonly (ThemeAutoItem<"auto", ThemeValue> | ThemeItem<ThemeValue>)[] = [
  { id: "auto", label: "Auto", icon: "eclipse", light: "light", dark: "dark" },
  ...DEFAULT_THEMES,
];

function normalizeThemeEntry(entry: ThemeInput): NormalizedThemeEntry {
  if (typeof entry === "string") {
    return { kind: "theme", id: entry, label: entry };
  }
  if ("light" in entry && "dark" in entry) {
    return {
      kind: "auto",
      id: entry.id,
      label: entry.label ?? entry.id,
      ...(entry.icon !== undefined ? { icon: entry.icon } : {}),
      light: entry.light,
      dark: entry.dark,
    };
  }
  return {
    kind: "theme",
    ...entry,
    label: entry.label ?? entry.id,
  };
}

export function themeTool(
  options: ThemeToolOptions<ThemeValue | "auto"> & { readonly auto: true },
): StageTool<ThemeValue | "auto">;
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
  const options: ThemeToolOptions<any> | undefined = isList
    ? maybeOptions
    : (themesOrOptions as ThemeToolOptions<any> | undefined);
  const rawItems: readonly ThemeInput[] = isList
    ? themesOrOptions
    : options?.auto
      ? DEFAULT_THEMES_WITH_AUTO
      : DEFAULT_THEMES;

  const normalized: NormalizedThemeEntry[] = rawItems.map(normalizeThemeEntry);

  const id = options?.id ?? "theme";
  const initial = options?.initial ?? normalized[0].id;
  const ariaLabel = options?.label ?? "Theme";
  const attr = options?.attr === undefined ? "data-theme" : options.attr;
  const classPrefix = options?.classPrefix;
  const syncColorScheme = options?.colorScheme ?? true;
  const byId = new Map<string, NormalizedThemeEntry>();
  for (const item of normalized) {
    byId.set(item.id, item);
  }

  const getConcrete = (targetId: string): NormalizedConcreteTheme | undefined => {
    const entry = byId.get(targetId);
    return entry?.kind === "theme" ? entry : undefined;
  };

  const resolveConcrete = (entryId: string, prefersDark: boolean): NormalizedConcreteTheme | undefined => {
    const entry = byId.get(entryId);
    if (!entry) return undefined;
    if (entry.kind === "theme") return entry;
    return getConcrete(prefersDark ? entry.dark : entry.light);
  };

  const applyConcrete = async (item: NormalizedConcreteTheme, ctx: ToolCanvasContext): Promise<Disposer> => {
    const html = ctx.document.documentElement;
    if (attr !== null) {
      html.setAttribute(attr, item.id);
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
      addedClasses.push(`${classPrefix}${item.id}`);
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
        : syncColorScheme && (item.id === "light" || item.id === "dark")
          ? item.id
          : null;
    const prevColorScheme = html.style.colorScheme;
    if (resolvedScheme !== null) {
      html.style.colorScheme = resolvedScheme;
    }
    if (item.load) {
      await item.load();
    }
    const itemCleanup = await item.apply?.(ctx);
    const userCleanup = await options?.apply?.(item.id, ctx);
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
      if (attr !== null && html.getAttribute(attr) === item.id) {
        html.removeAttribute(attr);
      }
    };
  };

  const hasLoad = normalized.some((item) => item.kind === "theme" && item.load !== undefined);

  return defineTool<string>({
    id,
    label: ariaLabel,
    ...(options?.priority !== undefined ? { priority: options.priority } : {}),
    initial,
    ...(hasLoad
      ? {
          reload: (from: string, to: string) => {
            const prefersDark = Boolean(globalThis.window?.matchMedia?.("(prefers-color-scheme: dark)").matches);
            const prev = resolveConcrete(from, prefersDark);
            const next = resolveConcrete(to, prefersDark);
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
      const entry = byId.get(value);
      if (!entry) return;
      if (entry.kind === "theme") {
        return applyConcrete(entry, ctx);
      }

      const mql = ctx.window.matchMedia?.("(prefers-color-scheme: dark)");
      let activeTarget = getConcrete(mql?.matches ? entry.dark : entry.light);
      let activeDispose: Disposer | undefined = activeTarget ? await applyConcrete(activeTarget, ctx) : undefined;
      let disposed = false;
      let seq = 0;

      const onMediaChange = (e: MediaQueryListEvent): void => {
        const nextTarget = getConcrete(e.matches ? entry.dark : entry.light);
        if (nextTarget === activeTarget) return;
        activeDispose?.();
        activeDispose = undefined;
        activeTarget = nextTarget;
        if (!nextTarget) return;
        const runSeq = ++seq;
        void applyConcrete(nextTarget, ctx).then((cleanup) => {
          if (disposed || runSeq !== seq) {
            cleanup();
          } else {
            activeDispose = cleanup;
          }
        });
      };

      const unlisten = mql ? listen(mql, "change", onMediaChange) : undefined;
      return () => {
        disposed = true;
        seq += 1;
        unlisten?.();
        activeDispose?.();
        activeDispose = undefined;
      };
    },
    render: (ctx) => {
      if (normalized.length === 2 && normalized[0].id === "light" && normalized[1].id === "dark") {
        const [lightItem, darkItem] = normalized;
        const lightIcon = lightItem.icon === undefined ? "sun" : lightItem.icon;
        const darkIcon = darkItem.icon === undefined ? "moon" : darkItem.icon;
        const pressed$ = computed(() => ctx.value$.get() === "dark");
        const title$ = computed(() => `${ariaLabel}: ${ctx.value$.get()}`);
        const useIcons = lightIcon !== null && darkIcon !== null;
        return ctx.ui.toggle({
          pressed$,
          ...(useIcons
            ? { icon: computed<StageIcon>(() => (ctx.value$.get() === "dark" ? darkIcon : lightIcon)) }
            : { label: computed(() => (ctx.value$.get() === "dark" ? darkItem.label : lightItem.label)) }),
          ariaLabel,
          title: title$,
          onToggle: () => ctx.set(ctx.value$.get() === "light" ? "dark" : "light"),
        });
      }
      const triggerIcon = options?.icon === undefined ? "eclipse" : options.icon;
      return ctx.ui.select({
        value$: ctx.value$,
        heading: ariaLabel,
        icon: triggerIcon,
        options: normalized.map((item) => ({
          value: item.id,
          label: item.label,
          ...(item.icon !== undefined ? { icon: item.icon } : {}),
        })),
        ariaLabel,
        title: ariaLabel,
        onChange: ctx.set,
      });
    },
  });
}
