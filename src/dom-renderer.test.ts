import type { MountTarget } from "@embra/dom";
import { view } from "@embra/dom";
import { derived, flush, writable } from "@embra/reactivity";
import { describe, expect, it } from "vitest";
import { createControlSignals, ctrl } from "./controls";
import { defineStage, domRenderer } from "./dom-renderer";
import type { StageGlobals } from "./types";

describe("domRenderer", () => {
  it("mounts @embra/dom views, updates reactively, flushes, and disposes", () => {
    const container = document.createElement("div");
    const schema = {
      label: ctrl.text("Hello"),
    };
    const bag = createControlSignals(schema, { label: "Hello" });
    const globals$ = writable<StageGlobals>({ theme: "light" });

    let disposed = false;
    const stage = defineStage({
      scenes: {
        Demo: {
          controls: schema,
          render: ({ label }, { globals$: g$ }) =>
            view((s) => {
              s.use(() => {
                disposed = true;
              });
              return s.h(
                "button",
                label,
                ":",
                derived(g$, (g) => String(g.theme)),
              );
            }),
        },
      },
    });

    const session = domRenderer.mount(container, stage.scenes.Demo.render as () => MountTarget, {
      controls: bag.controls,
      globals$,
      colorScheme$: writable<"light" | "dark">("light"),
    });

    expect(domRenderer.mode).toBe("controls");
    expect(domRenderer.capabilities).toEqual({ scopeLeaks: true });
    expect(container.textContent).toBe("Hello:light");
    expect(disposed).toBe(false);

    bag.setFromHost({ label: "World" });
    globals$.set({ theme: "dark" });
    session.flush?.();
    flush();
    expect(container.textContent).toBe("World:dark");

    session.dispose();
    bag.dispose();
    expect(disposed).toBe(true);
    expect(container.textContent).toBe("");
  });
});
