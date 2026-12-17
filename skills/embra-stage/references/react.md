# React (`@embra/stage/react`)

`@embra/stage/react` supports React `>=18` (`react` and `react-dom` as optional peer dependencies).

## Setup Prerequisites

1. Match `.stage.tsx` files in `stages/main.ts`:

   ```ts
   stages: import.meta.glob("./**/*.stage.{ts,tsx}"),
   ```
2. Import `defineStage` and `ctrl` from `@embra/stage/react` (or from a project-local `stages/define-stage.tsx` wrapper).

## Renderer Semantics (`"args"` Mode)

`reactRenderer` runs in `"args"` mode with `capabilities: { scopeLeaks: false }` and a built-in `StageErrorBoundary`:

- **Shorthand scene**: `SceneName: (ctx) => ReactNode` — receives `(ctx)` directly.
- **Scene object**: `render(args, controls, ctx) => ReactNode`:
  - `args`: shallow-compared plain snapshot of current control values (re-renders automatically when controls change).
  - `controls`: raw `Writable<T>` control signals (use when component interactions should write back to Inspector).
  - `ctx`: `{ globals$, colorScheme$ }` reactive `Readable`s. Prefer consuming `globals` via the shared `wrapper`, or subscribe inside a React component with `useValue` from `@embra/reactivity/react`.
- **Diagnostics & leak tracking**: `leakTracking` reports `"not-applicable"` (`leakCount: null`, `leaks: null`) because React hooks/effects are not owned by `@embra/disposable`. `?check=1` still verifies module load, mount, render errors (`StageErrorBoundary`), console errors, and clean unmount.

## Writing a React Stage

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

Stage/scene overrides (`layout`, `viewport`, `globals`) work identically to DOM stages.

## Shared React Wrapper (`createReactRenderer`)

When components require shared providers (theme, router, i18n, portal container), define a single project-local helper in `stages/define-stage.tsx` instead of repeating providers across stages:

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

Individual React stages then import `{ ctrl, defineStage }` from `"./define-stage"`.

## Common Mistakes

- `❌` Importing `defineStage` from `"@embra/stage"` for JSX scenes -> `✅` import from `"@embra/stage/react"` (or `"./define-stage"`).
- `❌` Repeating `<ThemeProvider>` inside every `*.stage.tsx` -> `✅` centralize in `stages/define-stage.tsx` via `createReactRenderer({ wrapper })`.
- `❌` Naming the JSX helper `stages/define-stage.ts` -> `✅` use `.tsx` (`stages/define-stage.tsx`).
- `❌` Treating `leakTracking: "not-applicable"` in React `?check=1` reports as a failure -> `✅` expected for React; inspect `ok`, `errors`, and `executed`.
