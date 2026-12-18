import { type View, view, when } from "@embra/dom";
import { computed, derived, type Readable, writable } from "@embra/reactivity";

export interface SceneNotesProps {
  readonly description$: Readable<string>;
}

export function SceneNotes({ description$ }: SceneNotesProps): View<HTMLElement> {
  return view((s) => {
    const expanded$ = s.use(writable(false));
    const overflows$ = s.use(writable(false));
    const showToggle$ = s.use(computed(() => overflows$.get() || expanded$.get()));

    const descEl = s.h(
      "p",
      {
        className: "scene-desc",
        attrs: { "data-expanded": derived(expanded$, String) },
      },
      description$,
    );

    let rafId = 0;
    const measure = () => {
      if (expanded$.peek()) return;
      overflows$.set(descEl.scrollHeight > descEl.clientHeight + 1);
    };
    const scheduleMeasure = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        measure();
      });
    };

    s.use(() => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    });

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(measure);
      ro.observe(descEl);
      s.use(() => ro.disconnect());
    }

    s.use(
      description$.subscribe(
        () => {
          expanded$.set(false);
          scheduleMeasure();
        },
        { sync: true },
      ),
    );

    return s.h(
      "section",
      { className: "panel-section scene-notes" },
      descEl,
      s.h(
        when(showToggle$, (ws) =>
          ws.h(
            "button",
            {
              type: "button",
              className: "scene-desc-toggle",
              attrs: { "aria-expanded": derived(expanded$, String) },
              on: {
                click: () => {
                  const next = !expanded$.peek();
                  expanded$.set(next);
                  if (!next) scheduleMeasure();
                },
              },
            },
            derived(expanded$, (open) => (open ? "Show less" : "Show more")),
          ),
        ),
      ),
    );
  });
}
