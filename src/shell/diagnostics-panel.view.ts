import { derived, type Readable } from "embra";
import { each, el, match, type View, view, when } from "embra/dom";
import type { StageStatus } from "../types";

export interface DiagnosticsPanelProps {
  readonly status$: Readable<StageStatus>;
  readonly onToggleMount: () => void;
}

export function DiagnosticsPanel(props: DiagnosticsPanelProps): View<HTMLElement> {
  return view((s) => {
    const mounted$ = derived(props.status$, (st) => st.mounted);
    const mountActionLabel$ = derived(mounted$, (m) => (m ? "Unmount" : "Mount"));
    const errorsCount$ = derived(props.status$, (st) => String(st.errors.length));
    const tracking$ = derived(props.status$, (st) => st.leakTracking ?? "pending");
    const leaksCount$ = derived(props.status$, (st) => (st.leakCount === null ? "—" : String(st.leakCount)));

    const errorsList$ = derived(props.status$, (st) => st.errors);
    const leaksList$ = derived(props.status$, (st) => st.leaks ?? []);

    return s.h(
      "section",
      { className: "panel-section" },
      s.h(
        "div",
        { className: "panel-header" },
        el("span", { className: "panel-title" }, "Diagnostics"),
        s.h(
          "button",
          {
            type: "button",
            className: "btn btn-icon",
            attrs: {
              "aria-label": mountActionLabel$,
              title: derived(mounted$, (m) => (m ? "Unmount scene to check leaks" : "Mount scene")),
            },
            on: { click: props.onToggleMount },
          },
          s.h(
            match(mounted$, (_ms, mounted) =>
              el("span", {
                className: mounted ? "st-icon i-lucide-box" : "st-icon i-lucide-box-dashed",
                attrs: { "aria-hidden": "true" },
              }),
            ),
          ),
        ),
      ),
      s.h(
        "div",
        { className: "diag-meta" },
        s.h(
          "div",
          { className: "diag-row" },
          el("span", { className: "diag-row-label" }, "Errors"),
          s.h("span", { className: "diag-row-value" }, errorsCount$),
        ),
        s.h(
          "div",
          { className: "diag-row" },
          el("span", { className: "diag-row-label" }, "Tracking"),
          s.h("span", { className: "diag-row-value" }, tracking$),
        ),
        s.h(
          "div",
          { className: "diag-row" },
          el("span", { className: "diag-row-label" }, "Leaks"),
          s.h("span", { className: "diag-row-value" }, leaksCount$),
        ),
      ),
      s.h(
        each(
          errorsList$,
          (err) => `${err.source}:${err.message}:${err.stack ?? ""}`,
          (es, err$) =>
            es.h(
              "div",
              { className: "diag-error" },
              es.h(
                "div",
                derived(err$, (e) => `[${e.source}] ${e.message}`),
              ),
              es.h(
                when(
                  derived(err$, (e) => Boolean(e.stack)),
                  (ws) =>
                    ws.h(
                      "details",
                      el("summary", "Stack"),
                      ws.h(
                        "pre",
                        { className: "diag-stack" },
                        derived(err$, (e) => e.stack as string),
                      ),
                    ),
                ),
              ),
            ),
        ),
      ),
      s.h(
        each(
          leaksList$,
          (lk) => `${lk.kind}:${lk.name ?? ""}:${lk.createdAt ?? ""}`,
          (ls, lk$) =>
            ls.h(
              "div",
              { className: "diag-error" },
              ls.h(
                "div",
                derived(lk$, (l) => {
                  const label = l.name ? `${l.name} (${l.kind})` : l.kind;
                  return "size" in l ? `${label} [size=${l.size}]` : label;
                }),
              ),
              ls.h(
                when(
                  derived(lk$, (l) => Boolean(l.createdAt)),
                  (ws) =>
                    ws.h(
                      "details",
                      el("summary", "createdAt"),
                      ws.h(
                        "pre",
                        { className: "diag-stack" },
                        derived(lk$, (l) => l.createdAt as string),
                      ),
                    ),
                ),
              ),
            ),
        ),
      ),
    );
  });
}
