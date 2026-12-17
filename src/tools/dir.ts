import { computed } from "@embra/reactivity";
import { defineTool, type StageTool } from "@embra/stage";

export type DirValue = "ltr" | "rtl";

export interface DirToolOptions {
  readonly id?: string;
  readonly initial?: DirValue;
  readonly label?: string;
  readonly priority?: number;
}

export function dirTool(options?: DirToolOptions): StageTool<DirValue> {
  const id = options?.id ?? "dir";
  const initial: DirValue = options?.initial ?? "ltr";
  const ariaLabel = options?.label ?? "Text direction";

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
      ctx.ui.toggle({
        pressed$: computed(() => ctx.value$.get() === "rtl"),
        label: computed(() => ctx.value$.get().toUpperCase()),
        ariaLabel,
        title: computed(() => `${ariaLabel}: ${ctx.value$.get().toUpperCase()}`),
        onToggle: () => ctx.set(ctx.value$.get() === "rtl" ? "ltr" : "rtl"),
      }),
  });
}
