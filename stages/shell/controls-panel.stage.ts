import { view } from "@embra/dom";
import { computed, writable } from "@embra/reactivity";
import { ctrl, defineStage } from "@embra/stage";
import { ControlsPanel } from "../../src/shell/controls-panel.view";
import type { ControlSchema } from "../../src/types";
import { ShellPreview } from "./preview-host.view";

const SAMPLE_SCHEMA: ControlSchema = {
  label: { kind: "text", initial: "Save changes" },
  disabled: { kind: "bool", initial: false },
  count: { kind: "number", initial: 3, min: 0, max: 10, step: 1 },
  size: { kind: "select", options: ["sm", "md", "lg"] as const, initial: "md" },
};

const INITIAL_VALUES: Readonly<Record<string, unknown>> = {
  label: "Save changes",
  disabled: false,
  count: 3,
  size: "md",
};

function makeStaticControls(theme: "light" | "dark", schema: ControlSchema) {
  return ShellPreview({ theme, width: "268px" }, () =>
    view((s) => {
      const schema$ = s.use(writable(schema));
      const values$ = s.use(writable<Readonly<Record<string, unknown>>>(INITIAL_VALUES));
      return s.h(
        ControlsPanel({
          schema$,
          values$,
          onPatch: (patch) => {
            values$.set(patch === null ? INITIAL_VALUES : { ...values$.get(), ...patch });
          },
        }),
      );
    }),
  );
}

export default defineStage({
  title: "Shell/ControlsPanel",
  layout: "centered",
  scenes: {
    Overview: () =>
      view((s) =>
        s.h(
          "div",
          { style: { display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "flex-start" } },
          s.h(makeStaticControls("light", SAMPLE_SCHEMA)),
          s.h(makeStaticControls("dark", SAMPLE_SCHEMA)),
          s.h(makeStaticControls("light", {})),
        ),
      ),

    Playground: {
      controls: {
        theme: ctrl.select(["light", "dark"] as const, "light"),
      },
      render: (controls) =>
        view((s) => {
          const schema$ = s.use(writable(SAMPLE_SCHEMA));
          const values$ = s.use(writable<Readonly<Record<string, unknown>>>(INITIAL_VALUES));
          return s.h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: "12px", width: "268px" } },
            s.h(
              ShellPreview({ theme: controls.theme, width: "268px" }, () =>
                view((vs) =>
                  vs.h(
                    ControlsPanel({
                      schema$,
                      values$,
                      onPatch: (patch) => {
                        values$.set(patch === null ? INITIAL_VALUES : { ...values$.get(), ...patch });
                      },
                    }),
                  ),
                ),
              ),
            ),
            s.h(
              "pre",
              {
                style: {
                  margin: "0",
                  padding: "8px",
                  fontSize: "11px",
                  borderRadius: "4px",
                  border: "1px solid rgba(128, 120, 112, 0.3)",
                },
              },
              computed(() => JSON.stringify(values$.get(), null, 2)),
            ),
          );
        }),
    },
  },
});
