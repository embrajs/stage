import { batch, writable } from "@embra/reactivity";
import { createElement, type ReactNode, useEffect, useState } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createControlSignals } from "../controls";
import type { StageGlobals } from "../types";
import { createReactRenderer, ctrl, defineStage, reactRenderer } from "./index";

describe("reactRenderer", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders, batches multiple control updates into one commit, supports writeback, and disposes cleanly", async () => {
    const container = document.createElement("div");
    const schema = {
      label: ctrl.text("Save"),
      disabled: ctrl.bool(false),
    };
    const onComponentWrite = vi.fn();
    const bag = createControlSignals(schema, { label: "Save", disabled: false }, onComponentWrite);

    let commitCount = 0;
    let effectCleaned = false;

    const Button = (props: { label: string; disabled: boolean; onRename: (next: string) => void }) => {
      const [clicks, setClicks] = useState(0);
      useEffect(() => {
        commitCount += 1;
        return () => {
          effectCleaned = true;
        };
      });
      return createElement(
        "button",
        {
          type: "button",
          disabled: props.disabled,
          onClick: () => {
            setClicks((n) => n + 1);
            props.onRename("Clicked");
          },
        },
        `${props.label}:${clicks}`,
      );
    };

    const stage = defineStage({
      scenes: {
        Playground: {
          controls: schema,
          render: (args, controls) =>
            createElement(Button, {
              ...args,
              onRename: (next: string) => controls.label.set(next),
            }),
        },
      },
    });

    const session = reactRenderer.mount(container, stage.scenes.Playground.render as () => ReactNode, {
      controls: bag.controls,
      globals$: writable<StageGlobals>({}),
      colorScheme$: writable<"light" | "dark">("light"),
    });

    expect(reactRenderer.mode).toBe("args");
    expect(reactRenderer.capabilities).toEqual({ scopeLeaks: false });

    await session.flush?.();
    expect(commitCount).toBe(1);
    expect(container.querySelector("button")?.textContent).toBe("Save:0");

    // Idle flush resolves immediately without hanging
    await session.flush?.();
    expect(commitCount).toBe(1);

    // Setting identical values or reverting inside a batch does not trigger re-render
    bag.setFromHost({ label: "Save", disabled: false });
    await session.flush?.();
    expect(commitCount).toBe(1);

    batch(() => {
      bag.setFromHost({ label: "Transient" });
      bag.setFromHost({ label: "Save" });
    });
    await session.flush?.();
    expect(commitCount).toBe(1);

    // Batching two control changes produces a single commit
    batch(() => {
      bag.setFromHost({ label: "Submit", disabled: true });
    });
    await session.flush?.();
    expect(commitCount).toBe(2);
    const btn = container.querySelector("button");
    expect(btn?.textContent).toBe("Submit:0");
    expect(btn?.disabled).toBe(true);

    // Controlled writeback through controls
    bag.controls.label.set("FromControl");
    await session.flush?.();
    expect(onComponentWrite).toHaveBeenCalledWith("label", "FromControl");
    expect(container.querySelector("button")?.textContent).toBe("FromControl:0");

    session.dispose();
    // Double dispose and post-dispose flush are safe no-ops
    session.dispose();
    await session.flush?.();
    bag.dispose();
    expect(effectCleaned).toBe(true);
    expect(container.innerHTML).toBe("");
  });

  it("supports StrictMode and handles render errors without hanging flush()", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const container = document.createElement("div");
    const strictRenderer = createReactRenderer({ strictMode: true });
    const bag = createControlSignals({}, {});

    const Broken = (): never => {
      throw new Error("Boom in React");
    };

    const globals$ = writable<StageGlobals>({ theme: "light" });
    const colorScheme$ = writable<"light" | "dark">("light");
    const session = strictRenderer.mount(container, () => createElement(Broken), {
      controls: bag.controls,
      globals$,
      colorScheme$,
    });

    await session.flush?.();
    expect(container.innerHTML).toBe("");

    // Normal StrictMode mount exercises double-effect commit version check
    const strictContainer = document.createElement("div");
    const strictSchema = { label: ctrl.text("Hi") };
    const strictBag = createControlSignals(strictSchema, { label: "Hi" });
    let triggeredUpdate = false;
    const StrictComp = ({ label }: { label: string }) => {
      useEffect(() => {
        if (!triggeredUpdate) {
          triggeredUpdate = true;
          strictBag.setFromHost({ label: "Next" });
        }
      });
      return createElement("span", null, label);
    };
    const strictSession = strictRenderer.mount(
      strictContainer,
      (args) => createElement(StrictComp, args as { label: string }),
      { controls: strictBag.controls, globals$, colorScheme$ },
    );
    await strictSession.flush?.();
    expect(strictContainer.textContent).toBe("Next");
    strictSession.dispose();
    strictBag.dispose();

    // Also verify wrapper receives reactive globals and disposing while a flush is still pending resolves waiters cleanly
    const wrapContainer = document.createElement("div");
    const Wrapper = ({ children, globals }: { readonly children: ReactNode; readonly globals: StageGlobals }) =>
      createElement("section", { "data-wrapper": "true", "data-theme": String(globals.theme ?? "") }, children);
    const wrappedRenderer = createReactRenderer({ wrapper: Wrapper });
    const wrapSession = wrappedRenderer.mount(wrapContainer, () => createElement("span", null, "inside"), {
      controls: bag.controls,
      globals$,
      colorScheme$,
    });
    await wrapSession.flush?.();
    expect(wrapContainer.querySelector('section[data-wrapper="true"]')?.getAttribute("data-theme")).toBe("light");
    expect(wrapContainer.querySelector('section[data-wrapper="true"] span')?.textContent).toBe("inside");
    globals$.set({ theme: "dark" });
    await wrapSession.flush?.();
    expect(wrapContainer.querySelector('section[data-wrapper="true"]')?.getAttribute("data-theme")).toBe("dark");
    wrapSession.dispose();

    const container2 = document.createElement("div");
    const session2 = reactRenderer.mount(container2, () => createElement("div", null, "ok"), {
      controls: bag.controls,
      globals$,
      colorScheme$,
    });
    const pendingFlush = session2.flush?.();
    session2.dispose();
    await pendingFlush;
    bag.dispose();
  });
});
