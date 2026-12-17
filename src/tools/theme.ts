import { el, match } from "@embra/dom";
import { computed } from "@embra/reactivity";
import { defineTool, type SetupResult, type StageTool, type ToolCanvasContext } from "@embra/stage";

export type ThemeValue = "light" | "dark";

export interface ThemeToolOptions<T extends string = ThemeValue> {
  readonly id?: string;
  readonly options?: readonly T[];
  readonly initial?: T;
  readonly label?: string;
  readonly priority?: number;
  readonly attr?: string | null;
  readonly classPrefix?: string;
  readonly apply?: (value: T, ctx: ToolCanvasContext) => SetupResult;
}

const DEFAULT_THEMES: readonly ThemeValue[] = ["light", "dark"];

export function themeTool<T extends string = ThemeValue>(options?: ThemeToolOptions<T>): StageTool<T> {
  const id = options?.id ?? "theme";
  const values = (options?.options ?? DEFAULT_THEMES) as readonly T[];
  const initial = options?.initial ?? values[0];
  const ariaLabel = options?.label ?? "Canvas theme";
  const attr = options?.attr === undefined ? "data-theme" : options.attr;
  const classPrefix = options?.classPrefix;
  const validSet = new Set<string>(values);

  return defineTool<T>({
    id,
    label: ariaLabel,
    ...(options?.priority !== undefined ? { priority: options.priority } : {}),
    initial,
    parse: (raw) => {
      if (typeof raw === "string" && validSet.has(raw)) {
        return { ok: true, value: raw as T };
      }
      return { ok: false };
    },
    apply: async (value, ctx) => {
      const html = ctx.document.documentElement;
      if (attr !== null) {
        html.setAttribute(attr, value);
      }
      const clsName = classPrefix !== undefined ? `${classPrefix}${value}` : null;
      if (clsName) {
        html.classList.add(clsName);
      }
      const userCleanup = await options?.apply?.(value, ctx);
      return () => {
        userCleanup?.();
        if (attr !== null && html.getAttribute(attr) === value) {
          html.removeAttribute(attr);
        }
        if (clsName) {
          html.classList.remove(clsName);
        }
      };
    },
    render: (ctx) => {
      if (values.length === 2) {
        const [first, second] = values;
        const isLightDark = first === "light" && second === "dark";
        const pressed$ = computed(() => ctx.value$.get() === second);
        const title$ = computed(() => `${ariaLabel}: ${ctx.value$.get()}`);
        return ctx.ui.toggle({
          pressed$,
          ...(isLightDark
            ? {
                icon: match(ctx.value$, (_ms, val) =>
                  el("span", {
                    className: val === "dark" ? "st-icon i-lucide-moon" : "st-icon i-lucide-sun",
                    attrs: { "aria-hidden": "true" },
                  }),
                ),
              }
            : { label: ctx.value$ }),
          ariaLabel,
          title: title$,
          onToggle: () => ctx.set(ctx.value$.get() === first ? second : first),
        });
      }
      return ctx.ui.select({
        value$: ctx.value$,
        options: values.map((v) => ({ value: v, label: v })),
        ariaLabel,
        title: ariaLabel,
        onChange: ctx.set,
      });
    },
  });
}
