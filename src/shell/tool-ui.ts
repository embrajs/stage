import { cls, el, isView, match, type View, type ViewScope, view } from "@embra/dom";
import { computed, type Readable } from "@embra/reactivity";
import type { ToolButtonProps, ToolSegmentedProps, ToolSelectProps, ToolToggleProps, ToolUi } from "../types";

function isReadableValue<T>(value: T | Readable<T>): value is Readable<T> {
  return typeof value === "object" && value !== null && "get" in value;
}

function toActiveAttr(active: boolean | Readable<boolean>): string | Readable<string> {
  if (isReadableValue(active)) {
    return computed(() => (active.get() ? "true" : "false"));
  }
  return active ? "true" : "false";
}

function resolveIconOnly(
  hasIcon: boolean,
  hasLabel: boolean,
  compact: boolean | Readable<boolean> | undefined,
): boolean | Readable<boolean> {
  if (!hasIcon) return false;
  if (!hasLabel) return true;
  if (compact === undefined) return false;
  return compact;
}

function renderButtonBase(
  s: ViewScope,
  opts: {
    readonly icon?: Node | View<Node>;
    readonly label?: string | Readable<string>;
    readonly compact?: boolean | Readable<boolean>;
    readonly title?: string | Readable<string>;
    readonly ariaLabel?: string | Readable<string>;
    readonly extraAttrs: Record<string, string | Readable<string>>;
    readonly onClick: () => void;
  },
): HTMLButtonElement {
  const hasIcon = opts.icon !== undefined;
  const hasLabel = opts.label !== undefined;
  const iconOnly = resolveIconOnly(hasIcon, hasLabel, opts.compact);
  const attrs: Record<string, string | Readable<string>> = { ...opts.extraAttrs };
  if (opts.title !== undefined) {
    attrs.title = opts.title;
  } else if (hasIcon && hasLabel && opts.compact !== undefined) {
    attrs.title = opts.label as string | Readable<string>;
  }
  if (opts.ariaLabel !== undefined) {
    attrs["aria-label"] = opts.ariaLabel;
  } else if (hasIcon && hasLabel && opts.compact !== undefined) {
    attrs["aria-label"] = opts.label as string | Readable<string>;
  }

  return s.h(
    "button",
    {
      type: "button",
      className: isReadableValue(iconOnly) ? cls("btn", { "btn-icon": iconOnly }) : iconOnly ? "btn btn-icon" : "btn",
      attrs,
      on: { click: opts.onClick },
    },
    opts.icon !== undefined ? (isView(opts.icon) ? s.h(opts.icon) : opts.icon) : null,
    hasLabel
      ? s.h(
          "span",
          {
            hidden: iconOnly,
          },
          opts.label,
        )
      : null,
  );
}

function renderSegmentedPills<T>(s: ViewScope, props: ToolSegmentedProps<T>): HTMLDivElement {
  return s.h(
    "div",
    { className: "segmented", attrs: { role: "group", "aria-label": props.ariaLabel } },
    ...props.options.map((opt) =>
      s.h(
        "button",
        {
          type: "button",
          className: "btn",
          attrs: {
            ...(opt.title !== undefined ? { title: opt.title } : {}),
            "data-active": computed(() => (Object.is(props.value$.get(), opt.value) ? "true" : "false")),
          },
          on: { click: () => props.onChange(opt.value) },
        },
        opt.label,
      ),
    ),
  );
}

function renderSegmentedSelect<T>(s: ViewScope, props: ToolSegmentedProps<T>): HTMLDivElement {
  const index$ = computed(() => props.options.findIndex((opt) => Object.is(opt.value, props.value$.get())));
  const selectVal$ = computed(() => {
    const idx = index$.get();
    return idx >= 0 ? String(idx) : "__custom__";
  });
  const customText$ = computed(() => {
    const val = props.value$.get();
    return props.customLabel ? props.customLabel(val) : String(val);
  });

  return s.h(
    "div",
    { className: "select-wrap" },
    s.h(
      "select",
      {
        className: "select",
        attrs: { "aria-label": props.ariaLabel, title: props.ariaLabel },
        value: selectVal$,
        on: {
          change: (e) => {
            const idx = Number((e.currentTarget as HTMLSelectElement).value);
            const opt = props.options[idx];
            if (opt) props.onChange(opt.value);
          },
        },
      },
      s.h("option", { value: "__custom__", disabled: true, hidden: true }, customText$),
      ...props.options.map((opt, idx) => el("option", { value: String(idx) }, opt.label)),
    ),
    el(
      "span",
      { className: "select-chevron" },
      el("span", { className: "st-icon i-lucide-chevron-down", attrs: { "aria-hidden": "true" } }),
    ),
  );
}

export function createToolUi(): ToolUi {
  return {
    button(props: ToolButtonProps): View<HTMLButtonElement> {
      return view((s) => {
        const extraAttrs: Record<string, string | Readable<string>> = {};
        if (props.active !== undefined) extraAttrs["data-active"] = toActiveAttr(props.active);
        return renderButtonBase(s, {
          icon: props.icon,
          label: props.label,
          compact: props.compact,
          title: props.title,
          ariaLabel: props.ariaLabel,
          extraAttrs,
          onClick: props.onClick,
        });
      });
    },

    toggle(props: ToolToggleProps): View<HTMLButtonElement> {
      return view((s) => {
        const pressedStr$ = computed(() => (props.pressed$.get() ? "true" : "false"));
        return renderButtonBase(s, {
          icon: props.icon,
          label: props.label,
          compact: props.compact,
          title: props.title,
          ariaLabel: props.ariaLabel,
          extraAttrs: {
            "aria-pressed": pressedStr$,
            "data-active": pressedStr$,
          },
          onClick: props.onToggle,
        });
      });
    },

    select<T extends string = string>(props: ToolSelectProps<T>): View<HTMLDivElement> {
      return view((s) =>
        s.h(
          "div",
          { className: "select-wrap" },
          s.h(
            "select",
            {
              className: "select",
              attrs: {
                "aria-label": props.ariaLabel,
                ...(props.title !== undefined ? { title: props.title } : {}),
              },
              value: props.value$,
              on: { change: (e) => props.onChange((e.currentTarget as HTMLSelectElement).value as T) },
            },
            ...props.options.map((opt) => el("option", { value: opt.value }, opt.label)),
          ),
          el(
            "span",
            { className: "select-chevron" },
            el("span", { className: "st-icon i-lucide-chevron-down", attrs: { "aria-hidden": "true" } }),
          ),
        ),
      );
    },

    segmented<T>(props: ToolSegmentedProps<T>): View<HTMLDivElement> {
      return view((s) => {
        if (isReadableValue(props.compact)) {
          return s.h(
            "div",
            { className: "toolbar-control" },
            s.h(
              match(props.compact, (ms, isCompact) =>
                isCompact ? renderSegmentedSelect(ms, props) : renderSegmentedPills(ms, props),
              ),
            ),
          );
        }
        return props.compact ? renderSegmentedSelect(s, props) : renderSegmentedPills(s, props);
      });
    },

    readout(text$: string | Readable<string>): View<HTMLSpanElement> {
      return view((s) => s.h("span", { className: "viewport-readout" }, text$));
    },
  };
}
