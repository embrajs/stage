import { each, el, type View, view, when } from "@embra/dom";
import { computed, type Readable } from "@embra/reactivity";
import type { StageStatus } from "../types";

export interface DiagnosticsPanelProps {
  readonly status$: Readable<StageStatus>;
}

export function DiagnosticsPanel(props: DiagnosticsPanelProps): View<HTMLElement> {
  return view((s) => {
    const errorsCount$ = computed(() => String(props.status$.get().errors.length));
    const tracking$ = computed(() => props.status$.get().leakTracking ?? "pending");
    const leaksCount$ = computed(() => {
      const count = props.status$.get().leakCount;
      return count === null ? "—" : String(count);
    });

    const errorsList$ = computed(() => props.status$.get().errors);
    const leaksList$ = computed(() => props.status$.get().leaks ?? []);

    return s.h(
      "section",
      { className: "panel-section" },
      el("div", { className: "panel-header" }, el("span", { className: "panel-title" }, "Diagnostics")),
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
                computed(() => `[${err$.get().source}] ${err$.get().message}`),
              ),
              es.h(
                when(
                  computed(() => Boolean(err$.get().stack)),
                  (ws) =>
                    ws.h(
                      "details",
                      el("summary", "Stack"),
                      ws.h(
                        "pre",
                        { className: "diag-stack" },
                        computed(() => err$.get().stack as string),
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
                computed(() => {
                  const l = lk$.get();
                  return `${l.name ? `${l.name} (${l.kind})` : l.kind} [size=${l.size}]`;
                }),
              ),
              ls.h(
                when(
                  computed(() => Boolean(lk$.get().createdAt)),
                  (ws) =>
                    ws.h(
                      "details",
                      el("summary", "createdAt"),
                      ws.h(
                        "pre",
                        { className: "diag-stack" },
                        computed(() => lk$.get().createdAt as string),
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
