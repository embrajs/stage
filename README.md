<div align="center">

<img width="128" src="https://raw.githubusercontent.com/embrajs/stage/main/assets/logo.svg" alt="@embra/stage">

# @embra/stage

Isolated component workbench for developing and verifying UI, built for AI agents.

[![Docs](https://img.shields.io/badge/Docs-read-%23fdf9f5)](https://embrajs.github.io/stage)
[![Build Status](https://github.com/embrajs/stage/actions/workflows/build.yml/badge.svg)](https://github.com/embrajs/stage/actions/workflows/build.yml)
[![npm-version](https://img.shields.io/npm/v/@embra/stage.svg)](https://www.npmjs.com/package/@embra/stage)
[![Coverage Status](https://embrajs.github.io/stage/coverage-badges/@embra/stage.svg)](https://embrajs.github.io/stage/coverage/)

</div>

## Features

- **Agent-first verification loop**: Agents can mount, exercise, and tear down components in a real browser to verify runtime behavior and catch resource leaks.
- **Effortless human-to-agent handoff**: Review UI visually, tweak state or viewport live, and pass the exact repro context back to an agent in one click.
- **True style and viewport isolation**: Workbench chrome never bleeds into your components, and scenes render in real document viewports so media queries and unstyled checks stay accurate.
- **Framework-agnostic by design**: Works with `@embra/dom`, React, or custom renderers side by side in the same workbench.
- **Fits your existing dev setup**: Mounts in any plain HTML page to reuse your own dev server, CSS pipeline, and HMR with no second build system.

## Install

```sh
npm add -D @embra/stage
```

| Entry Point          | Exports                                                                                                     | Notes                                             |
| -------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `@embra/stage`       | `createStage`, `defineStage`, `createDefineStage`, `defineTool`, `ctrl`, `domRenderer`, `isStageDefinition` | Core browser runtime + `@embra/dom` renderer      |
| `@embra/stage/tools` | `themeTool`, `backgroundTool`, `dirTool`, `localeTool`, `viewportTool`                                      | Built-in tree-shakable toolbar slot plugins       |
| `@embra/stage/react` | `defineStage`, `reactRenderer`, `createReactRenderer`, `ctrl`, `createDefineStage`                          | Optional peer deps: `react`, `react-dom` (`>=18`) |

## Quick Start

### 1. Host Entry (`stage.html` + `stage.ts`)

```html
<!doctype html>
<html lang="en">
  <body>
    <div id="app"></div>
    <script type="module" src="/stage.ts"></script>
  </body>
</html>
```

```ts
import { createStage } from "@embra/stage";
import { backgroundTool, dirTool, localeTool, themeTool, viewportTool } from "@embra/stage/tools";

const loadTheme = () => import("./stages/theme.css");

createStage({
  target: document.getElementById("app"),
  root: "stages", // Optional fixed root prefix stripped when deriving stage IDs
  brand: { title: "Acme UI" }, // Optional sidebar header (defaults to "Embra Stages" + Stage logo)
  layout: "centered", // Global default layout inherited by all stages & scenes
  stages: import.meta.glob("./stages/**/*.stage.{ts,tsx}"),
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
```

Keep `import.meta.glob` lazy (without `{ eager: true }`) so Shell windows never execute `.stage.*` modules. Stylesheets loaded via `themeTool` (`load`) or `setup` only execute in Canvas/Check frames and stay out of `g.theme=unstyled` when CSS code splitting is enabled; themes sharing the same `load` function switch live without reloading the iframe.

### 2. Define a DOM Stage (`stages/button.stage.ts`)

```ts
import { view } from "@embra/dom";
import { ctrl, defineStage } from "@embra/stage";

export default defineStage({
  title: "Components/Button",
  layout: "centered", // "padded" (default) | "centered" | "fullscreen"
  scenes: {
    Playground: {
      controls: {
        label: ctrl.text("Save"),
        disabled: ctrl.bool(false),
        size: ctrl.select(["sm", "md", "lg"] as const, "md"),
        count: ctrl.number(0, { min: 0, max: 100, step: 1 }),
      },
      render: ({ label, disabled, size, count }) =>
        view((s) =>
          s.h(
            "button",
            { type: "button", disabled, on: { click: () => count.set(count.get() + 1) } },
            label,
            " #",
            count,
            " (",
            size,
            ")",
          ),
        ),
    },
    Disabled: () => view((s) => s.h("button", { type: "button", disabled: true }, "Disabled")),
  },
});
```

### 3. Define a React Stage (`stages/react-button.stage.tsx`)

```tsx
import { ctrl, defineStage } from "@embra/stage/react";

export default defineStage({
  title: "Components/ReactButton",
  layout: "centered",
  scenes: {
    Playground: {
      controls: {
        label: ctrl.text("Save"),
        count: ctrl.number(0, { min: 0, max: 50, step: 1 }),
        disabled: ctrl.bool(false),
      },
      render: (args, controls) => (
        <button type="button" disabled={args.disabled} onClick={() => controls.count.set(args.count + 1)}>
          {args.label}:{args.count}
        </button>
      ),
    },
  },
});
```

### 4. Custom Renderers

Pass any `Renderer<TOutput, TMode>` (`mode: "controls" | "args"`) to `createDefineStage(renderer)` to integrate other frameworks alongside DOM and React stages in the same project.

## Controls

| Constructor                                   | Signal Type                 | URL Param (`&c.<key>=<value>`) & Behavior                         |
| --------------------------------------------- | --------------------------- | ----------------------------------------------------------------- |
| `ctrl.text(initial)`                          | `Writable<string>`          | Text input                                                        |
| `ctrl.bool(initial)`                          | `Writable<boolean>`         | Checkbox (`1` / `0` in URL)                                       |
| `ctrl.number(initial, { min?, max?, step? })` | `Writable<number>`          | Number input; adds range slider when both `min` and `max` are set |
| `ctrl.select(options, initial)`               | `Writable<Options[number]>` | Native `<select>` preserving literal/number option types          |

All control keys are strictly whitelisted against the active scene schema; non-default values sync via `history.replaceState`, and `Reset` restores defaults cleanly across reloads.

## URL Modes

| URL                                                           | Mode       | Behavior                                                                                                                                    |
| ------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `?stage=<id>&scene=<name>&g.<k>=<v>&w=<px>&h=<px>&c.<k>=<v>`  | **Shell**  | Default workbench UI with sidebar tree, sidebar preferences footer, configurable toolbar slots, fixed core actions, Controls & Diagnostics  |
| `?canvas=1&stage=<id>&scene=<name>&g.<k>=<v>&c.<k>=<v>`       | **Canvas** | Isolated scene in real document viewport with zero Shell UI or styles                                                                       |
| `?check=1&stage=<id>&filter=<substr>&g.<k>=<v>&w=<px>&h=<px>` | **Check**  | Sequential runner in visible non-zero iframes (`1024×768` default); writes JSON report to `<pre id="stage-report" data-stage-check="done">` |

In `?check=1`, `stage=button` matches only `stageId === "button"`, while a trailing slash (`stage=button/`) matches the directory prefix (`stageId.startsWith("button/")`). Scene names must not contain `/`.

## Agent & Automation API (`window.__EMBRA_STAGE__`)

Available in both Shell and Canvas windows (all methods return a `Promise`):

| Method                  | Semantics                                                                                                |
| ----------------------- | -------------------------------------------------------------------------------------------------------- |
| `list()`                | Discovers stages, scenes, control schemas, standalone Canvas URLs, and `fileErrors` in isolated frames   |
| `status()`              | Returns `{ stage, scene, globals, viewport, mounted, controls, errors, leakTracking, leakCount, leaks }` |
| `set(patch \| null)`    | Applies a partial control update (or `null` to reset defaults) and awaits frame settle                   |
| `mount()` / `unmount()` | Mounts/unmounts the active scene; `unmount()` finalizes `leakCount` and `leaks`                          |
| `check(options?)`       | Programmatic check runner matching `?check=1` report format                                              |

`leakTracking` probes whether `@embra/disposable/debug` tracking is active in the current build (`"active"` in dev for DOM stages, `"inactive"` in production builds where dev diagnostics are pruned, and `"not-applicable"` for React/non-scope renderers).

## Try Locally in This Repo

```sh
# Start the local Vite workbench with HMR over src/ (dev mode with active leak tracking)
npm run stage

# Or build & preview the production stage bundle
npm run stage:build && npm run stage:preview

# Run built-in browser verification reports
# http://localhost:5173/stage.html?check=1&stage=dom-demo
# http://localhost:5173/stage.html?check=1&stage=react-demo

# Run lint, type-check, 100%-coverage unit tests, and package build
npm run check

# Run headless Chromium verification across dev and production builds
npm run test:browser
```

## License

MIT @ [embrajs](https://github.com/embrajs)
