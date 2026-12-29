import { scope } from "embra";
import { el, view } from "embra/dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { type CanvasReadyResult, type CanvasSceneSchemaPayload, registerHostBridgeChannel } from "./bridge";
import { runCanvasMode } from "./canvas";
import { ctrl } from "./controls";
import { defineStage } from "./dom-renderer";
import { defineTool } from "./globals";
import { backgroundTool, themeTool } from "./tools/index";
import type { Renderer, StageAppConfig, StageStatus } from "./types";
import { normalizeStageEntries, parseStageUrl } from "./url";

function createTestWindow(search: string, parent?: Window): Window {
  const doc = document.implementation.createHTMLDocument("stage-test");
  const listeners = new Map<string, Set<EventListener>>();
  const win = {
    document: doc,
    location: new URL(`http://localhost:5173/${search}`),
    innerWidth: 375,
    innerHeight: 667,
    console: { error: vi.fn() },
    addEventListener(type: string, fn: EventListener) {
      let set = listeners.get(type);
      if (!set) {
        set = new Set();
        listeners.set(type, set);
      }
      set.add(fn);
    },
    removeEventListener(type: string, fn: EventListener) {
      listeners.get(type)?.delete(fn);
    },
    dispatchEvent(event: Event) {
      for (const fn of listeners.get(event.type) ?? []) {
        fn(event);
      }
      return true;
    },
  } as unknown as Window;
  (win as unknown as { parent: Window }).parent = parent ?? win;
  return win;
}

describe("canvas runtime", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("handles discovery mode cleanly and reports valid stages + file errors", async () => {
    const parentWin = {} as unknown as Window;
    const onDiscoverResult = vi.fn();
    registerHostBridgeChannel("disc-1", { onDiscoverResult }, parentWin);

    const goodStage = defineStage({
      title: "Demo/Button",
      description: "Primary action trigger.",
      layout: "centered",
      scenes: {
        Main: {
          description: "Interactive button scene.",
          layout: "fullscreen",
          controls: { label: ctrl.text("Go") },
          render: ({ label }) => view((s) => s.h("button", label)),
        },
      },
    });

    const options: StageAppConfig = {
      root: "stages",
      stages: {
        "./stages/button.stage.ts": async () => ({ default: goodStage }),
        "./stages/bad-def.stage.ts": async () => ({ default: { invalid: true } }),
        "./stages/crash.stage.ts": async () => {
          throw new Error("import crash");
        },
        "./stages/other.stage.ts": async () => ({ default: goodStage }),
      },
    };
    const catalog = normalizeStageEntries(options.stages, options.root);

    // Fails explicitly when bridge is missing
    await expect(
      runCanvasMode(
        null,
        options,
        catalog,
        parseStageUrl("?canvas=1&discover=1&frame=missing"),
        { list: vi.fn(), check: vi.fn() },
        createTestWindow("?canvas=1&discover=1&frame=missing", parentWin),
      ),
    ).rejects.toThrow("inactive or expired");

    const win = createTestWindow("?canvas=1&discover=1&frame=disc-1&stage=button", parentWin);
    const api = await runCanvasMode(
      null,
      options,
      catalog,
      parseStageUrl("?canvas=1&discover=1&frame=disc-1&stage=button"),
      { list: vi.fn(), check: vi.fn() },
      win,
    );

    expect(onDiscoverResult).toHaveBeenCalledTimes(1);
    const payload = onDiscoverResult.mock.calls[0][0];
    expect(payload.stages).toHaveLength(1);
    expect(payload.stages[0]).toMatchObject({
      id: "button",
      title: "Demo/Button",
      description: "Primary action trigger.",
      layout: "centered",
      scenes: [{ name: "Main", description: "Interactive button scene.", layout: "fullscreen" }],
    });
    expect(payload.fileErrors).toHaveLength(0);

    // Now discover all (including bad-def without stack, crash with string error, inherited global layout)
    const onDiscoverAll = vi.fn();
    registerHostBridgeChannel("disc-2", { onDiscoverResult: onDiscoverAll }, parentWin);
    const bareStage = defineStage({
      scenes: {
        Plain: () => el("div", "plain"),
      },
    });
    const allOptions: StageAppConfig = {
      root: "stages",
      layout: "centered",
      stages: {
        "./stages/bare.stage.ts": async () => ({ default: bareStage }),
        "./stages/bad-def.stage.ts": async () => ({ default: { invalid: true } }),
        "./stages/crash.stage.ts": async () => {
          throw "raw string crash";
        },
        "./stages/crash-err.stage.ts": async () => {
          throw new Error("error crash");
        },
      },
    };
    const allCatalog = normalizeStageEntries(allOptions.stages, allOptions.root);
    await runCanvasMode(
      null,
      allOptions,
      allCatalog,
      parseStageUrl("?canvas=1&discover=1&frame=disc-2"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&discover=1&frame=disc-2", parentWin),
    );
    expect(onDiscoverAll.mock.calls[0][0].stages[0]).toMatchObject({
      id: "bare",
      title: "bare",
      layout: "centered",
    });
    expect(onDiscoverAll.mock.calls[0][0].fileErrors).toHaveLength(3);

    // No-op API on discovery frame
    expect((await api.status()).mounted).toBe(false);
    expect((await api.set(null)).mounted).toBe(false);
    expect((await api.mount()).mounted).toBe(false);
    expect((await api.unmount()).mounted).toBe(false);
  });

  it("mounts standalone canvas with setup, tool globals, inherited layout, URL controls, leak detection, and remount", async () => {
    const win = createTestWindow("?canvas=1&stage=button&scene=Playground&g.theme=dark&g.bg=grid&c.label=World");
    const mqlListeners = new Set<(e: MediaQueryListEvent) => void>();
    const standaloneMql = {
      matches: true,
      addEventListener: (_t: string, fn: (e: MediaQueryListEvent) => void) => mqlListeners.add(fn),
      removeEventListener: (_t: string, fn: (e: MediaQueryListEvent) => void) => mqlListeners.delete(fn),
    };
    (win as unknown as { matchMedia: () => typeof standaloneMql }).matchMedia = () => standaloneMql;
    const target = win.document.createElement("div");
    win.document.body.appendChild(target);

    let leaked: ReturnType<typeof scope> | null = null;
    const stage = defineStage({
      scenes: {
        Playground: {
          controls: {
            label: ctrl.text("Hello"),
            leak: ctrl.bool(false),
          },
          render: ({ label, leak }) =>
            view((s) => {
              if (leak.get()) {
                leaked = scope({ name: "IntentionalLeak" });
              }
              return s.h("button", label);
            }),
        },
        Full: {
          layout: "fullscreen",
          render: () => el("div", "full"),
        },
      },
    });

    const setupFn = vi.fn(async (ctx) => {
      ctx.document.documentElement.setAttribute("data-setup", "yes");
      expect(ctx.colorScheme$.get()).toBe("dark");
      for (const fn of mqlListeners) {
        fn({ matches: false } as MediaQueryListEvent);
        fn({ matches: true } as MediaQueryListEvent);
      }
      expect(ctx.colorScheme$.get()).toBe("dark");
      return () => {};
    });
    const styleLoad = vi.fn(async () => {});
    const options: StageAppConfig = {
      root: "stages",
      layout: "centered",
      setup: setupFn,
      stages: {
        "./stages/button.stage.ts": async () => ({ default: stage }),
      },
      toolbar: {
        start: [
          themeTool([
            { id: "light", label: "Light", load: styleLoad },
            { id: "dark", label: "Dark", load: styleLoad },
            { id: "unstyled", label: "Unstyled" },
          ]),
          backgroundTool(),
        ],
      },
    };
    const catalog = normalizeStageEntries(options.stages, options.root);

    const api = await runCanvasMode(
      target,
      options,
      catalog,
      parseStageUrl(win.location.search),
      { list: vi.fn(), check: vi.fn() },
      win,
    );

    expect(setupFn).toHaveBeenCalledTimes(1);
    expect(styleLoad).toHaveBeenCalledTimes(1);
    expect(win.document.documentElement.getAttribute("data-setup")).toBe("yes");
    expect(win.document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(target.style.display).toBe("flex");
    expect(target.textContent).toBe("World");

    const st1 = await api.status();
    expect(st1.mounted).toBe(true);
    expect(st1.globals).toEqual({ theme: "dark", bg: "grid" });
    expect(st1.controls).toEqual({ label: "World", leak: false });
    expect(st1.leakTracking).toBe("active");
    expect(st1.leakCount).toBeNull();
    expect(st1.leaks).toBeNull();

    // Update control and reset
    await api.set({ label: "Next" });
    expect(target.textContent).toBe("Next");
    await api.set(null);
    expect(target.textContent).toBe("Hello");

    // Unmount cleanly -> 0 leaks
    const st2 = await api.unmount();
    expect(st2.mounted).toBe(false);
    expect(st2.leakCount).toBe(0);
    expect(st2.leaks).toEqual([]);

    // Unmount when already unmounted is safe no-op
    expect((await api.unmount()).mounted).toBe(false);

    // Enable leak, remount, then unmount -> detects leak
    await api.set({ leak: true });
    await api.mount();
    const st3 = await api.unmount();
    expect(st3.leakCount).toBe(1);
    expect(st3.leaks?.[0].name).toBe("IntentionalLeak");
    (leaked as unknown as { dispose(): void } | null)?.dispose();

    // Standalone with body removed and fullscreen layout
    const win2 = createTestWindow("?canvas=1");
    const target2 = win2.document.createElement("div");
    win2.document.body.remove();
    const catalog2 = normalizeStageEntries({ "./stages/button.stage.ts": async () => ({ default: stage }) }, "stages");
    await runCanvasMode(
      target2,
      { stages: { "./stages/button.stage.ts": async () => ({ default: stage }) } },
      catalog2,
      parseStageUrl("?canvas=1&scene=Full"),
      { list: vi.fn(), check: vi.fn() },
      win2,
    );
    expect(target2.style.padding).toBe("0px");
  });

  it("handles embedded handshake, live setGlobals updates with disposers, component writeback, and resize", async () => {
    const parentWin = {} as unknown as Window;
    const onControlsFromComponent = vi.fn();
    const statuses: StageStatus[] = [];

    let writeControl!: (next: string) => void;
    const stage = defineStage({
      description: "Embedded button stage.",
      globals: { theme: "dark" },
      viewport: 375,
      scenes: {
        Main: {
          description: "Embedded main scene.",
          globals: { note: "scene-note" },
          viewport: { width: 400, height: 700 },
          controls: { label: ctrl.text("Default") },
          render: ({ label }) => {
            writeControl = (next: string) => label.set(next);
            return view((s) => s.h("span", label));
          },
        },
      },
    });

    const noteDisposer = vi.fn(() => {
      throw new Error("disposer boom");
    });
    const noteTool = defineTool({
      id: "note",
      initial: "default",
      apply: (val, ctx) => {
        ctx.document.documentElement.setAttribute("data-note", val);
        return val === "scene-note" ? noteDisposer : undefined;
      },
      render: () => null,
    });
    const passiveTool = defineTool({ id: "passive", initial: "a", render: () => null });

    type HandleRef = {
      setControls(p: Record<string, unknown> | null): Promise<StageStatus>;
      setGlobals(v: Readonly<Record<string, unknown>>): Promise<StageStatus>;
      setColorScheme?(scheme: "light" | "dark"): void;
      status(): Promise<StageStatus>;
    };
    const handleBox: { current: HandleRef | null } = { current: null };
    registerHostBridgeChannel(
      "emb-1",
      {
        async onCanvasReady(payload, handle) {
          expect(payload.activeScene).toBe("Main");
          expect(payload.description).toBe("Embedded button stage.");
          expect(payload.scenes[0].description).toBe("Embedded main scene.");
          expect(payload.stageGlobals).toEqual({ theme: "dark" });
          expect(payload.sceneGlobals).toEqual({ note: "scene-note" });
          expect(payload.stageViewport).toBe(375);
          expect(payload.sceneViewport).toEqual({ width: 400, height: 700 });
          handleBox.current = handle;
          return {
            controls: { label: "FromShell" },
            globals: { theme: "dark", note: "scene-note", passive: "a" },
            colorScheme: "dark",
          };
        },
        onControlsFromComponent,
        onStatusChange: (s) => statuses.push(s),
      },
      parentWin,
    );

    const win = createTestWindow("?canvas=1&embedded=1&frame=emb-1&stage=button", parentWin);
    const target = win.document.createElement("div");
    win.document.body.appendChild(target);

    const options: StageAppConfig = {
      root: "stages",
      stages: { "./stages/button.stage.ts": async () => ({ default: stage }) },
      toolbar: { start: [themeTool(), noteTool, passiveTool] },
    };
    const catalog = normalizeStageEntries(options.stages, options.root);

    await runCanvasMode(
      target,
      options,
      catalog,
      parseStageUrl(win.location.search),
      { list: vi.fn(), check: vi.fn() },
      win,
    );

    expect(target.textContent).toBe("FromShell");
    expect(win.document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(win.document.documentElement.getAttribute("data-note")).toBe("scene-note");
    writeControl("FromComp");
    expect(onControlsFromComponent).toHaveBeenCalledWith({ label: "FromComp" });

    // Live setGlobals updates only changed tools, runs previous disposer (capturing throw), and records invalid value
    handleBox.current?.setColorScheme?.("light");
    await handleBox.current?.setGlobals({ theme: "light", note: "updated", passive: "a" });
    expect(win.document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(win.document.documentElement.getAttribute("data-note")).toBe("updated");
    expect(noteDisposer).toHaveBeenCalledTimes(1);

    await handleBox.current?.setGlobals({ theme: "bad-theme" });
    expect((await handleBox.current?.status())?.errors.some((e) => e.message.includes("bad-theme"))).toBe(true);

    await handleBox.current?.setControls({ label: "ViaHandle" });
    expect((await handleBox.current?.status())?.controls).toEqual({ label: "ViaHandle" });
    expect(target.textContent).toBe("ViaHandle");

    win.dispatchEvent(new Event("resize"));
    expect(statuses.length).toBeGreaterThan(0);

    // Trigger uncaught error event via window so errorCollector onNewError callback runs
    win.dispatchEvent(new ErrorEvent("error", { error: new Error("late error") }));
    expect((await handleBox.current?.status())?.errors.some((e) => e.message === "late error")).toBe(true);

    // Embedded with failed stage load + deferMount=true
    const parentFail = {} as unknown as Window;
    const onReadyFail = vi.fn<(payload: CanvasSceneSchemaPayload) => Promise<CanvasReadyResult>>(async () => ({
      deferMount: true,
    }));
    registerHostBridgeChannel("emb-fail", { onCanvasReady: onReadyFail }, parentFail);
    const winFail = createTestWindow("?canvas=1&embedded=1&frame=emb-fail", parentFail);
    await runCanvasMode(
      null,
      { stages: {} },
      normalizeStageEntries({}),
      parseStageUrl(winFail.location.search),
      { list: vi.fn(), check: vi.fn() },
      winFail,
    );
    expect(onReadyFail.mock.calls[0][0]).toMatchObject({
      title: "Error",
      activeScene: null,
      scenes: [],
    });

    // Embedded valid stage with layout & default title, plus missing scene check
    const parentOk = {} as unknown as Window;
    const onReadyOk = vi.fn<(payload: CanvasSceneSchemaPayload) => Promise<CanvasReadyResult>>(async () => ({
      deferMount: true,
    }));
    registerHostBridgeChannel("emb-ok", { onCanvasReady: onReadyOk }, parentOk);
    const winOk = createTestWindow("?canvas=1&embedded=1&frame=emb-ok", parentOk);
    const bare = defineStage({ scenes: { S: { layout: "fullscreen", render: () => el("div", "ok") } } });
    await runCanvasMode(
      winOk.document.createElement("div"),
      { stages: { "./bare.stage.ts": async () => ({ default: bare }) } },
      normalizeStageEntries({ "./bare.stage.ts": async () => ({ default: bare }) }),
      parseStageUrl(winOk.location.search),
      { list: vi.fn(), check: vi.fn() },
      winOk,
    );
    expect(onReadyOk.mock.calls[0][0].title).toBe("bare");
    expect(onReadyOk.mock.calls[0][0].scenes[0].layout).toBe("fullscreen");

    const onReadyMissingScene = vi.fn<(payload: CanvasSceneSchemaPayload) => Promise<CanvasReadyResult>>(
      async () => ({}),
    );
    registerHostBridgeChannel("emb-miss", { onCanvasReady: onReadyMissingScene }, parentOk);
    const winMiss = createTestWindow("?canvas=1&embedded=1&frame=emb-miss&scene=Nope", parentOk);
    await runCanvasMode(
      winMiss.document.createElement("div"),
      { stages: { "./bare.stage.ts": async () => ({ default: bare }) } },
      normalizeStageEntries({ "./bare.stage.ts": async () => ({ default: bare }) }),
      parseStageUrl(winMiss.location.search),
      { list: vi.fn(), check: vi.fn() },
      winMiss,
    );
    expect(onReadyMissingScene.mock.calls[0][0].activeScene).toBeNull();
    expect(onReadyMissingScene.mock.calls[0][0].controls).toEqual({});
  });

  it("reports explicit errors for bridge failures, invalid globals/setup/apply, missing stage/scene, mount throws, and unmount throws", async () => {
    const validStage = defineStage({ scenes: { Only: () => el("div", "ok") } });

    // 1. Embedded with missing bridge (with and without target)
    const winBridgeErr = createTestWindow("?canvas=1&embedded=1&frame=nope");
    const target1 = winBridgeErr.document.createElement("div");
    winBridgeErr.document.body.appendChild(target1);
    const api1 = await runCanvasMode(
      target1,
      { stages: {} },
      normalizeStageEntries({}),
      parseStageUrl(winBridgeErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winBridgeErr,
    );
    expect((await api1.status()).errors[0].source).toBe("bridge");
    expect(target1.querySelector("[data-stage-error]")?.textContent).toContain("no parent window");

    await runCanvasMode(
      null,
      { stages: {} },
      normalizeStageEntries({}),
      parseStageUrl(winBridgeErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winBridgeErr,
    );

    // 2. Invalid URL global value
    const winGlobalErr = createTestWindow("?canvas=1&stage=a&g.theme=missing");
    const target2 = winGlobalErr.document.createElement("div");
    const api2 = await runCanvasMode(
      target2,
      {
        stages: { "./a.stage.ts": async () => ({ default: validStage }) },
        toolbar: { start: [themeTool([{ id: "styled", label: "Styled" }])] },
      },
      normalizeStageEntries({ "./a.stage.ts": async () => ({ default: validStage }) }),
      parseStageUrl(winGlobalErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winGlobalErr,
    );
    expect((await api2.status()).errors[0].message).toContain('Invalid value "missing" for global "theme"');
    expect((await api2.set(null)).errors.length).toBeGreaterThan(0);
    expect((await api2.mount()).errors.length).toBeGreaterThan(0);

    // 3. Global setup throw & tool apply throw
    const winSetupErr = createTestWindow("?canvas=1&stage=a");
    const apiSetupErr = await runCanvasMode(
      winSetupErr.document.createElement("div"),
      {
        stages: { "./a.stage.ts": async () => ({ default: validStage }) },
        setup: async () => {
          throw new Error("setup boom");
        },
      },
      normalizeStageEntries({ "./a.stage.ts": async () => ({ default: validStage }) }),
      parseStageUrl(winSetupErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winSetupErr,
    );
    expect((await apiSetupErr.status()).errors[0].message).toContain("setup boom");

    const winToolLoadErr = createTestWindow("?canvas=1&stage=a&g.theme=broken");
    const api3 = await runCanvasMode(
      winToolLoadErr.document.createElement("div"),
      {
        stages: { "./a.stage.ts": async () => ({ default: validStage }) },
        toolbar: {
          start: [
            themeTool([
              {
                id: "broken",
                label: "Broken",
                load: async () => {
                  throw new Error("css fail");
                },
              },
            ]),
          ],
        },
      },
      normalizeStageEntries({ "./a.stage.ts": async () => ({ default: validStage }) }),
      parseStageUrl(winToolLoadErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winToolLoadErr,
    );
    expect((await api3.status()).errors[0].message).toContain("css fail");

    // 4. Duplicate stage, missing stage, no stages, missing target, missing scene, invalid module, loader throw
    const dupCatalog = normalizeStageEntries({
      "./a.stage.ts": async () => ({ default: {} }),
      "./a.stage.tsx": async () => ({ default: {} }),
    });
    const apiDup = await runCanvasMode(
      null,
      { stages: {} },
      dupCatalog,
      parseStageUrl("?canvas=1&stage=a"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=a"),
    );
    expect((await apiDup.status()).errors.map((e) => e.message).join(" ")).toContain('Duplicate stage ID "a"');
    expect((await apiDup.mount()).errors.length).toBeGreaterThan(0);

    const apiMissingStage = await runCanvasMode(
      document.createElement("div"),
      { stages: {} },
      normalizeStageEntries({}),
      parseStageUrl("?canvas=1&stage=ghost"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=ghost"),
    );
    expect((await apiMissingStage.status()).errors[0].message).toContain('Stage "ghost" not found');

    const apiEmpty = await runCanvasMode(
      document.createElement("div"),
      { stages: {} },
      normalizeStageEntries({}),
      parseStageUrl("?canvas=1"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1"),
    );
    expect((await apiEmpty.status()).errors[0].message).toContain("No stages available");
    expect((await apiEmpty.set(null)).errors.length).toBeGreaterThan(0);

    const apiBadScene = await runCanvasMode(
      document.createElement("div"),
      { stages: { "./a.stage.ts": async () => ({ default: validStage }) } },
      normalizeStageEntries({ "./a.stage.ts": async () => ({ default: validStage }) }),
      parseStageUrl("?canvas=1&stage=a&scene=Nope"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=a&scene=Nope"),
    );
    expect((await apiBadScene.status()).errors[0].message).toContain('Scene "Nope" not found');

    const apiBadDef = await runCanvasMode(
      document.createElement("div"),
      { stages: { "./a.stage.ts": async () => ({ default: {} }) } },
      normalizeStageEntries({ "./a.stage.ts": async () => ({ default: {} }) }),
      parseStageUrl("?canvas=1&stage=a"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=a"),
    );
    expect((await apiBadDef.status()).errors[0].message).toContain("defineStage()");

    const apiLoaderThrow = await runCanvasMode(
      document.createElement("div"),
      {
        stages: {
          "./a.stage.ts": async () => {
            throw new Error("network");
          },
        },
      },
      normalizeStageEntries({
        "./a.stage.ts": async () => {
          throw new Error("network");
        },
      }),
      parseStageUrl("?canvas=1&stage=a"),
      { list: vi.fn(), check: vi.fn() },
      createTestWindow("?canvas=1&stage=a"),
    );
    expect((await apiLoaderThrow.status()).errors[0].message).toContain("network");

    // 5. Mount throw & unmount throw
    const throwingRenderer: Renderer<unknown, "controls"> = {
      mode: "controls",
      capabilities: { scopeLeaks: true },
      mount() {
        throw new Error("mount failed");
      },
    };
    const badStage: ReturnType<typeof defineStage> = {
      renderer: throwingRenderer as unknown as ReturnType<typeof defineStage>["renderer"],
      scenes: { Broken: { name: "Broken", controls: {}, render: () => null } },
    };
    Object.defineProperty(badStage, Symbol.for("@embra/stage/definition"), { value: true });

    const winMountErr = createTestWindow("?canvas=1&stage=bad");
    const targetMountErr = winMountErr.document.createElement("div");
    const apiMountErr = await runCanvasMode(
      targetMountErr,
      { stages: { "./bad.stage.ts": async () => ({ default: badStage }) } },
      normalizeStageEntries({ "./bad.stage.ts": async () => ({ default: badStage }) }),
      parseStageUrl("?canvas=1&stage=bad"),
      { list: vi.fn(), check: vi.fn() },
      winMountErr,
    );
    const stMountErr = await apiMountErr.status();
    expect(stMountErr.mounted).toBe(false);
    expect(stMountErr.errors[0].message).toContain("mount failed");
    expect(stMountErr.leakCount).toBe(0);

    // Unmount throw + remount while already mounted
    const badDisposeRenderer: Renderer<unknown, "controls"> = {
      mode: "controls",
      mount() {
        return {
          dispose() {
            throw new Error("dispose failed");
          },
        };
      },
    };
    const badDisposeStage: ReturnType<typeof defineStage> = {
      renderer: badDisposeRenderer as unknown as ReturnType<typeof defineStage>["renderer"],
      scenes: { S: { name: "S", controls: {}, render: () => null } },
    };
    Object.defineProperty(badDisposeStage, Symbol.for("@embra/stage/definition"), { value: true });

    const winDisposeErr = createTestWindow("?canvas=1&stage=bad2");
    const apiDisposeErr = await runCanvasMode(
      winDisposeErr.document.createElement("div"),
      {
        stages: { "./bad2.stage.ts": async () => ({ default: badDisposeStage }) },
      },
      normalizeStageEntries({ "./bad2.stage.ts": async () => ({ default: badDisposeStage }) }),
      parseStageUrl("?canvas=1&stage=bad2"),
      { list: vi.fn(), check: vi.fn() },
      winDisposeErr,
    );
    const remountSt = await apiDisposeErr.mount();
    expect(remountSt.errors.some((e) => e.message.includes("dispose failed"))).toBe(true);

    // Embedded onCanvasReady reject + setGlobals while unmounted
    const parentReject = {} as unknown as Window;
    registerHostBridgeChannel(
      "rej-1",
      {
        async onCanvasReady() {
          throw new Error("handshake failed");
        },
      },
      parentReject,
    );
    const winHandshakeErr = createTestWindow("?canvas=1&embedded=1&frame=rej-1&stage=ok", parentReject);
    const apiHandshakeErr = await runCanvasMode(
      winHandshakeErr.document.createElement("div"),
      {
        stages: { "./ok.stage.ts": async () => ({ default: validStage }) },
      },
      normalizeStageEntries({ "./ok.stage.ts": async () => ({ default: validStage }) }),
      parseStageUrl(winHandshakeErr.location.search),
      { list: vi.fn(), check: vi.fn() },
      winHandshakeErr,
    );
    expect((await apiHandshakeErr.status()).errors[0].source).toBe("bridge");

    // setGlobals while unmounted skips settle without crashing
    const parentDefer = {} as unknown as Window;
    const deferBox: { current: { setGlobals(v: Record<string, unknown>): Promise<StageStatus> } | null } = {
      current: null,
    };
    registerHostBridgeChannel(
      "defer-1",
      {
        async onCanvasReady(_p, h) {
          deferBox.current = h;
          return { deferMount: true };
        },
      },
      parentDefer,
    );
    const winDefer = createTestWindow("?canvas=1&embedded=1&frame=defer-1&stage=ok", parentDefer);
    await runCanvasMode(
      winDefer.document.createElement("div"),
      {
        stages: { "./ok.stage.ts": async () => ({ default: validStage }) },
        toolbar: { start: [themeTool()] },
      },
      normalizeStageEntries({ "./ok.stage.ts": async () => ({ default: validStage }) }),
      parseStageUrl(winDefer.location.search),
      { list: vi.fn(), check: vi.fn() },
      winDefer,
    );
    expect((await deferBox.current?.setGlobals({ theme: "dark" }))?.globals).toEqual({ theme: "dark" });
  });

  it("waits for async setup and tool apply before hostHandle mount/unmount starts leak tracking", async () => {
    const parentWin = {} as unknown as Window;
    const validStage = defineStage({
      scenes: {
        Main: () => view((s) => s.h("div", "ready")),
      },
    });
    let releaseLoad!: () => void;
    const loadGate = new Promise<void>((resolve) => {
      releaseLoad = resolve;
    });
    const order: string[] = [];

    let handlePromise!: Promise<StageStatus>;
    registerHostBridgeChannel(
      "defer-async-tool",
      {
        async onCanvasReady(_payload, handle) {
          handlePromise = (async () => {
            await handle.status();
            order.push("before-mount");
            await handle.mount();
            return handle.unmount();
          })();
          return { deferMount: true };
        },
      },
      parentWin,
    );

    const win = createTestWindow("?canvas=1&embedded=1&frame=defer-async-tool&stage=ok", parentWin);
    const target = win.document.createElement("div");
    win.document.body.appendChild(target);

    const runPromise = runCanvasMode(
      target,
      {
        stages: { "./ok.stage.ts": async () => ({ default: validStage }) },
        toolbar: {
          start: [
            themeTool([
              { id: "auto", label: "Auto", light: "light", dark: "dark" },
              {
                id: "light",
                label: "Light",
                load: async () => {
                  await loadGate;
                  order.push("tool-loaded");
                },
              },
              { id: "dark", label: "Dark" },
            ]),
          ],
        },
      },
      normalizeStageEntries({ "./ok.stage.ts": async () => ({ default: validStage }) }),
      parseStageUrl(win.location.search),
      { list: vi.fn(), check: vi.fn() },
      win,
    );

    // Flush microtasks so onCanvasReady has fired while themeTool.load is still pending
    await Promise.resolve();
    await Promise.resolve();
    releaseLoad();

    await runPromise;
    const finalStatus = await handlePromise;
    expect(order).toEqual(["tool-loaded", "before-mount"]);
    expect(finalStatus.leakTracking).toBe("active");
    expect(finalStatus.leakCount).toBe(0);
    expect(finalStatus.leaks).toEqual([]);
  });

  it("excludes host tool scopes during live theme auto switch while still catching scene leaks, and disposes stale async tools", async () => {
    const parentWin = {} as unknown as Window;
    const staleDisposer = vi.fn();
    let releaseSlow!: () => void;
    const slowGate = new Promise<void>((resolve) => {
      releaseSlow = resolve;
    });
    const slowTool = defineTool({
      id: "slow",
      initial: "a",
      apply: async (val) => {
        if (val === "b") {
          await slowGate;
          return staleDisposer;
        }
        return undefined;
      },
      render: () => null,
    });

    const stage = defineStage({
      scenes: {
        Main: () => view((s) => s.h("div", "mounted")),
      },
    });

    let canvasHandle!: {
      setGlobals(v: Readonly<Record<string, unknown>>): Promise<StageStatus>;
      setColorScheme?(s: "light" | "dark"): void;
      unmount(): Promise<StageStatus>;
    };
    registerHostBridgeChannel(
      "live-theme-auto",
      {
        async onCanvasReady(_payload, handle) {
          canvasHandle = handle;
          return { globals: { theme: "dark", slow: "a" }, colorScheme: "light" };
        },
      },
      parentWin,
    );

    const win = createTestWindow("?canvas=1&embedded=1&frame=live-theme-auto&stage=ok", parentWin);
    const target = win.document.createElement("div");
    win.document.body.appendChild(target);

    await runCanvasMode(
      target,
      {
        setup: () => {},
        stages: { "./ok.stage.ts": async () => ({ default: stage }) },
        toolbar: { start: [themeTool({ auto: true }), slowTool] },
      },
      normalizeStageEntries({ "./ok.stage.ts": async () => ({ default: stage }) }),
      parseStageUrl(win.location.search),
      { list: vi.fn(), check: vi.fn() },
      win,
    );

    // Live switch dark -> auto while mounted + colorScheme$ flip + overlapping slow tool replacement
    await canvasHandle.setGlobals({ theme: "auto" });
    expect(win.document.documentElement.getAttribute("data-theme")).toBe("light");
    canvasHandle.setColorScheme?.("dark");
    await new Promise((r) => setTimeout(r, 10));
    expect(win.document.documentElement.getAttribute("data-theme")).toBe("dark");

    const pendingB = canvasHandle.setGlobals({ slow: "b" });
    await Promise.resolve();
    const pendingC = canvasHandle.setGlobals({ slow: "c" });
    await pendingC;
    releaseSlow();
    await pendingB;
    expect(staleDisposer).toHaveBeenCalledTimes(1);

    const afterUnmount = await canvasHandle.unmount();
    expect(afterUnmount.leakTracking).toBe("active");
    expect(afterUnmount.leakCount).toBe(0);
    expect(afterUnmount.leaks).toEqual([]);
  });
});
