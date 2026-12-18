# Browser Verification & Agent Handoff

## URL Modes

| URL                                                           | Mode       | Behavior                                                                                                                                    |
| ------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `?stage=<id>&scene=<name>&g.<k>=<v>&w=<px>&h=<px>&c.<k>=<v>`  | **Shell**  | Interactive workbench UI with sidebar tree, toolbar slots, Controls, Diagnostics, and **Copy for Agent**                                    |
| `?canvas=1&stage=<id>&scene=<name>&g.<k>=<v>&c.<k>=<v>`       | **Canvas** | Isolated scene in real document viewport with zero Shell UI or styles (ideal for visual screenshots & media-query checks)                   |
| `?check=1&stage=<id>&filter=<substr>&g.<k>=<v>&w=<px>&h=<px>` | **Check**  | Sequential runner in visible non-zero iframes (`1024×768` default); writes JSON report to `<pre id="stage-report" data-stage-check="done">` |

- **Stage filtering in `?check=1`**: `stage=button` matches only `stageId === "button"`; a trailing slash `stage=button/` matches the directory prefix `stageId.startsWith("button/")`.
- **Globals in URL**: Any stateful tool value passes as `g.<toolId>=<value>` (for example `g.theme=dark`, `g.theme=unstyled`, `g.bg=grid`, `g.dir=rtl`, `g.locale=zh`).

## `window.__EMBRA_STAGE__` API

Available in both Shell and Canvas windows (every method returns a `Promise`):

| Method                  | Behavior                                                                                                             |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `list()`                | Discovers stages, scenes, descriptions, control schemas, standalone Canvas URLs, and `fileErrors` in isolated frames |
| `status()`              | Returns `{ stage, scene, globals, viewport, mounted, controls, errors, leakTracking, leakCount, leaks }`             |
| `set(patch \| null)`    | Applies a partial control update (`null` resets defaults) and awaits frame settle                                    |
| `mount()` / `unmount()` | Mounts or unmounts the active scene; `unmount()` finalizes `leakCount` and `leaks`                                   |
| `check(options?)`       | Programmatic check runner (`{ stage?, filter?, globals?, width?, height?, timeoutMs? }`)                             |

`CheckReport` JSON shape (from `#stage-report[data-stage-check="done"]` or `check()`):
`{ ok, matched, executed, passed, failed, incomplete, fileErrors, scenes }` where each scene reports `{ id, status, durationMs, url, viewport, errors, leakTracking, leakCount, leaks }`.

## `leakTracking` Semantics

| `leakTracking`     | Meaning                                                                                                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"active"`         | Dev build + DOM / `@embra/dom` stage (`capabilities.scopeLeaks: true`). `unmount()` finalizes `leakCount` and root `ScopeSnapshot[]`.                            |
| `"inactive"`       | Production build where `@embra/disposable/debug` is pruned. **Never treat production builds as leak verification — always verify leaks in dev (`vite stages`).** |
| `"not-applicable"` | React or custom renderer with `scopeLeaks: false` (`leakCount: null`, `leaks: null`).                                                                            |

## Choosing Browser Verification Mode

Use automated headless checks and live interactive browsing as complements:

- **Headless browser (`Playwright` / `?check=1` / 2x `?canvas=1` screenshots)**: Prefer for deterministic regression assertions, zero-leak verification, DOM/computed-style checks, and fast visual self-review. Codify stable checks into the project's browser test suite rather than leaving them in throwaway scripts.
- **Live interactive browser**: Prefer when validating dynamic interaction feel (pointer corridors, drag-resize smoothness, scroll tracking, focus transitions), debugging multi-step UI flows, or previewing live scenes for human sign-off.

## Standard Agent Verification Loop

1. **Author comprehensive Stage scenes**: Whenever developing or modifying a component, add or update its `*.stage.{ts,tsx}` with stage/scene `description`s, `Overview` (state/variant matrix), `Playground` (live `controls`), and targeted edge-case scenes (empty, boundary/truncation thresholds, long/unbreakable text, error/nested states, dark/light, and real `viewport` breakpoint scenes instead of fake wrapper controls). Never rely solely on one-off DOM injection scripts to test edge cases.
2. **Discover targets**: Confirm stage IDs, descriptions, and scene names from `stages/` or `await window.__EMBRA_STAGE__.list()`.
3. **Run automated checks in dev mode**:
   - Open `?check=1&stage=<id>` (add `&g.theme=dark` / `&g.theme=unstyled` when relevant), wait for `#stage-report[data-stage-check="done"]`, and parse its JSON (or call `await window.__EMBRA_STAGE__.check({ stage })`).
   - Verify target scenes appear in `scenes`, `fileErrors.length === 0`, `ok === true`, and `leakCount === 0` whenever `leakTracking === "active"`.
4. **Perform visual & interactive QA**:
   - On `?canvas=1`: set browser viewport dimensions first, navigate to `?canvas=1&stage=<id>&scene=Overview` (and edge-case / dark / unstyled / RTL variants), confirm `status().viewport` matches, wait for mount settle, and inspect alignment, truncation/wrapping, dark contrast, and unstyled structure.
   - For pointer, drag, scroll, or multi-step flows, exercise the live scene in an interactive browser rather than relying on static screenshots alone.
5. **Hand off to human**: Provide `Overview` and `Playground` Shell URLs plus a concise summary of verified scope (`executed` scenes, errors, and `leakTracking` status).
6. **Reproduce Copy for Agent feedback**:
   - **Copy for Agent** outputs: `Stage/Scene`, `File`, `Globals`, `Viewport`, `Mounted`, `Controls (non-default)`, `Errors`, `Leak Tracking`, `Shell URL`, and `Canvas URL`.
   - Open `Shell URL` (carries viewport `w`/`h`, globals, and non-default controls) or open `Canvas URL` at the reported `Viewport`, reproduce, fix, and re-run `?check=1` before reporting back.
