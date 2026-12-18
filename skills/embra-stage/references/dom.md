# DOM, `@embra/dom` & Custom Renderers

`defineStage` exported from `@embra/stage` uses `domRenderer` (`mode: "controls"`, `capabilities: { scopeLeaks: true }`). It mounts any `@embra/dom` `View`, native DOM `Node` (including Web Components), or plain `{ el, dispose }` object.

## Scene Signatures

- **Shorthand function** (no `controls`): `SceneName: (ctx) => MountTarget` — receives `(ctx)` directly (not `(_, ctx)`).
- **Scene object**: `{ description?, controls?, layout?, viewport?, globals?, render: (controls, ctx) => MountTarget }` — `controls` are `@embra/reactivity` `Writable<T>` signals; `ctx.globals$` (`Readable<StageGlobals>`) and `ctx.colorScheme$` (`Readable<"light" | "dark">`) are reactive.

## Idiomatic `@embra/dom` Stage

Follow Embra's file-naming convention (`*.view.ts` for `@embra/dom` view components). Keep per-stage config minimal — inherit `layout`, theme CSS, and `setup` from `stages/main.ts`:

```ts
// stages/button.stage.ts
import { view } from "@embra/dom";
import { ctrl, defineStage } from "@embra/stage";
import { Button } from "../src/button.view";

export default defineStage({
  title: "Components/Button",
  scenes: {
    Overview: () =>
      view((s) =>
        s.h(
          "div",
          { style: { display: "flex", gap: "12px" } },
          s.h(Button({ label: "Primary", variant: "primary" })),
          s.h(Button({ label: "Secondary", variant: "secondary" })),
          s.h(Button({ label: "Disabled", disabled: true })),
        ),
      ),
    Playground: {
      controls: {
        label: ctrl.text("Save"),
        variant: ctrl.select(["primary", "secondary"] as const, "primary"),
        disabled: ctrl.bool(false),
      },
      render: ({ label, variant, disabled }) => Button({ label, variant, disabled }),
    },
  },
});
```

## Stage & Scene Overrides + Reactive `ctx`

Override `layout`, `viewport`, or `globals` on a stage or scene only when that component genuinely requires a different environment. Add optional `description` on a stage to record component design intent (shown on demand via the sidebar info tooltip and exposed in `list()`) or on a scene for targeted edge-case notes (shown at the top of the Inspector). Pass pure `derived()` signals directly without wrapping in a redundant `view()` or `s.use()` (they auto-disconnect when unobserved):

```ts
// stages/shell/header.stage.ts
import { derived } from "@embra/reactivity";
import { defineStage } from "@embra/stage";
import { AppShell } from "../src/app-shell.view";
import { BrandMark } from "../src/brand-mark.view";

export default defineStage({
  title: "Shell/Header",
  layout: "fullscreen",
  viewport: 390,
  scenes: {
    MobileShell: (ctx) =>
      AppShell({
        colorScheme$: ctx.colorScheme$,
        locale$: derived(ctx.globals$, (g) => String(g.locale ?? "en")),
      }),
    TransparentBrand: {
      layout: "centered",
      globals: { bg: "grid" },
      render: () => BrandMark(),
    },
  },
});
```

## Native DOM & Web Components

- Static scenes can return any native `Node` (`HTMLElement`, custom element, `DocumentFragment`) directly.
- When subscribing to `controls`, `ctx.globals$`, or DOM listeners without `@embra/dom`, return `{ el, dispose }` (or group cleanups with `scope()` from `@embra/disposable`) so `unmount()` removes every subscription cleanly under `LeakTracker`:

```ts
import { scope } from "@embra/disposable";
import { ctrl, defineStage } from "@embra/stage";

export default defineStage({
  title: "Components/Badge",
  scenes: {
    Playground: {
      controls: { text: ctrl.text("New") },
      render: ({ text }) => {
        const badge = document.createElement("app-badge");
        const dispose = scope([
          text.subscribe((value) => {
            badge.textContent = value;
          }),
        ]);
        return { el: badge, dispose };
      },
    },
  },
});
```

## Custom Renderers (`createDefineStage`)

Integrate another UI framework alongside DOM and React stages in the same workbench by implementing `Renderer<TOutput, "controls" | "args">`:

```ts
import { createDefineStage, type Renderer } from "@embra/stage";

const customRenderer: Renderer<MyComponentOutput, "controls"> = {
  mode: "controls",
  capabilities: { scopeLeaks: false },
  mount(container, render, ctx) {
    const instance = mountCustom(
      container,
      render(ctx.controls, { globals$: ctx.globals$, colorScheme$: ctx.colorScheme$ }),
    );
    return {
      dispose: () => instance.destroy(),
      flush: () => instance.flush(),
    };
  },
};

export const defineStage = createDefineStage(customRenderer);
```

## Common Mistakes

- `❌` `MobileShell: (_, ctx) => ...` on a shorthand scene -> `✅` `MobileShell: (ctx) => ...` (shorthand receives `ctx` directly).
- `❌` `render: (ctx) => ...` on a scene object without `controls` -> `✅` scene objects always receive `(controls, ctx)` (`render: (_controls, ctx) => ...`).
- `❌` Faking `width` or `theme` controls inside `Playground` -> `✅` use scene `viewport` overrides + `width: "100%"` + canvas resize handle, and consume `ctx.globals$` / `ctx.colorScheme$`.
- `❌` `s.h("div", Button(...))` inside `view()` -> `✅` `s.h("div", s.h(Button(...)))` (always adopt child `View`s).
- `❌` Subscribing to `controls` on a plain `HTMLElement` and returning the raw node -> `✅` return `{ el, dispose }` so subscriptions tear down cleanly on unmount.
- `❌` Repeating `layout: "centered"` or base CSS imports in every stage -> `✅` configure once in `stages/main.ts`.
