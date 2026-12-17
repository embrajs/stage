import { el, match, type View, view } from "@embra/dom";
import { computed, type Readable } from "@embra/reactivity";
import type { StageEnv, StageStatus } from "../types";
import {
  checkIcon,
  chevronDownIcon,
  copyIcon,
  externalLinkIcon,
  moonIcon,
  mountIcon,
  panelRightIcon,
  sunIcon,
  unmountIcon,
} from "./icons";
import type { CanvasBackdrop, ShellTheme, ViewportPreset } from "./types";

const VIEWPORT_PRESETS: readonly ViewportPreset[] = [
  { label: "Full", width: null },
  { label: "375", width: 375 },
  { label: "768", width: 768 },
  { label: "1024", width: 1024 },
];

const BACKDROP_OPTIONS: readonly { readonly value: CanvasBackdrop; readonly label: string }[] = [
  { value: "auto", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "grid", label: "Grid" },
];

export interface ToolbarProps {
  readonly envs: readonly StageEnv[];
  readonly activeEnvId$: Readable<string | null>;
  readonly viewportWidth$: Readable<number | null>;
  readonly status$: Readable<StageStatus>;
  readonly backdrop$: Readable<CanvasBackdrop>;
  readonly shellTheme$: Readable<ShellTheme>;
  readonly inspectorOpen$: Readable<boolean>;
  readonly copied$: Readable<boolean>;
  readonly canvasUrl$: Readable<string>;
  readonly onSelectEnv: (envId: string) => void;
  readonly onSelectPreset: (width: number | null) => void;
  readonly onToggleMount: () => void;
  readonly onSelectBackdrop: (backdrop: CanvasBackdrop) => void;
  readonly onToggleTheme: () => void;
  readonly onCopy: () => void;
  readonly onToggleInspector: () => void;
}

export function Toolbar(props: ToolbarProps): View<HTMLElement> {
  return view((s) => {
    const mounted$ = computed(() => props.status$.get().mounted);

    const statusTone$ = computed(() => {
      const st = props.status$.get();
      const hasLeaks = st.leakTracking === "active" && st.leakCount !== null && st.leakCount > 0;
      if (st.errors.length > 0 || hasLeaks) return "fail";
      if (!st.mounted && st.leakTracking === "active" && st.leakCount === 0) return "pass";
      return "neutral";
    });

    const statusLabel$ = computed(() => {
      const st = props.status$.get();
      if (st.errors.length > 0) return `${st.errors.length} err`;
      if (st.leakTracking === "active") {
        if (st.mounted) return "tracking";
        if (st.leakCount !== null) return st.leakCount === 0 ? "0 leaks" : `${st.leakCount} leaks`;
      }
      if (st.leakTracking === "not-applicable") return "no tracker";
      if (st.leakTracking === "inactive") return "inactive";
      return "ready";
    });

    const viewportReadout$ = computed(() => {
      const vp = props.status$.get().viewport;
      return vp.width > 0 ? `${vp.width}×${vp.height}` : "—";
    });

    return s.h(
      "header",
      { className: "toolbar" },
      s.h(
        "div",
        { className: "toolbar-group" },
        props.envs.length > 0
          ? s.h(
              "div",
              { className: "select-wrap" },
              s.h(
                "select",
                {
                  className: "select",
                  attrs: { "aria-label": "Environment" },
                  value: computed(() => props.activeEnvId$.get() as string),
                  on: { change: (e) => props.onSelectEnv((e.currentTarget as HTMLSelectElement).value) },
                },
                ...props.envs.map((env) => el("option", { value: env.id }, env.label)),
              ),
              el("span", { className: "select-chevron" }, chevronDownIcon()),
            )
          : null,
        props.envs.length > 0 ? el("span", { className: "toolbar-sep" }) : null,
        s.h(
          "div",
          { className: "segmented", attrs: { role: "group", "aria-label": "Viewport presets" } },
          ...VIEWPORT_PRESETS.map((preset) =>
            s.h(
              "button",
              {
                type: "button",
                className: "btn",
                attrs: {
                  "data-active": computed(() => (props.viewportWidth$.get() === preset.width ? "true" : "false")),
                },
                on: { click: () => props.onSelectPreset(preset.width) },
              },
              preset.label,
            ),
          ),
        ),
        s.h("span", { className: "viewport-readout" }, viewportReadout$),
      ),
      s.h(
        "div",
        { className: "toolbar-group" },
        s.h(
          "div",
          { className: "status-pill" },
          s.h("span", { className: "status-dot", attrs: { "data-tone": statusTone$ } }),
          s.h("span", statusLabel$),
        ),
        s.h(
          "button",
          {
            type: "button",
            className: "btn btn-icon",
            attrs: {
              "aria-label": computed(() => (mounted$.get() ? "Unmount" : "Mount")),
              title: computed(() => (mounted$.get() ? "Unmount" : "Mount")),
            },
            on: { click: props.onToggleMount },
          },
          s.h(match(mounted$, (_ms, mounted) => (mounted ? unmountIcon() : mountIcon()))),
        ),
        el("span", { className: "toolbar-sep" }),
        s.h(
          "div",
          { className: "select-wrap" },
          s.h(
            "select",
            {
              className: "select",
              attrs: { "aria-label": "Canvas backdrop" },
              value: props.backdrop$,
              on: {
                change: (e) => props.onSelectBackdrop((e.currentTarget as HTMLSelectElement).value as CanvasBackdrop),
              },
            },
            ...BACKDROP_OPTIONS.map((opt) => el("option", { value: opt.value }, opt.label)),
          ),
          el("span", { className: "select-chevron" }, chevronDownIcon()),
        ),
        s.h(
          "button",
          {
            type: "button",
            className: "btn btn-icon",
            attrs: {
              "aria-label": "Toggle shell theme",
              title: computed(() => (props.shellTheme$.get() === "dark" ? "Light theme" : "Dark theme")),
            },
            on: { click: props.onToggleTheme },
          },
          s.h(match(props.shellTheme$, (_ms, theme) => (theme === "dark" ? moonIcon() : sunIcon()))),
        ),
        s.h(
          "a",
          {
            className: "btn btn-icon",
            attrs: {
              href: props.canvasUrl$,
              target: "_blank",
              rel: "noopener",
              title: "Open isolated Canvas",
              "aria-label": "Open isolated Canvas",
            },
          },
          externalLinkIcon(),
        ),
        el("span", { className: "toolbar-sep" }),
        s.h(
          "button",
          {
            type: "button",
            className: "btn",
            on: { click: props.onCopy },
          },
          s.h(match(props.copied$, (_ms, copied) => (copied ? checkIcon() : copyIcon()))),
          s.h(
            "span",
            computed(() => (props.copied$.get() ? "Copied" : "Copy for Agent")),
          ),
        ),
        s.h(
          "button",
          {
            type: "button",
            className: "btn btn-icon",
            attrs: {
              "aria-label": "Toggle inspector",
              title: "Toggle inspector",
              "data-active": computed(() => (props.inspectorOpen$.get() ? "true" : "false")),
            },
            on: { click: props.onToggleInspector },
          },
          panelRightIcon(),
        ),
      ),
    );
  });
}
