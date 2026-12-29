# Workbench Setup & Toolbar (`@embra/stage/tools`)

## Standalone `stages/` Setup

Keep the workbench isolated inside `stages/` and never couple `/stages/` into your production app entry or build config:

```text
stages/
├── index.html          # Minimal HTML shell loading ./main.ts
├── main.ts             # createStageApp(config) + app.mount("#app")
├── vite.config.ts      # Optional: only when custom plugins/aliases or `vite build stages` are needed
└── **/*.stage.{ts,tsx}
```

Recommended `package.json` scripts:

```json
{
  "scripts": {
    "stage": "vite stages --open",
    "stage:build": "vite build stages",
    "stage:preview": "vite preview stages --open"
  }
}
```

### `stages/index.html` & `stages/main.ts`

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

## `createStageApp(config)` & `app.mount(target)`

| Option      | Type                                       | Purpose                                                                                                                            |
| ----------- | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `stages`    | `Readonly<Record<string, StageLoader>>`    | Lazy `import.meta.glob` map (never `{ eager: true }`)                                                                              |
| `root`      | `string`                                   | Optional path prefix stripped when deriving stage IDs (for stages outside `stages/`)                                               |
| `brand`     | `{ title?, logo?, href? }`                 | Sidebar top brand header (defaults to `"Embra Stages"` + Stage logo; `logo: null` hides)                                           |
| `layout`    | `"padded" \| "centered" \| "fullscreen"`   | Global default layout inherited by all stages & scenes (default `"padded"`)                                                        |
| `viewport`  | `number \| { width?, height? }`            | Global default iframe viewport size when no URL `w`/`h` override is set                                                            |
| `setup`     | `(ctx: StageCanvasContext) => SetupResult` | Global Canvas/Check setup (`ctx.scope` is owned by the canvas host and excluded from scene leak tracking); may return a `Disposer` |
| `toolbar`   | `{ start?, center?, end? }`                | User toolbar slots; nested arrays insert `1px` dividers between groups                                                             |
| `timeoutMs` | `number`                                   | Per-phase timeout for discovery, load, mount, and unmount checks                                                                   |

- `app.mount(target?)` accepts an `HTMLElement`, CSS selector `string` (e.g. `"#app"`), or `null` (headless Check/test usage), returning `Promise<StageGlobalApi>`.
- `setup(ctx)` executes **only** in Canvas and Check iframes (never in Shell), runs before `LeakTracker` begins tracking the scene, and supports async imports (base CSS, fonts, i18n) plus an optional cleanup `Disposer`.

## Vite Plugin (`@embra/stage/vite`)

Add `stagePlugin(options?)` in `stages/vite.config.ts` to extract static `title`, `description`, and `scenes` from `*.stage.{ts,tsx}` without executing component code:

```ts
// stages/vite.config.ts
import { defineConfig } from "vite";
import { stagePlugin } from "@embra/stage/vite";

export default defineConfig({
  base: "./",
  plugins: [stagePlugin()],
});
```

- **Build (`vite build stages`)**: Inlines extracted metadata into `index.html` so the sidebar renders real grouped titles, descriptions, and searchable scenes immediately with zero background discovery frames—unopened chunks (e.g. React stages) are never fetched until selected.
- **Dev (`vite stages`)**: Injects metadata on load and broadcasts HMR updates when stage files are added, edited, or deleted. Any stage with dynamic non-static `title`/`scenes` falls back individually to runtime discovery.
- Pass `stagePlugin({ root: "stages" })` if Vite's `root` is the repo root rather than `stages/`.

## Toolbar Layout & Shell vs Canvas Theme

- **Two-tier responsive behavior**: Narrow toolbars first collapse compact-capable tools (`viewportTool`) into compact `<select>` triggers, then overflow lower-priority user tools into a native `⋯` Top Layer popover menu without horizontal scrolling.
- **Fixed right core area**: Always present to the right of `toolbar.end` — silent-by-default diagnostics pill (shown on errors, leaks, or unmounted state; clicks through to Inspector), isolated Canvas link (`↗`), **Copy for Agent**, and Inspector toggle.
- **Shell appearance vs Canvas theme**: The sidebar footer **Settings** (`⚙`) persists Shell appearance (`system / light / dark`) in `localStorage` and stays decoupled from explicit Canvas themes; only `themeTool`'s `"auto"` item follows Shell `colorScheme$` inside the workbench (and OS `prefers-color-scheme` in standalone Canvas/Check).

## Built-in Tools (`@embra/stage/tools`)

| Tool             | URL Param          | Key Options & Behavior                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------- | ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `themeTool`      | `g.theme=<id>`     | Default `light`/`dark` (pass `{ auto: true }` or custom items array). Items support `load: () => import(...)`, `attrs`, `className`, `colorScheme`, `apply`, and `{ id, light, dark }` auto pointers. Options: `attr` (`"data-theme"`, `null` disables), `classPrefix`, `colorScheme` (`true`). Themes sharing the same `load` function reference switch live without iframe reload; switching to/from `unstyled` or a different `load` reloads cleanly. |
| `backgroundTool` | `g.bg=<id>`        | Default `default`/`light`/`dark`/`grid`. Items accept `value` (CSS color) or `grid: true` (`gridSize`). Automatically renders as a single toggle button when given 2 items (`default` + `grid`).                                                                                                                                                                                                                                                         |
| `dirTool`        | `g.dir=ltr \| rtl` | Toggles `<html dir>` live.                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `localeTool`     | `g.locale=<id>`    | Required `options: readonly LocaleOption[]`. Sets `<html lang>` (`setLangAttr`, default `true`) and runs optional async `apply(locale, ctx)`.                                                                                                                                                                                                                                                                                                            |
| `viewportTool`   | `w=<px>&h=<px>`    | Segmented presets (`presets`, default `Full / 375 / 768 / 1024`) + measured `width×height` readout (`showReadout`, default `true`); `priority: 10`; collapses to compact `<select>` on narrow toolbars.                                                                                                                                                                                                                                                  |

## `StageIcon` & Custom Tools (`defineTool`)

Built-in tools accept `icon?: StageIcon | null` (`null` omits the trigger icon; item icons are opt-in):

- **Built-in names**: `"eclipse"`, `"sun"`, `"moon"`, `"ban"`, `"palette"`, `"grid"`, `"swatch"`, `"globe"`, `"monitor"`, `"arrow-left-right"`
- **Custom icons**: inline `"<svg...>"` string (inherits `currentColor`), image URL, DOM `Node`, or `() => Node`

Build custom toolbar plugins with `defineTool<T>` and `ctx.ui` (`button`, `toggle`, `select`, `segmented`, `readout`):

```ts
import { defineTool } from "@embra/stage";

export const zoomTool = defineTool<string>({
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
