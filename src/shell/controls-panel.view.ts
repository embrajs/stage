import { bindChecked, bindValue, each, el, type View, type ViewScope, view, when } from "@embra/dom";
import { derived, type Readable, withSetter } from "@embra/reactivity";
import type { ControlSchema } from "../types";

export interface ControlsPanelProps {
  readonly schema$: Readable<ControlSchema>;
  readonly values$: Readable<Readonly<Record<string, unknown>>>;
  readonly onPatch: (patch: Record<string, unknown> | null) => void;
}

export function ControlsPanel(props: ControlsPanelProps): View<HTMLElement> {
  return view((s) => {
    const controlKeys$ = derived(props.schema$, Object.keys);
    const hasControls$ = derived(controlKeys$, (keys) => keys.length > 0);

    const renderControlRow = (_rs: ViewScope, key$: Readable<string>) => {
      const key = key$.peek();
      const def = props.schema$.peek()[key];

      const value$ = derived(props.values$, (values) => (Object.hasOwn(values, key) ? values[key] : def.initial));

      if (def.kind === "bool") {
        const boolBinding$ = withSetter(derived(value$, Boolean), (next: boolean) => props.onPatch({ [key]: next }));
        return _rs.h(
          "label",
          { className: "check-row" },
          el("span", { className: "control-label", title: key }, key),
          _rs.h(
            "div",
            { className: "check-control" },
            _rs.h("input", {
              type: "checkbox",
              className: "switch",
              setup: (node, owner) => owner.use(bindChecked(node, boolBinding$)),
            }),
          ),
        );
      }

      if (def.kind === "select") {
        const idxStr$ = derived(value$, (cur) => {
          const idx = def.options.findIndex((opt) => Object.is(opt, cur));
          return String(Math.max(idx, 0));
        });
        const selectBinding$ = withSetter(idxStr$, (nextIdx: string) => {
          const opt = def.options[Number(nextIdx)];
          if (opt !== undefined) {
            props.onPatch({ [key]: opt });
          }
        });
        return _rs.h(
          "div",
          { className: "control-row" },
          el("span", { className: "control-label", title: key }, key),
          _rs.h(
            "div",
            { className: "select-wrap" },
            _rs.h(
              "select",
              {
                className: "select",
                setup: (node, owner) => owner.use(bindValue(node, selectBinding$)),
              },
              ...def.options.map((opt, idx) => el("option", { value: String(idx) }, String(opt))),
            ),
            el(
              "span",
              { className: "select-chevron" },
              el("span", { className: "st-icon i-lucide-chevron-down", attrs: { "aria-hidden": "true" } }),
            ),
          ),
        );
      }

      if (def.kind === "number") {
        const strValue$ = derived(value$, String);
        const numInput = _rs.h("input", {
          type: "number",
          className: "input",
          attrs: {
            min: def.min !== undefined ? String(def.min) : null,
            max: def.max !== undefined ? String(def.max) : null,
            step: def.step !== undefined ? String(def.step) : null,
          },
          value: strValue$,
          on: {
            input: (e) => {
              const raw = (e.currentTarget as HTMLInputElement).value.trim();
              if (raw === "") return;
              const num = Number(raw);
              if (Number.isFinite(num)) {
                props.onPatch({ [key]: num });
              }
            },
          },
        });

        if (def.min !== undefined && def.max !== undefined) {
          const rangeInput = _rs.h("input", {
            type: "range",
            className: "input-range",
            attrs: {
              min: String(def.min),
              max: String(def.max),
              step: def.step !== undefined ? String(def.step) : null,
            },
            value: strValue$,
            on: {
              input: (e) => props.onPatch({ [key]: Number((e.currentTarget as HTMLInputElement).value) }),
            },
          });
          return _rs.h(
            "div",
            { className: "control-row" },
            el("span", { className: "control-label", title: key }, key),
            _rs.h("div", { className: "range-group" }, rangeInput, numInput),
          );
        }

        return _rs.h(
          "div",
          { className: "control-row" },
          el("span", { className: "control-label", title: key }, key),
          numInput,
        );
      }

      // text
      const textBinding$ = withSetter(derived(value$, String), (next: string) => props.onPatch({ [key]: next }));
      return _rs.h(
        "div",
        { className: "control-row" },
        el("span", { className: "control-label", title: key }, key),
        _rs.h("input", {
          type: "text",
          className: "input",
          setup: (node, owner) => owner.use(bindValue(node, textBinding$)),
        }),
      );
    };

    return s.h(
      "section",
      { className: "panel-section" },
      s.h(
        "div",
        { className: "panel-header" },
        el("span", { className: "panel-title" }, "Controls"),
        s.h(
          when(hasControls$, (ws) =>
            ws.h(
              "button",
              {
                type: "button",
                className: "btn btn-icon",
                attrs: {
                  "aria-label": "Reset",
                  title: "Reset controls",
                },
                on: { click: () => props.onPatch(null) },
              },
              el("span", { className: "st-icon i-lucide-rotate-ccw", attrs: { "aria-hidden": "true" } }),
            ),
          ),
        ),
      ),
      s.h(
        when(
          hasControls$,
          (ws) =>
            ws.h(
              "div",
              { className: "controls-grid" },
              ws.h(each(controlKeys$, (k) => `${k}:${props.schema$.peek()[k].kind}`, renderControlRow)),
            ),
          () => el("p", { className: "empty-note" }, "No controls"),
        ),
      ),
    );
  });
}
