import { defineTool, type StageTool } from "@embra/stage";

export interface StylesToolItem {
  readonly id: string;
  readonly label: string;
  readonly load?: () => Promise<unknown>;
  readonly attrs?: Readonly<Record<string, string>>;
}

export interface StylesToolOptions {
  readonly id?: string;
  readonly initial?: string;
  readonly label?: string;
  readonly priority?: number;
}

export function stylesTool(items: readonly StylesToolItem[], options?: StylesToolOptions): StageTool<string> {
  const id = options?.id ?? "styles";
  const initial = options?.initial ?? items[0].id;
  const ariaLabel = options?.label ?? "Styles";
  const byId = new Map<string, StylesToolItem>();
  for (const item of items) {
    byId.set(item.id, item);
  }
  const selectOptions = items.map((item) => ({ value: item.id, label: item.label }));

  return defineTool<string>({
    id,
    label: ariaLabel,
    ...(options?.priority !== undefined ? { priority: options.priority } : {}),
    initial,
    reload: true,
    parse: (raw) => {
      if (typeof raw === "string" && byId.has(raw)) {
        return { ok: true, value: raw };
      }
      return { ok: false };
    },
    apply: async (value, ctx) => {
      const item = byId.get(value);
      if (!item) return;
      if (item.attrs) {
        for (const [attr, attrVal] of Object.entries(item.attrs)) {
          ctx.document.documentElement.setAttribute(attr, attrVal);
        }
      }
      if (item.load) {
        await item.load();
      }
    },
    render: (ctx) =>
      ctx.ui.select({
        value$: ctx.value$,
        options: selectOptions,
        ariaLabel,
        title: ariaLabel,
        onChange: ctx.set,
      }),
  });
}
