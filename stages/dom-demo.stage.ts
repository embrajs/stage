import { el, trackSize, view } from "@embra/dom";
import { writable } from "@embra/reactivity";
import { ctrl, defineStage } from "@embra/stage";

export default defineStage({
  title: "Demo/DomCard",
  description: "Reactive @embra/dom card demo exercising live controls, theme tokens, and responsive width queries.",
  layout: "centered",
  scenes: {
    Overview: () =>
      el(
        "div",
        { attrs: { "data-overview": "true" }, style: { display: "flex", gap: "12px" } },
        ...(["sm", "md", "lg"] as const).map((sz) =>
          el("div", { attrs: { "data-stage-card": "true", "data-size": sz } }, `Card ${sz}`),
        ),
      ),

    Playground: {
      description: "Interactive readout and button bound directly to writable control signals.",
      controls: {
        label: ctrl.text("Save"),
        count: ctrl.number(0, { min: 0, max: 100, step: 1 }),
        disabled: ctrl.bool(false),
        size: ctrl.select(["sm", "md", "lg"] as const, "md"),
      },
      render: ({ label, count, disabled, size }) =>
        view((s) =>
          s.h(
            "div",
            { attrs: { "data-stage-card": "true" } },
            s.h(
              "div",
              { attrs: { "data-responsive-box": "true" } },
              s.h("span", { attrs: { "data-readout": "true" } }, label, " #", count, " (", size, ")"),
            ),
            s.h("button", { type: "button", disabled, style: { marginTop: "8px" } }, label),
          ),
        ),
    },

    FirstLayoutResize: {
      description: "Verifies ResizeObserver reports real non-zero box width on initial mount inside the canvas.",
      render: () =>
        view((s) => {
          const width$ = s.use(writable(0));
          const box = el("div", { attrs: { "data-stage-card": "true" }, style: { width: "200px" } });
          s.use(
            trackSize(box, (entry) => {
              width$.set(Math.round(entry.contentRect.width));
            }),
          );
          return s.h("div", box, s.h("span", { attrs: { "data-measured-width": "true" } }, width$));
        }),
    },
  },
});
