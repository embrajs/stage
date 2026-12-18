import { ctrl, defineStage } from "@embra/stage/react";

export default defineStage({
  title: "Demo/ReactCard",
  description: 'React renderer demo running in "args" mode with reactive controls and leakTracking: "not-applicable".',
  layout: "centered",
  scenes: {
    Overview: () => (
      <div data-stage-card="true" style={{ display: "flex", gap: "8px" }}>
        <span>Primary</span>
        <span>Secondary</span>
      </div>
    ),
    Playground: {
      description: "Clicking the button updates the count control bidirectionally from inside React.",
      controls: {
        label: ctrl.text("React Save"),
        count: ctrl.number(0, { min: 0, max: 50, step: 1 }),
        disabled: ctrl.bool(false),
      },
      render: (args, controls) => (
        <div data-stage-card="true">
          <button type="button" disabled={args.disabled} onClick={() => controls.count.set(args.count + 1)}>
            {`${args.label}:${args.count}`}
          </button>
        </div>
      ),
    },
  },
});
