import { cls, el, isView, match, type View, type ViewScope, view } from "@embra/dom";
import { computed, type Readable } from "@embra/reactivity";
import type {
  BuiltinStageIcon,
  StageIcon,
  ToolButtonProps,
  ToolSegmentedProps,
  ToolSelectOption,
  ToolSelectProps,
  ToolToggleProps,
  ToolUi,
} from "../types";

const BUILTIN_ICON_CLASS: Readonly<Record<BuiltinStageIcon, string>> = {
  eclipse: "i-lucide-eclipse",
  sun: "i-lucide-sun",
  moon: "i-lucide-moon",
  ban: "i-lucide-ban",
  palette: "i-lucide-palette",
  grid: "i-lucide-grid-2x2",
  swatch: "i-lucide-swatch-book",
  globe: "i-lucide-globe",
  monitor: "i-lucide-monitor",
};

export function renderStageIcon(icon: StageIcon): Node {
  if (typeof icon === "function") {
    return icon();
  }
  if (typeof icon === "string") {
    if (Object.hasOwn(BUILTIN_ICON_CLASS, icon)) {
      return el("span", {
        className: `st-icon ${BUILTIN_ICON_CLASS[icon as BuiltinStageIcon]}`,
        attrs: { "aria-hidden": "true" },
      });
    }
    if (icon.trimStart().startsWith("<svg")) {
      const span = el("span", { className: "st-icon-raw", attrs: { "aria-hidden": "true" } });
      span.innerHTML = icon;
      return span;
    }
    return el("img", { className: "st-icon-img", src: icon, alt: "", attrs: { "aria-hidden": "true" } });
  }
  return icon.cloneNode(true);
}

function mountIcon(
  s: ViewScope,
  icon: StageIcon | Readable<StageIcon | null> | View<Node> | null | undefined,
): Node | null {
  if (icon === undefined || icon === null) return null;
  if (isView(icon)) return s.h(icon);
  if (isReadableValue(icon)) {
    return s.h(match(icon, (_ms, val) => (val !== null ? renderStageIcon(val) : null)));
  }
  return renderStageIcon(icon);
}

function renderSelectOption<T extends string>(opt: ToolSelectOption<T>): HTMLOptionElement {
  if (opt.icon === undefined || opt.icon === null) {
    return el("option", { value: opt.value }, opt.label);
  }
  return el(
    "option",
    { value: opt.value },
    el("span", { className: "select-option-icon", attrs: { "aria-hidden": "true" } }, renderStageIcon(opt.icon)),
    el("span", opt.label),
  );
}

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
    readonly icon?: StageIcon | Readable<StageIcon | null> | View<Node> | null;
    readonly label?: string | Readable<string>;
    readonly compact?: boolean | Readable<boolean>;
    readonly title?: string | Readable<string>;
    readonly ariaLabel?: string | Readable<string>;
    readonly extraAttrs: Record<string, string | Readable<string>>;
    readonly onClick: () => void;
  },
): HTMLButtonElement {
  const hasIcon = opts.icon !== undefined && opts.icon !== null;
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
    mountIcon(s, opts.icon),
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

  const hasIcon = props.icon !== undefined && props.icon !== null;
  const optionEls = props.options.map((opt, idx) => el("option", { value: String(idx) }, opt.label));
  const selectChildren = props.heading
    ? [
        s.h("option", { value: "__custom__", disabled: true, hidden: true }, customText$),
        el("optgroup", { attrs: { label: props.heading } }, el("legend", props.heading), ...optionEls),
      ]
    : [s.h("option", { value: "__custom__", disabled: true, hidden: true }, customText$), ...optionEls];

  return s.h(
    "div",
    { className: "select-wrap", attrs: hasIcon ? { "data-has-icon": "true" } : undefined },
    hasIcon
      ? s.h("span", { className: "select-icon", attrs: { "aria-hidden": "true" } }, mountIcon(s, props.icon))
      : null,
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
      ...selectChildren,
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
      return view((s) => {
        const iconByValue = new Map<T, StageIcon>();
        for (const opt of props.options) {
          if (opt.icon !== undefined && opt.icon !== null) {
            iconByValue.set(opt.value, opt.icon);
          }
        }
        const fallbackIcon = props.icon;
        const hasFallbackIcon = fallbackIcon !== undefined && fallbackIcon !== null;
        const hasLeadingIcon$ =
          iconByValue.size > 0
            ? computed(() => iconByValue.has(props.value$.get()) || hasFallbackIcon)
            : hasFallbackIcon;

        const triggerIconNode =
          iconByValue.size > 0
            ? s.h(
                match(props.value$, (ms, val) => {
                  const optIcon = iconByValue.get(val);
                  if (optIcon !== undefined) return renderStageIcon(optIcon);
                  return mountIcon(ms, fallbackIcon);
                }),
              )
            : mountIcon(s, fallbackIcon);

        const optionEls = props.options.map(renderSelectOption);
        const selectChildren = props.heading
          ? [el("optgroup", { attrs: { label: props.heading } }, el("legend", props.heading), ...optionEls)]
          : optionEls;

        return s.h(
          "div",
          {
            className: "select-wrap",
            attrs: isReadableValue(hasLeadingIcon$)
              ? { "data-has-icon": computed(() => (hasLeadingIcon$.get() ? "true" : "false")) }
              : hasLeadingIcon$
                ? { "data-has-icon": "true" }
                : undefined,
          },
          triggerIconNode !== null
            ? s.h("span", { className: "select-icon", attrs: { "aria-hidden": "true" } }, triggerIconNode)
            : null,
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
            ...selectChildren,
          ),
          el(
            "span",
            { className: "select-chevron" },
            el("span", { className: "st-icon i-lucide-chevron-down", attrs: { "aria-hidden": "true" } }),
          ),
        );
      });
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
