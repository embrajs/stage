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

| Method                  | Behavior                                                                                                 |
| ----------------------- | -------------------------------------------------------------------------------------------------------- |
| `list()`                | Discovers stages, scenes, control schemas, standalone Canvas URLs, and `fileErrors` in isolated frames   |
| `status()`              | Returns `{ stage, scene, globals, viewport, mounted, controls, errors, leakTracking, leakCount, leaks }` |
| `set(patch \| null)`    | Applies a partial control update (`null` resets defaults) and awaits frame settle                        |
| `mount()` / `unmount()` | Mounts or unmounts the active scene; `unmount()` finalizes `leakCount` and `leaks`                       |
| `check(options?)`       | Programmatic check runner (`{ stage?, filter?, globals?, width?, height?, timeoutMs? }`)                 |

`CheckReport` JSON shape (from `#stage-report[data-stage-check="done"]` or `check()`):
`{ ok, matched, executed, passed, failed, incomplete, fileErrors, scenes }` where each scene reports `{ id, status, durationMs, url, viewport, errors, leakTracking, leakCount, leaks }`.

## `leakTracking` Semantics

| `leakTracking`     | Meaning                                                                                                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"active"`         | Dev build + DOM / `@embra/dom` stage (`capabilities.scopeLeaks: true`). `unmount()` finalizes `leakCount` and root `ScopeSnapshot[]`.                            |
| `"inactive"`       | Production build where `@embra/disposable/debug` is pruned. **Never treat production builds as leak verification — always verify leaks in dev (`vite stages`).** |
| `"not-applicable"` | React or custom renderer with `scopeLeaks: false` (`leakCount: null`, `leaks: null`).                                                                            |

## Standard Agent Verification Loop

1. **Author scenes**: Add `Overview`, `Playground`, and targeted edge-case scenes when building or changing a component.
2. **Discover targets**: Confirm stage IDs and scene names from `stages/` or `await window.__EMBRA_STAGE__.list()`.
3. **Run automated checks in dev mode**:
   - Open `?check=1&stage=<id>` (add `&g.theme=dark` / `&g.theme=unstyled` when relevant), wait for `#stage-report[data-stage-check="done"]`, and parse its JSON (or call `await window.__EMBRA_STAGE__.check({ stage })`).
   - Verify target scenes appear in `scenes`, `fileErrors.length === 0`, `ok === true`, and `leakCount === 0` whenever `leakTracking === "active"`.
4. **Perform visual QA on `?canvas=1`**:
   - Set browser viewport dimensions first, then navigate to `?canvas=1&stage=<id>&scene=Overview` (and `Playground`, dark/unstyled/RTL variants as needed).
   - Confirm `status().viewport` matches the intended size, wait for mount settle, and screenshot to inspect alignment, overflow/truncation, dark contrast, and unstyled structure.
5. **Hand off to human**: Provide `Overview` and `Playground` Shell URLs plus a concise summary of verified scope (`executed` scenes, errors, and `leakTracking` status).
6. **Reproduce Copy for Agent feedback**:
   - **Copy for Agent** outputs: `Stage/Scene`, `File`, `Globals`, `Viewport`, `Mounted`, `Controls (non-default)`, `Errors`, `Leak Tracking`, `Shell URL`, and `Canvas URL`.
   - Open `Shell URL` (carries viewport `w`/`h`, globals, and non-default controls) or open `Canvas URL` at the reported `Viewport`, reproduce, fix, and re-run `?check=1` before reporting back.
