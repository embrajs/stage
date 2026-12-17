import { defineTool, type SetupResult, type StageIcon, type StageTool, type ToolCanvasContext } from "@embra/stage";

export type LocaleOption<T extends string = string> =
  | T
  | { readonly value: T; readonly label: string; readonly icon?: StageIcon | null };

export interface LocaleToolOptions<T extends string = string> {
  readonly id?: string;
  readonly options: readonly LocaleOption<T>[];
  readonly initial?: T;
  readonly label?: string;
  readonly icon?: StageIcon | null;
  readonly priority?: number;
  readonly setLangAttr?: boolean;
  readonly apply?: (locale: T, ctx: ToolCanvasContext) => SetupResult;
}

export function localeTool<T extends string = string>(options: LocaleToolOptions<T>): StageTool<T> {
  const id = options.id ?? "locale";
  const ariaLabel = options.label ?? "Locale";
  const setLangAttr = options.setLangAttr ?? true;
  const normalized = options.options.map((opt) =>
    typeof opt === "string"
      ? { value: opt, label: opt }
      : { value: opt.value, label: opt.label, ...(opt.icon !== undefined ? { icon: opt.icon } : {}) },
  );
  const initial = options.initial ?? normalized[0].value;
  const validSet = new Set<string>(normalized.map((opt) => opt.value));

  return defineTool<T>({
    id,
    label: ariaLabel,
    ...(options.priority !== undefined ? { priority: options.priority } : {}),
    initial,
    parse: (raw) => {
      if (typeof raw === "string" && validSet.has(raw)) {
        return { ok: true, value: raw as T };
      }
      return { ok: false };
    },
    apply: async (locale, ctx) => {
      const html = ctx.document.documentElement;
      if (setLangAttr) {
        html.setAttribute("lang", locale);
      }
      const userCleanup = await options.apply?.(locale, ctx);
      return () => {
        userCleanup?.();
        if (setLangAttr && html.getAttribute("lang") === locale) {
          html.removeAttribute("lang");
        }
      };
    },
    render: (ctx) =>
      ctx.ui.select({
        value$: ctx.value$,
        heading: ariaLabel,
        icon: options.icon === undefined ? "globe" : options.icon,
        options: normalized,
        ariaLabel,
        title: ariaLabel,
        onChange: ctx.set,
      }),
  });
}
