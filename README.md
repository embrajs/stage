<div align="center">

<img width="128" src="https://raw.githubusercontent.com/embrajs/stage/main/assets/logo.svg" alt="@embra/stage">

# @embra/stage

Isolated component workbench for developing and verifying UI, built for AI agents.

[![Docs](https://img.shields.io/badge/Docs-read-%23fdf9f5)](https://embrajs.github.io/stage)
[![Embra Stages](https://raw.githubusercontent.com/embrajs/stage/main/assets/badge.svg)](https://embrajs.github.io/stage/stages/)
[![Build Status](https://github.com/embrajs/stage/actions/workflows/build.yml/badge.svg)](https://github.com/embrajs/stage/actions/workflows/build.yml)
[![npm-version](https://img.shields.io/npm/v/@embra/stage.svg)](https://www.npmjs.com/package/@embra/stage)
[![Coverage Status](https://embrajs.github.io/stage/coverage-badges/@embra/stage.svg)](https://embrajs.github.io/stage/coverage/)

</div>

## Features

- **Agent-first verification loop**: Agents can mount, exercise, and tear down components in a real browser to verify runtime behavior and catch resource leaks.
- **Effortless human-to-agent handoff**: Review UI visually, tweak state or viewport live, and pass the exact repro context back to an agent in one click.
- **True style and viewport isolation**: Workbench chrome never bleeds into your components, and scenes render in real document viewports so media queries and unstyled checks stay accurate.
- **Framework-agnostic by design**: Works with `embra/dom`, React, or custom renderers side by side in the same workbench.
- **Fits your existing dev setup**: Mounts in any plain HTML page to reuse your own dev server, CSS pipeline, and HMR with no second build system.

## Install

```sh
npm add -D @embra/stage
```

| Entry Point          | Exports                                                                                                        | Notes                                                                                    |
| -------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `@embra/stage`       | `createStageApp`, `defineStage`, `createDefineStage`, `defineTool`, `ctrl`, `domRenderer`, `isStageDefinition` | Core browser runtime + DOM renderer (native Node / `{ el, dispose }` / `embra/dom` View) |
| `@embra/stage/tools` | `themeTool`, `backgroundTool`, `dirTool`, `localeTool`, `viewportTool`                                         | Built-in tree-shakable toolbar slot plugins                                              |
| `@embra/stage/react` | `defineStage`, `reactRenderer`, `createReactRenderer`, `ctrl`, `createDefineStage`                             | Optional peer deps: `react`, `react-dom` (`>=18`)                                        |

## Quick Start

Start by setting up a standalone workbench inside `stages/` (`stages/index.html` + `stages/main.ts`), then add minimal `*.stage.ts` files for your components.

### 1. Workbench Entry (`stages/index.html` + `stages/main.ts`)

```html
<!doctype html>
<html lang="en">
  <body>
    <div id="app"></div>
    <script type="module" src="./main.ts"></script>
  </body>
</html>
```

```ts
import { createStageApp } from "@embra/stage";
import { backgroundTool, dirTool, localeTool, themeTool, viewportTool } from "@embra/stage/tools";

const loadTheme = () => import("../src/theme.css");

const app = createStageApp({
  layout: "centered",
  stages: import.meta.glob("./**/*.stage.ts"),
  toolbar: {
    start: [
      [
        themeTool([
          { id: "auto", label: "Auto", icon: "eclipse", light: "light", dark: "dark" },
          { id: "light", label: "Light", icon: "sun", load: loadTheme },
          { id: "dark", label: "Dark", icon: "moon", load: loadTheme },
          { id: "unstyled", label: "Unstyled", icon: "ban" },
        ]),
        backgroundTool([
          { id: "default", label: "Default" },
          { id: "grid", label: "Grid", grid: true },
        ]),
      ],
      [
        dirTool(),
        localeTool({
          options: [
            { value: "en", label: "EN" },
            { value: "zh", label: "中文" },
          ],
        }),
      ],
    ],
    center: [viewportTool()],
  },
});

app.mount("#app");
```

Keep `import.meta.glob` lazy (without `{ eager: true }`) so Shell windows never execute component code.

### 2. Write a Stage (`stages/button.stage.ts`)

Stage files focus on your component scenes and controls—global `layout`, theme stylesheets, `setup`, and toolbar state are inherited automatically from `stages/main.ts`:

```ts
import { view } from "embra/dom";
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

`defineStage` from `@embra/stage` mounts any `embra/dom` `View`, native DOM `Node` (including Web Components), or plain `{ el, dispose }` object. Scene controls are reactive signals passed into `render(controls, ctx)`. For React components, see [React (`@embra/stage/react`)](#react-embrastagereact).

### 3. Run & Verify

- Serve `stages/` with its own dev root (`npx vite stages`, or a `"stage": "vite stages"` script in `package.json`) so the workbench stays completely decoupled from your app's production entry and build config. Open `http://localhost:5173/` to inspect scenes interactively (add an optional `stages/vite.config.ts` only if you need custom Vite plugins/aliases or standalone `vite build stages`).
- Visit `http://localhost:5173/?check=1` (or call `await window.__EMBRA_STAGE__.check()`) in a browser to run automated mount, error, and leak verification across all stages.

## Global Configuration

Shared defaults belong in `createStageApp(config)` (separated cleanly from `app.mount(target)`), following a 4-level cascade:

```text
Global (createStageApp)  ->  Stage (defineStage)  ->  Scene  ->  URL / Interactive
```

| Option      | Type                                       | Description                                                                                                                        |
| ----------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `stages`    | `Readonly<Record<string, StageLoader>>`    | Lazy module map, typically `import.meta.glob("./**/*.stage.{ts,tsx}")`                                                             |
| `root`      | `string`                                   | Optional prefix stripped when deriving stage IDs (for stages stored outside `stages/`)                                             |
| `brand`     | `{ title?, logo?, href? }`                 | Sidebar top brand header (defaults to `"Embra Stages"` + Stage logo; `logo: null` hides)                                           |
| `layout`    | `"padded" \| "centered" \| "fullscreen"`   | Default container layout inherited by all stages & scenes (defaults to `"padded"`)                                                 |
| `viewport`  | `number \| { width?, height? }`            | Default canvas viewport size when no URL override is present                                                                       |
| `setup`     | `(ctx: StageCanvasContext) => SetupResult` | Global Canvas/Check setup (`ctx.scope` is owned by the canvas host and excluded from scene leak tracking); may return a `Disposer` |
| `toolbar`   | `{ start?, center?, end? }`                | Toolbar slots populated with `@embra/stage/tools` or custom `defineTool` entries                                                   |
| `timeoutMs` | `number`                                   | Per-phase timeout for discovery, load, mount, and unmount checks                                                                   |

`app.mount(target)` accepts an `HTMLElement`, a CSS selector `string` (such as `"#app"`), or `null` (headless Check/test usage), returning `Promise<StageGlobalApi>`.

### Shared Canvas Setup (`setup`)

Use `setup(ctx)` in `createStageApp` for one-time environment setup needed by all stages—such as loading base stylesheets, fonts, icons, or initializing i18n—instead of importing or calling setup in every `.stage.*` file. It runs only in Canvas and Check iframes, executes before `LeakTracker` begins tracking the scene, and accepts an optional cleanup `Disposer`:

```ts
const app = createStageApp({
  stages: import.meta.glob("./**/*.stage.ts"),
  setup: async (ctx) => {
    await import("../src/base.css");
    ctx.document.documentElement.dataset.app = "acme";
    return () => {
      delete ctx.document.documentElement.dataset.app;
    };
  },
});

app.mount("#app");
```

### Build-time Stage Metadata (`@embra/stage/vite`)

Without a Vite plugin, the Shell discovers stage titles, descriptions, and scene names lazily via isolated frames. Add `stagePlugin()` in `stages/vite.config.ts` to extract static metadata at build/dev time with zero runtime execution—rendering the full sidebar immediately, hot-updating on edits in dev, and ensuring unopened stage chunks are never downloaded until selected:

```ts
// stages/vite.config.ts
import { defineConfig } from "vite";
import { stagePlugin } from "@embra/stage/vite";

export default defineConfig({
  base: "./",
  plugins: [stagePlugin()],
});
```

## Toolbar & Built-in Tools (`@embra/stage/tools`)

Configure `toolbar: { start?, center?, end? }` in `createStageApp` using built-in tools or custom `defineTool` entries:

- Nested arrays within a slot automatically render a `1px` divider between groups.
- **Two-tier responsive layout**: Narrow viewports first switch compact-capable controls (`viewportTool`) into compact `<select>` menus, then overflow lower-priority user tools into a native `⋯` Top Layer popover menu without horizontal scrollbars.
- **Fixed right core area**: Consistently keeps the silent-by-default diagnostics badge (hidden while healthy and mounted; clicks through to Inspector on errors, leaks, or unmounted state), isolated Canvas link (`↗`), **Copy for Agent**, and the Inspector toggle.
- **Shell theme vs Canvas theme**: The sidebar footer **Settings** (`⚙`) stores the workbench Shell appearance (`system / light / dark`) in `localStorage` and stays decoupled from explicit Canvas themes so you can inspect dark components inside a light workbench or vice versa.

| Tool             | Global Key / URL   | Built-in Behavior                                                                                                                                                                                                                                                                                                                                                                                                  |
| ---------------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `themeTool`      | `g.theme=<id>`     | Supports `"light"` / `"dark"` / custom themes / unstyled entries, plus `"auto"` (`{ id: "auto", light, dark }` or `themeTool({ auto: true })`) which follows Shell `colorScheme$` inside the workbench and OS `prefers-color-scheme` in standalone Canvas/Check. Themes sharing the same `load` function switch live without reloading the iframe; switching to/from `unstyled` or another `load` reloads cleanly. |
| `backgroundTool` | `g.bg=<id>`        | Applies solid canvas backdrops (`value`) or checkerboard transparency grids (`grid: true`); renders as a single toggle button when configured with 2 items (`default` + `grid`).                                                                                                                                                                                                                                   |
| `dirTool`        | `g.dir=ltr \| rtl` | Toggles `<html dir>` live                                                                                                                                                                                                                                                                                                                                                                                          |
| `localeTool`     | `g.locale=<id>`    | Sets `<html lang>` (optional `setLangAttr`) and runs an async `apply(locale, ctx)` hook                                                                                                                                                                                                                                                                                                                            |
| `viewportTool`   | `w=<px>&h=<px>`    | Renders segmented preset pills + live measured `width×height` readout; collapses to a compact `<select>` on narrow widths (`priority: 10`).                                                                                                                                                                                                                                                                        |

### Icons (`StageIcon`) & Custom Tools (`defineTool`)

Built-in tools accept `icon?: StageIcon | null` (`null` omits the trigger icon; option icons are opt-in when specified on entries):

- **Built-in icon names**: `"eclipse"`, `"sun"`, `"moon"`, `"ban"`, `"palette"`, `"grid"`, `"swatch"`, `"globe"`, `"monitor"`, `"arrow-left-right"`
- **Custom icons**: Inline `"<svg...>"` markup string (inherits `currentColor`), image URL, DOM `Node`, or `() => Node`

Build custom toolbar plugins with `defineTool` and `ctx.ui` (`button`, `toggle`, `select`, `segmented`, `readout`):

```ts
import { defineTool } from "@embra/stage";

const zoomTool = defineTool<string>({
  id: "zoom",
  label: "Zoom",
  initial: "100%",
  parse: (raw) => (raw === "100%" || raw === "150%" ? { ok: true, value: raw } : { ok: false }),
  apply: (zoom, ctx) => {
    ctx.document.body.style.zoom = zoom;
    return () => {
      ctx.document.body.style.zoom = "";
    };
  },
  render: (ctx) =>
    ctx.ui.select({
      value$: ctx.value$,
      heading: "Zoom",
      options: [
        { value: "100%", label: "100%" },
        { value: "150%", label: "150%" },
      ],
      ariaLabel: "Zoom",
      onChange: ctx.set,
    }),
});
```

## Controls

| Constructor                                   | Signal Type                 | URL Param (`&c.<key>=<value>`) & Behavior                         |
| --------------------------------------------- | --------------------------- | ----------------------------------------------------------------- |
| `ctrl.text(initial)`                          | `Writable<string>`          | Text input                                                        |
| `ctrl.bool(initial)`                          | `Writable<boolean>`         | Switch (`1` / `0` in URL)                                         |
| `ctrl.number(initial, { min?, max?, step? })` | `Writable<number>`          | Number input; adds range slider when both `min` and `max` are set |
| `ctrl.select(options, initial)`               | `Writable<Options[number]>` | Native `<select>` preserving literal/number option types          |

All control keys are strictly whitelisted against the active scene schema; non-default values sync via `history.replaceState`, and **Reset** restores defaults cleanly across reloads.

## Stage & Scene Overrides

Most stages should only specify `title`, `scenes`, and `controls` (plus optional `description` for component design intent on the stage or scene-specific notes on a scene). Override global defaults on a specific stage or scene only when that component genuinely requires a different environment:

```ts
import { derived } from "embra";
import { defineStage } from "@embra/stage";
import { AppShell } from "../src/app-shell.view";
import { BrandMark } from "../src/brand-mark.view";

export default defineStage({
  title: "Shell/Header",
  layout: "fullscreen", // Override global layout for this stage
  viewport: 390, // Override default iframe width for this stage
  scenes: {
    MobileShell: (ctx) =>
      AppShell({
        colorScheme$: ctx.colorScheme$,
        locale$: derived(ctx.globals$, (g) => String(g.locale ?? "en")),
      }),
    TransparentBrand: {
      layout: "centered",
      globals: { bg: "grid" }, // Enable checkerboard grid by default for this scene
      render: () => BrandMark(),
    },
  },
});
```

Shorthand scene functions receive `(ctx)` directly (`ctx.globals$` and `ctx.colorScheme$` are reactive `Readable` values), while scene objects pass `(controls, ctx)` in DOM stages (`(args, controls, ctx)` in React stages). Optional `description` strings are also exposed through `window.__EMBRA_STAGE__.list()` for AI agents—stage descriptions appear on demand via the sidebar info tooltip, and scene descriptions render at the top of the Inspector when present.

## React (`@embra/stage/react`)

`@embra/stage/react` supports React `>=18` (`react` and `react-dom` as optional peer dependencies). Include `.stage.tsx` files in `stages/main.ts` (`import.meta.glob("./**/*.stage.{ts,tsx}")`). React stages run in `"args"` mode, where `render(args, controls, ctx)` receives plain snapshot values in `args` alongside the raw `controls` signals and `ctx`:

```tsx
// stages/button.stage.tsx
import { ctrl, defineStage } from "@embra/stage/react";
import { Button } from "../src/Button";

export default defineStage({
  title: "Components/Button",
  scenes: {
    Overview: () => (
      <div style={{ display: "flex", gap: "12px" }}>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button disabled>Disabled</Button>
      </div>
    ),
    Playground: {
      controls: {
        label: ctrl.text("Save"),
        variant: ctrl.select(["primary", "secondary"] as const, "primary"),
        disabled: ctrl.bool(false),
      },
      render: ({ label, variant, disabled }) => (
        <Button variant={variant} disabled={disabled}>
          {label}
        </Button>
      ),
    },
  },
});
```

### Shared React Wrapper (`createReactRenderer`)

For React projects that need global providers (theme, router, i18n, portal container), define a single project-local helper (e.g. `stages/define-stage.tsx`) instead of repeating providers in every `.stage.tsx` file:

```tsx
// stages/define-stage.tsx
import { createDefineStage } from "@embra/stage";
import { createReactRenderer, ctrl } from "@embra/stage/react";
import { ThemeProvider } from "../src/theme-provider";

const renderer = createReactRenderer({
  strictMode: true,
  wrapper: ({ globals, children }) => (
    <ThemeProvider theme={String(globals.theme ?? "light")} locale={String(globals.locale ?? "en")}>
      {children}
    </ThemeProvider>
  ),
});

export const defineStage = createDefineStage(renderer);
export { ctrl };
```

Individual React stages then import `{ ctrl, defineStage }` from `"./define-stage"` and render components directly without wrapper boilerplate.

## Custom Renderers

Pass any `Renderer<TOutput, TMode>` (`mode: "controls" | "args"`) to `createDefineStage(renderer)` to integrate other frameworks alongside DOM and React stages in the same workbench.

## URL Modes & Agent Verification

| URL                                                           | Mode       | Behavior                                                                                                                                    |
| ------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `?stage=<id>&scene=<name>&g.<k>=<v>&w=<px>&h=<px>&c.<k>=<v>`  | **Shell**  | Default workbench UI with sidebar tree, Settings popover, configurable toolbar slots, fixed core actions, Controls & Diagnostics            |
| `?canvas=1&stage=<id>&scene=<name>&g.<k>=<v>&c.<k>=<v>`       | **Canvas** | Isolated scene in real document viewport with zero Shell UI or styles                                                                       |
| `?check=1&stage=<id>&filter=<substr>&g.<k>=<v>&w=<px>&h=<px>` | **Check**  | Sequential runner in visible non-zero iframes (`1024×768` default); writes JSON report to `<pre id="stage-report" data-stage-check="done">` |

In `?check=1`, `stage=button` matches only `stageId === "button"`, while a trailing slash (`stage=button/`) matches the directory prefix (`stageId.startsWith("button/")`). Scene names must not contain `/`.

### `window.__EMBRA_STAGE__`

Available in both Shell and Canvas windows (all methods return a `Promise`):

| Method                  | Semantics                                                                                                |
| ----------------------- | -------------------------------------------------------------------------------------------------------- |
| `list()`                | Discovers stages, scenes, control schemas, standalone Canvas URLs, and `fileErrors` in isolated frames   |
| `status()`              | Returns `{ stage, scene, globals, viewport, mounted, controls, errors, leakTracking, leakCount, leaks }` |
| `set(patch \| null)`    | Applies a partial control update (or `null` to reset defaults) and awaits frame settle                   |
| `mount()` / `unmount()` | Mounts/unmounts the active scene; `unmount()` finalizes `leakCount` and `leaks`                          |
| `check(options?)`       | Programmatic check runner matching `?check=1` report format                                              |

`leakTracking` probes whether `embra/debug` tracking is active in the current build (`"active"` in dev for DOM stages, `"inactive"` in production builds where dev diagnostics are pruned, and `"not-applicable"` for React/non-scope renderers). In the Shell UI, runtime errors are captured automatically and surface in the top-right badge and **Diagnostics** panel; use the header mount/unmount toggle in **Diagnostics** to settle and inspect leak snapshots interactively, or **Copy for Agent** in the toolbar to export the current state and repro links.

## Design Contracts

- **Configure shared defaults once**: Put `layout`, `viewport`, base `setup`, `toolbar`, and React wrappers in `stages/main.ts` (and a shared `createReactRenderer` module)—avoid repeating them per stage.
- **Keep `import.meta.glob` lazy**: Do not pass `{ eager: true }`, so Shell frames stay completely isolated from component modules.
- **Isolate optional theme CSS**: Load optional stylesheets via `themeTool` (`load`) or `setup` so `?canvas=1&g.theme=unstyled` stays unpolluted when CSS code splitting is enabled.
- **Keep scene names path-safe**: Scene keys must not contain `/` because URLs and `?check=1` reports address scenes by `${stageId}/${sceneName}`.
- **Verify leaks in dev builds**: Production builds prune dev-only scope tracking (`leakTracking: "inactive"`), so run `?check=1` or `test:browser` against dev builds for leak verification.

## Local Development

```sh
# Start the local Vite workbench (`vite stages`) in dev mode with active leak tracking
npm run stage

# Or build & preview the production stage bundle
npm run stage:build && npm run stage:preview

# Run built-in browser verification reports
# http://localhost:5173/?check=1&stage=dom-demo
# http://localhost:5173/?check=1&stage=react-demo

# Run lint, type-check, 100%-coverage unit tests, and package build
npm run check

# Run headless Chromium verification across dev and production builds
npm run test:browser
```

## License

MIT @ [embrajs](https://github.com/embrajs)
