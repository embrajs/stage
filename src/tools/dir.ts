import { defineTool, type StageIcon, type StageTool } from "@embra/stage";

export type DirValue = "ltr" | "rtl";

export interface DirToolOptions {
  readonly id?: string;
  readonly initial?: DirValue;
  readonly label?: string;
  readonly icon?: StageIcon | null;
  readonly priority?: number;
}

const DIR_OPTIONS: readonly { readonly value: DirValue; readonly label: string }[] = [
  { value: "ltr", label: "LTR" },
  { value: "rtl", label: "RTL" },
];

export function dirTool(options?: DirToolOptions): StageTool<DirValue> {
  const id = options?.id ?? "dir";
  const initial: DirValue = options?.initial ?? "ltr";
  const ariaLabel = options?.label ?? "Direction";

  return defineTool<DirValue>({
    id,
    label: ariaLabel,
    ...(options?.priority !== undefined ? { priority: options.priority } : {}),
    initial,
    parse: (raw) => {
      if (raw === "ltr" || raw === "rtl") {
        return { ok: true, value: raw };
      }
      return { ok: false };
    },
    apply: (value, ctx) => {
      const html = ctx.document.documentElement;
      html.setAttribute("dir", value);
      return () => {
        if (html.getAttribute("dir") === value) {
          html.removeAttribute("dir");
        }
      };
    },
    render: (ctx) =>
      ctx.ui.select({
        value$: ctx.value$,
        heading: ariaLabel,
        icon: options?.icon === undefined ? "arrow-left-right" : options.icon,
        options: DIR_OPTIONS,
        ariaLabel,
        title: ariaLabel,
        onChange: ctx.set,
      }),
  });
}
