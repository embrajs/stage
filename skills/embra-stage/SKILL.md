---

name: embra-stage
description: Isolated component workbench for developing and verifying UI with @embra/stage. Use when setting up a stage workbench, authoring component scenes (@embra/dom, native DOM, or React), configuring toolbar tools, or verifying components and resource leaks in a browser.
---

# @embra/stage

For exact TypeScript signatures and JSDoc, read `node_modules/@embra/stage/dist/{index,tools,react}.d.mts`.

**Not provided** (do not invent or assume): no CLI (`embra-stage dev/build/check` does not exist — serve `stages/` directly with Vite or your existing dev server), no `story` / `stories` API (terms are `Stage` and `Scene`), no implicit `extends` config merging, no build-time AST prop extraction, no synchronous `window.__EMBRA_STAGE__` methods (all return `Promise`), no React `useEffect` leak tracking (`leakTracking` is `"not-applicable"` for React), no `/` allowed in scene names, and never pass `{ eager: true }` to `import.meta.glob`.

## Entry Points

| Entry Point          | Key Exports                                                                                                    | Notes                                                                               |
| -------------------- | -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `@embra/stage`       | `createStageApp`, `defineStage`, `createDefineStage`, `defineTool`, `ctrl`, `domRenderer`, `isStageDefinition` | Core runtime + DOM renderer (`@embra/dom` `View`, native `Node`, `{ el, dispose }`) |
| `@embra/stage/tools` | `themeTool`, `backgroundTool`, `dirTool`, `localeTool`, `viewportTool`                                         | Tree-shakable toolbar slot plugins                                                  |
| `@embra/stage/react` | `defineStage`, `reactRenderer`, `createReactRenderer`, `ctrl`, `createDefineStage`                             | Optional peer deps: `react`, `react-dom` (`>=18`)                                   |
| `@embra/stage/vite`  | `stagePlugin`                                                                                                  | Optional Vite plugin (`vite >=8`) extracting static sidebar metadata & HMR          |

## Core Model & Contracts

- **Standalone `stages/` root**: Keep `stages/index.html`, `stages/main.ts`, optional `stages/vite.config.ts`, and `*.stage.{ts,tsx}` decoupled from your production app; serve with `vite stages`.
- **4-level config cascade**: `Global (createStageApp)` -> `Stage (defineStage)` -> `Scene` -> `URL / Interactive`. Put shared `layout`, `viewport`, `setup`, `toolbar`, and React wrappers once in `stages/main.ts` (or `stages/define-stage.tsx`) — never repeat them per stage.
- **Lazy stage discovery & `@embra/stage/vite`**: Keep `import.meta.glob("./**/*.stage.ts")` (or `.{ts,tsx}`) lazy (without `{ eager: true }`) so Shell windows never import or execute component code. Add `stagePlugin()` from `@embra/stage/vite` in `stages/vite.config.ts` to extract static stage `title`/`description`/`scenes` at build & dev time (zero sidebar flash, HMR updates, and unopened chunks stay completely unloaded).
- **Three URL modes on the same page**: `/` (Shell workbench in ShadowRoot), `?canvas=1` (isolated scene in real document viewport), `?check=1` (sequential check runner writing `#stage-report[data-stage-check="done"]`).
- **Focused scene discipline & real boundaries**: When adding or changing a component, add or update its `*.stage.{ts,tsx}` with concise `description` metadata (stage = component design intent; scene = edge-case/verification notes) covering 3 tiers — `Overview` (compact matrix of live states/variants for visual QA), `Playground` (interactive `controls`), and targeted edge-case scenes (empty, boundary/truncation thresholds, long/unbreakable text, error/nested states, dark/light, and narrow/compact `viewport` breakpoints).
- **Use real workbench capabilities**: Drive responsive layouts via scene `viewport` overrides (e.g. `viewport: 580`, `{ width: 300, height: 480 }`) + `width: "100%"` + canvas drag-resize instead of fake `width` sliders; inherit themes from `ctx.globals$` / `ctx.colorScheme$` instead of duplicate `theme` controls; include `stages/` in `tsconfig.json` so stage files stay strictly type-checked.

## Controls (`ctrl`)

| Constructor                                   | Signal Type                 | URL Param (`&c.<key>=<value>`) & UI                               |
| --------------------------------------------- | --------------------------- | ----------------------------------------------------------------- |
| `ctrl.text(initial)`                          | `Writable<string>`          | Text input                                                        |
| `ctrl.bool(initial)`                          | `Writable<boolean>`         | Switch (`1` / `0` in URL)                                         |
| `ctrl.number(initial, { min?, max?, step? })` | `Writable<number>`          | Number input; adds range slider when both `min` and `max` are set |
| `ctrl.select(options, initial)`               | `Writable<Options[number]>` | Native `<select>` preserving literal/number option types          |

Control keys are strictly whitelisted against the active scene schema; non-default values sync to the URL via `history.replaceState`, and **Reset** restores defaults cleanly across reloads.

## Detailed Guides (Read Only What Applies)

- **[DOM, `@embra/dom` & Custom Renderers](references/dom.md)** — Authoring `*.stage.ts` for `@embra/dom` (`*.view.ts`), native DOM, Web Components, stage/scene overrides, reactive `ctx.globals$` / `ctx.colorScheme$`, and `createDefineStage(renderer)`.
- **[React (`@embra/stage/react`)](references/react.md)** — Authoring `*.stage.tsx` in `"args"` mode, shared providers via `createReactRenderer` (`stages/define-stage.tsx`), and React leak-tracking semantics.
- **[Workbench Setup & Toolbar](references/workbench.md)** — Bootstrapping `stages/`, `@embra/stage/vite` (`stagePlugin`), `createStageApp` options, `setup(ctx)`, `@embra/stage/tools` (`themeTool`, `backgroundTool`, `dirTool`, `localeTool`, `viewportTool`), `StageIcon`, and custom `defineTool`.
- **[Browser Verification & Agent Handoff](references/verification.md)** — Running `?check=1` and `window.__EMBRA_STAGE__`, dev vs prod `leakTracking`, `?canvas=1` visual QA, and reproducing **Copy for Agent** reports.
