import type { MountTarget } from "@embra/dom";
import { view } from "@embra/dom";
import { flush } from "@embra/reactivity";
import { describe, expect, it } from "vitest";
import { createControlSignals, ctrl } from "./controls";
import { defineStage, domRenderer } from "./dom-renderer";

describe("domRenderer", () => {
  it("mounts @embra/dom views, updates reactively, flushes, and disposes", () => {
    const container = document.createElement("div");
    const schema = {
      label: ctrl.text("Hello"),
    };
    const bag = createControlSignals(schema, { label: "Hello" });

    let disposed = false;
    const stage = defineStage({
      scenes: {
        Demo: {
          controls: schema,
          render: ({ label }) =>
            view((s) => {
              s.use(() => {
                disposed = true;
              });
              return s.h("button", label);
            }),
        },
      },
    });

    const session = domRenderer.mount(container, stage.scenes.Demo.render as () => MountTarget, {
      controls: bag.controls,
    });

    expect(domRenderer.mode).toBe("controls");
    expect(domRenderer.capabilities).toEqual({ scopeLeaks: true });
    expect(container.textContent).toBe("Hello");
    expect(disposed).toBe(false);

    bag.setFromHost({ label: "World" });
    session.flush?.();
    flush();
    expect(container.textContent).toBe("World");

    session.dispose();
    bag.dispose();
    expect(disposed).toBe(true);
    expect(container.textContent).toBe("");
  });
});
