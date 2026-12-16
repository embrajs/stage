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

- **Zero CLI, pure browser ESM**: Plugs directly into your existing bundler (such as Vite) with a single entry point and `"sideEffects": false`.
- **Isolated Shell & Canvas**: Shell UI renders inside a `ShadowRoot` with inline styles and zero user module execution; scenes mount inside an isolated same-origin iframe or standalone `?canvas=1` viewport.
- **First-class `@embra/dom` & React support**: Fine-grained `Writable` control signals for `@embra/dom`, batched `args` + controlled writeback for React (`@embra/stage/react`), and `createDefineStage(renderer)` for custom frameworks.
- **Built-in agent verification**: Run `?check=1` or `window.__EMBRA_STAGE__` to capture runtime errors, unhandled rejections, `ResizeObserver` first-layout behavior, and `@embra/disposable` scope leaks across dev and production builds.

## Install

```sh
npm add -D @embra/stage
```

| Entry Point          | Exports                                                                                       | Notes                                             |
| -------------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `@embra/stage`       | `createStage`, `defineStage`, `createDefineStage`, `ctrl`, `domRenderer`, `isStageDefinition` | Core browser runtime + `@embra/dom` renderer      |
| `@embra/stage/react` | `defineStage`, `reactRenderer`, `createReactRenderer`, `ctrl`, `createDefineStage`            | Optional peer deps: `react`, `react-dom` (`>=18`) |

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

createStage({
  target: document.getElementById("app"),
  root: "stages", // Optional fixed root prefix stripped when deriving stage IDs
  stages: import.meta.glob("./stages/**/*.stage.{ts,tsx}"),
  envs: [
    { id: "unstyled", label: "Unstyled" },
    { id: "light", label: "Light", load: () => import("./stages/theme.css") },
    {
      id: "dark",
      label: "Dark",
      load: () => import("./stages/theme.css"),
      attrs: { "data-theme": "dark" },
    },
    { id: "rtl", label: "RTL", load: () => import("./stages/theme.css"), attrs: { dir: "rtl" } },
  ],
});
```

Keep `import.meta.glob` lazy (without `{ eager: true }`) so Shell windows never execute `.stage.*` modules. Environment stylesheets loaded via `env.load()` stay out of `env=unstyled` when CSS code splitting is enabled.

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

| URL                                                          | Mode       | Behavior                                                                                                                                    |
| ------------------------------------------------------------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `?stage=<id>&scene=<name>&env=<id>&w=<px>&h=<px>&c.<k>=<v>`  | **Shell**  | Default workbench UI with sidebar tree, toolbar presets, resizable iframe, Controls, Diagnostics, and **Copy for Agent**                    |
| `?canvas=1&stage=<id>&scene=<name>&env=<id>&c.<k>=<v>`       | **Canvas** | Isolated scene in real document viewport with zero Shell UI or styles                                                                       |
| `?check=1&stage=<id>&filter=<substr>&env=<id>&w=<px>&h=<px>` | **Check**  | Sequential runner in visible non-zero iframes (`1024×768` default); writes JSON report to `<pre id="stage-report" data-stage-check="done">` |

In `?check=1`, `stage=button` matches only `stageId === "button"`, while a trailing slash (`stage=button/`) matches the directory prefix (`stageId.startsWith("button/")`). Scene names must not contain `/`.

## Agent & Automation API (`window.__EMBRA_STAGE__`)

Available in both Shell and Canvas windows (all methods return a `Promise`):

| Method                  | Semantics                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| `list()`                | Discovers stages, scenes, control schemas, standalone Canvas URLs, and `fileErrors` in isolated frames |
| `status()`              | Returns `{ stage, scene, env, viewport, mounted, controls, errors, leakTracking, leakCount, leaks }`   |
| `set(patch \| null)`    | Applies a partial control update (or `null` to reset defaults) and awaits frame settle                 |
| `mount()` / `unmount()` | Mounts/unmounts the active scene; `unmount()` finalizes `leakCount` and `leaks`                        |
| `check(options?)`       | Programmatic check runner matching `?check=1` report format                                            |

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
