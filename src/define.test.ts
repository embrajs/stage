import type { MountTarget, View } from "@embra/dom";
import type { Writable } from "@embra/reactivity";
import { describe, expect, it } from "vitest";
import { ctrl } from "./controls";
import { createDefineStage, isStageDefinition, validateStageModule } from "./define";
import { defineStage, domRenderer } from "./dom-renderer";
import type { Renderer } from "./types";

describe("defineStage type inference & validation", () => {
  it("supports mixed function scenes, select literal unions, and separate control schemas", () => {
    const mockButton = (_props: {
      label: Writable<string> | string;
      size: Writable<"sm" | "md" | "lg"> | "md";
    }): View => (() => document.createElement("button")) as unknown as View;

    const stage = defineStage({
      title: "Components/Button",
      layout: "centered",
      scenes: {
        Playground: {
          controls: {
            label: ctrl.text("Save"),
            disabled: ctrl.bool(false),
            size: ctrl.select(["sm", "md", "lg"] as const, "md"),
            count: ctrl.number(0, { min: 0, max: 100, step: 1 }),
          },
          render: ({ label, disabled, size, count }) => {
            const _l: Writable<string> = label;
            const _d: Writable<boolean> = disabled;
            const _s: Writable<"sm" | "md" | "lg"> = size;
            const _c: Writable<number> = count;
            void [_l, _d, _s, _c];
            // @ts-expect-error invalid select value
            size.set("xl");
            // @ts-expect-error non-existent control
            void (() => label.dispose);
            return mockButton({ label, size });
          },
        },
        Other: {
          controls: {
            mode: ctrl.select([1, 2] as const, 1),
          },
          render: (controls) => {
            const _m: Writable<1 | 2> = controls.mode;
            void _m;
            // @ts-expect-error keys must not leak across scenes
            void controls.label;
            return document.createElement("div");
          },
        },
        NoControlsObj: {
          render: (controls) => {
            // @ts-expect-error empty controls object has no keys
            void controls.label;
            return document.createElement("span");
          },
        },
        Disabled: () => mockButton({ label: "Disabled", size: "md" }),
      },
    });

    expect(isStageDefinition(stage)).toBe(true);
    expect(Object.keys(stage.scenes)).toEqual(["Playground", "Other", "NoControlsObj", "Disabled"]);
  });

  it("enforces renderer output type and parameter count/order", () => {
    const argsRenderer: Renderer<string, "args"> = {
      mode: "args",
      mount(_container, render, ctx) {
        const result: string = render({} as never, ctx.controls, {
          globals$: ctx.globals$,
          colorScheme$: ctx.colorScheme$,
        });
        void result;
        // @ts-expect-error args mode requires 3 parameters
        render({} as never);
        return { dispose() {} };
      },
    };

    const defineArgs = createDefineStage(argsRenderer);
    const argsStage = defineArgs({
      scenes: {
        A: {
          controls: {
            flag: ctrl.bool(true),
          },
          render: (args, controls, { globals$ }) => {
            const _a: boolean = args.flag;
            const _c: Writable<boolean> = controls.flag;
            const _g: unknown = globals$.get().theme;
            void [_a, _c, _g];
            // @ts-expect-error args is plain value, not Writable
            args.flag.set(false);
            return "ok";
          },
        },
        B: ({ globals$ }) => String(globals$.get().theme ?? "ok"),
        C: {
          // @ts-expect-error wrong return type
          render: () => 123,
        },
      },
    });
    expect(argsStage.scenes.B.render({}, {}, { globals$: { get: () => ({ theme: "dark" }) } })).toBe("dark");

    const badControlsRenderer: Renderer<MountTarget, "controls"> = {
      mode: "controls",
      mount(_container, render, ctx) {
        return {
          dispose: () => {
            // @ts-expect-error controls mode takes (controls, ctx), not (args, controls, ctx)
            void render({} as never, ctx.controls, { globals$: ctx.globals$, colorScheme$: ctx.colorScheme$ });
          },
        };
      },
    };
    void badControlsRenderer;
    expect(domRenderer.mode).toBe("controls");
  });

  it("validates stage module exports and scene constraints", () => {
    expect(validateStageModule(null, "a.stage.ts").ok).toBe(false);
    expect(validateStageModule({ default: {} }, "a.stage.ts").ok).toBe(false);

    const empty = defineStage({ scenes: {} });
    expect(validateStageModule({ default: empty }, "empty.stage.ts").ok).toBe(false);

    const badLayout = defineStage({ layout: "wide" as never, scenes: { A: () => null } });
    expect(validateStageModule({ default: badLayout }, "bad-layout.stage.ts").ok).toBe(false);

    const badSceneLayout = defineStage({ scenes: { A: { layout: "wide" as never, render: () => null } } });
    expect(validateStageModule({ default: badSceneLayout }, "bad-scene-layout.stage.ts").ok).toBe(false);

    const badViewport = defineStage({ viewport: -10, scenes: { A: () => null } });
    expect(validateStageModule({ default: badViewport }, "bad-vp.stage.ts").ok).toBe(false);

    const badSceneViewport = defineStage({
      scenes: { A: { viewport: { width: 0 }, render: () => null } },
    });
    expect(validateStageModule({ default: badSceneViewport }, "bad-scene-vp.stage.ts").ok).toBe(false);

    const badSlash = defineStage({ scenes: { "a/b": () => null } });
    const res = validateStageModule({ default: badSlash }, "slash.stage.ts");
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.errors[0].message).toContain('must not contain "/"');
    }

    const badCtrl = defineStage({
      scenes: {
        A: {
          controls: { x: { kind: "unknown" } as never },
          render: () => null,
        },
      },
    });
    expect(validateStageModule({ default: badCtrl }, "bad-ctrl.stage.ts").ok).toBe(false);

    const valid = defineStage({
      description: "  Primary button component  ",
      globals: { theme: "dark" },
      viewport: 375,
      scenes: {
        A: {
          description: "  Edge case check  ",
          layout: "padded",
          globals: { dir: "rtl" },
          viewport: { width: 390, height: 844 },
          controls: { text: ctrl.text("hi") },
          render: () => document.createElement("div"),
        },
        BlankDesc: {
          description: "   ",
          render: () => document.createElement("div"),
        },
      },
    });
    expect(validateStageModule({ default: valid }, "valid.stage.ts").ok).toBe(true);
    expect(valid.description).toBe("Primary button component");
    expect(valid.globals).toEqual({ theme: "dark" });
    expect(valid.viewport).toBe(375);
    expect(valid.scenes.A.description).toBe("Edge case check");
    expect(valid.scenes.BlankDesc.description).toBeUndefined();
    expect(valid.scenes.A.globals).toEqual({ dir: "rtl" });
    expect(valid.scenes.A.viewport).toEqual({ width: 390, height: 844 });

    const blankStageDesc = defineStage({
      description: "   ",
      scenes: { A: () => null },
    });
    expect(blankStageDesc.description).toBeUndefined();
  });
});
